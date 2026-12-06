import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, unlink, rmdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { customCases } from '../src/lib/leetcode-custom-cases.js';

const root = fileURLToPath(new URL('../',import.meta.url));
const { values } = parseArgs({options:{compiler:{type:'string'},work:{type:'string'}}});
const compiler = values.compiler || 'clang++';
const sha256 = value => createHash('sha256').update(value).digest('hex');
const codeFence = /^```cpp\n([\s\S]+?)\n```$/m;
const codeSignature = code => code.replace(/\/\/[^\n]*/g,'').split('\n').map(line => line.trimEnd()).join('\n');
const runtime = (await readFile(join(root,'scripts/leetcode-wasm-runtime.hpp'),'utf8')).replaceAll('\r\n','\n');
const source = [runtime];
let offset = Buffer.byteLength(runtime) + 1;
const appendDraft = (id, code) => {
  const header = 'namespace gdx_article_' + id + ' { using namespace std;\n';
  const part = header + code + '\n}';
  source.push(part);
  const start = offset + Buffer.byteLength(header);
  offset += Buffer.byteLength(part) + 1;
  return start;
};
const articles = new Map();
for (const [id, [inputs]] of Object.entries(customCases)) {
  const codes = await Promise.all(['notes','en-notes'].map(async locale => {
    const file = await readFile(join(root,'content',locale,'leetcode-'+id+'.md'),'utf8');
    return file.replaceAll('\r\n','\n').match(codeFence)?.[1];
  }));
  assert(codes.every(Boolean), 'Missing C++ fence for '+id);
  const [code, english] = codes;
  const signature = codeSignature(code);
  assert.equal(signature,codeSignature(english),'Bilingual C++ line mismatch for '+id);
  articles.set(id,{id,code,signature,start:appendDraft(id,code),inputCount:inputs.length});
}

function compile(args) {
  const result = spawnSync(compiler,args,{encoding:'utf8',maxBuffer:192 * 1024 * 1024});
  if (result.error) throw result.error;
  assert.equal(result.status,0,result.stderr);
  return result.stdout;
}

const functions = new Set(['CXXMethodDecl','FunctionDecl']);
const encodedType = {
  int:'int', string:'text', 'vector<int>':'list', 'vector<string>':'words',
  'vector<vector<int>>':'matrix', 'vector<vector<char>>':'binaryMatrix',
};
const realName = name => name && /^[A-Za-z][A-Za-z0-9_]*$/.test(name);
function declarations(statement) {
  return statement?.kind === 'DeclStmt' ? statement.inner
    .flatMap(node => node.kind === 'DecompositionDecl'
      ? node.inner.filter(item => item.kind === 'BindingDecl' && realName(item.name)).map(item => item.name)
      : node.kind === 'VarDecl' && node.init && realName(node.name) ? [node.name] : []) : [];
}
function rangeOf(node) {
  return [node.range.begin.offset,node.range.end.offset + node.range.end.tokLen];
}

function instrument(article, declaration) {
  const { id, start, code } = article;
  const body = declaration.inner.find(node => node.kind === 'CompoundStmt');
  const params = declaration.inner.filter(node => node.kind === 'ParmVarDecl').map(node => {
    const cpp = node.type.qualType.replace(/[\s&]/g,'').replace(/^const/,'').replaceAll('std::','');
    assert(encodedType[cpp],id+' has an unsupported parameter type '+cpp);
    return {name:node.name,cpp,type:encodedType[cpp]};
  });
  assert.equal(params.length,article.inputCount,id+' has different input arity');
  const bytes = Buffer.from(code);
  const edits = new Map();
  const append = (position, code, closing = false) => {
    position -= start;
    assert(position >= 0 && position <= bytes.length,'Statement offset out of range for '+id);
    const pieces = edits.get(position) ?? [];
    if (closing) pieces.unshift(code);
    else pieces.push(code);
    edits.set(position,pieces);
  };
  const fields = names => [...new Set(names)].map(name => ',gdx::field("'+name+'",'+name+')').join('');
  function mark(node, scope, opening = '') {
    const [position] = rangeOf(node);
    const line = bytes.subarray(0,position-start).reduce((sum,byte) => sum + (byte === 10 ? 1 : 0),1);
    append(position,opening+'gdx::step('+line+fields(scope)+');');
  }
  function bodyOf(node, scope) {
    if (!node?.kind) return;
    if (node.kind === 'CompoundStmt') return visit(node,scope);
    // A single statement under a loop or condition needs its own compound
    // statement so the trace hook and the original body run together.
    const [, end] = rangeOf(node);
    const semicolon = bytes.subarray(end-start).toString().match(/^[ \t]*;/)?.[0].length ?? 0;
    mark(node,scope,'{');
    visit(node,scope);
    append(end + semicolon,'}',true);
  }
  function visit(node, scope) {
    const children = node.inner ?? [];
    switch (node.kind) {
      case 'CompoundStmt': {
        const locals = [...scope];
        for (const statement of children) {
          if (statement.kind !== 'NullStmt') mark(statement,locals);
          visit(statement,locals);
          locals.push(...declarations(statement));
        }
        break;
      }
      case 'ForStmt':
        bodyOf(children.at(-1),[...scope,...declarations(children[0])]);
        break;
      case 'CXXForRangeStmt':
        bodyOf(children.at(-1),[...scope,...declarations(children.at(-2))]);
        break;
      case 'WhileStmt':
      case 'DoStmt':
        bodyOf(node.kind === 'DoStmt' ? children[0] : children.at(-1),scope);
        break;
      case 'IfStmt': {
        const split = children.length - (node.hasElse ? 2 : 1);
        const locals = [...scope,...children.slice(0,split).flatMap(declarations)];
        children.slice(split).forEach(child => bodyOf(child,locals));
        break;
      }
    }
  }
  visit(body,params.map(param => param.name));
  const codeParts = [];
  let cursor = 0;
  for (const [position, pieces] of [...edits].sort(([a],[b]) => a-b)) {
    codeParts.push(bytes.subarray(cursor,position).toString(), ...pieces);
    cursor = position;
  }
  codeParts.push(bytes.subarray(cursor).toString());
  const inPlace = declaration.type.qualType.startsWith('void (');
  const mutations = inPlace || ['26','27','80'].includes(id)
    ? ['gdx::field("'+params[0].name+'",'+params[0].name+')'] : [];
  const read = params.map(({name,cpp}) => 'auto '+name+'=reader.next<'+cpp+'>();');
  const call = 'Solution{}.'+declaration.name+'('+params.map(({name}) => name).join(',')+');';
  const finish = [...(inPlace ? [] : ['gdx::field("result¦Result",gdx_result)']), ...mutations];
  return {
    code: ['namespace gdx_article_'+id+' { using namespace std;',codeParts.join(''),
      'void execute(gdx::Reader& reader) {',...read,(inPlace ? '' : 'auto gdx_result=')+call,
      'gdx::finish('+finish.join(',')+');','}','}'].join('\n'),
    spec:{hash:sha256(article.signature),params:params.map(({name,type}) => ({name,type}))},
  };
}

const work = await mkdtemp(join(resolve(values.work || root),'.leetcode-wasm-'));
const input = join(work,'draft.cpp');
const output = join(work,'instrumented.cpp');
try {
  await writeFile(input,source.join('\n'));
  const baseFlags = ['-std=c++17','-fno-exceptions'];
  const ast = compile([...baseFlags,'-fsyntax-only','-Xclang','-ast-dump=json',
    '-Xclang','-ast-dump-filter=gdx_article_',input]);
  const generated = ast.trim().split(/\n(?=\{)/).map(json => {
    const node = JSON.parse(json);
    const id = node.name.slice('gdx_article_'.length);
    const solution = node.inner.find(child => child.kind === 'CXXRecordDecl' && child.name === 'Solution');
    const method = solution.inner.findLast(child => functions.has(child.kind) && child.inner?.some(item => item.kind === 'CompoundStmt'));
    return [id,instrument(articles.get(id),method)];
  });
  assert.equal(generated.length,articles.size);
  await writeFile(output,[runtime,...generated.map(([,entry]) => entry.code),
    'extern "C" __attribute__((export_name("run"))) unsigned run(int id,unsigned size,unsigned stride) {',
    'if (size>gdx::inputSize || !stride) std::abort(); gdx::events=0; gdx::stride=stride; gdx::Reader reader{0,size};',
    'switch(id){',
    ...generated.map(([id]) => 'case '+id+': gdx_article_'+id+'::execute(reader); break;'),
    'default: std::abort();', '}', 'return gdx::events;', '}'].join('\n'));
  const binary = join(root,'public/labs/leetcode-custom.wasm');
  compile([...baseFlags,'-Oz','-mexec-model=reactor','-Wl,--max-memory=33554432',
    '-Wl,--strip-all',output,'-o',binary]);
  const manifest = {runtime:sha256(runtime),binary:sha256(await readFile(binary)),
    cases:Object.fromEntries(generated.map(([id,{spec}]) => [id,spec]))};
  await writeFile(join(root,'src/lib/leetcode-custom-manifest.json'),JSON.stringify(manifest,null,2)+'\n');
  console.log('Built C++ replay for '+generated.length+' articles.');
} finally {
  for (const file of [input,output]) await unlink(file).catch(error => {
    if (error.code !== 'ENOENT') throw error;
  });
  await rmdir(work);
}
