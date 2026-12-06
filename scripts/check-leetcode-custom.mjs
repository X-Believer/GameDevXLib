import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { customCases } from '../src/lib/leetcode-custom-cases.js';
import { validateInputs } from '../src/lib/leetcode-custom-input.js';
import { createReplayEngine } from '../src/lib/leetcode-custom-run.js';

const load = path => readFile(new URL('../'+path,import.meta.url));
const hash = value => createHash('sha256').update(value).digest('hex');
const manifest = JSON.parse(await load('src/lib/leetcode-custom-manifest.json'));
const codePath = locale => 'content/'+locale+'/leetcode-';
const browserBinary = await load('public/labs/leetcode-custom.wasm');
assert.equal(hash(browserBinary),manifest.binary);
assert.equal(hash((await load('scripts/leetcode-wasm-runtime.hpp')).toString().replaceAll('\r\n','\n')),manifest.runtime);
assert(browserBinary.length < 700_000,'Avoid growing the initial on-demand download');
assert.deepEqual(Object.keys(manifest.cases),Object.keys(customCases));
const engine = await createReplayEngine(browserBinary);
const result = 'result¦Result';

// Results for the editable examples. Void functions list the in-place output.
const expected = {
  1:[0,1], 3:2, 4:3, 5:'bb', 6:'AEBDC', 11:3, 14:'fl', 15:[[-1,-1,2],[-1,0,1]],
  20:true, 26:3, 27:2, 28:0, 31:[2,1,3], 32:4, 33:4, 34:[3,4], 35:1, 41:2, 42:9,
  45:2, 48:[[3,1],[4,2]], 49:[['ate','eat','tea'],['bat'],['nat','tan']], 53:6,
  54:[1,2,3,6,5,4], 55:false, 56:[[1,6],[8,10]], 58:5, 62:10, 63:2, 64:7, 66:[1,0,0],
  67:'10101', 70:8, 71:'/home/bar', 72:3, 73:[[1,0,1],[0,0,0],[1,0,1]], 74:true,
  75:[0,0,1,1,2,2], 76:'BANC', 80:5, 84:10, 88:[1,2,2,3,5,6], 97:true,
  118:[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]], 120:11, 121:5, 122:7, 123:6,
  125:true, 128:4, 134:3, 135:5, 139:true, 151:'blue is sky the', 153:1, 162:5,
  167:[1,2], 169:2, 188:7, 189:[5,6,7,1,2,3,4], 198:12, 205:true, 209:2, 219:true,
  221:4, 239:[3,3,5,5,6,7], 240:true, 242:true, 274:3, 279:3, 283:[1,3,12,0,0],
  290:true, 300:4, 322:2, 383:true, 392:true, 416:true, 438:[0,6], 560:2,
  739:[1,1,4,2,1,1,0,0], 763:[9,7,8], 918:10, 1143:3,
};

for (const [id,{params,hash:sourceHash}] of Object.entries(manifest.cases)) {
  let lines;
  for (const locale of ['notes','en-notes']) {
    const code = (await load(codePath(locale)+id+'.md')).toString().replaceAll('\r\n','\n')
      .match(/^```cpp\n([\s\S]+?)\n```$/m)[1];
    lines = code.split('\n');
    const signature = code.replace(/\/\/[^\n]*/g,'').split('\n').map(line => line.trimEnd()).join('\n');
    assert.equal(hash(signature),sourceHash,locale+'/leetcode-'+id+' needs fresh WebAssembly');
  }
  const [input] = customCases[id];
  assert.equal(validateInputs(Number(id),params,input),null,'Invalid default input for '+id);
  const {frames} = engine(Number(id),params,input);
  const output = frames.at(-1)[2];
  const answer = output[result] ?? output[params[0].name];
  assert.deepEqual(Number(id) === 49 ? answer.map(group => group.sort()).sort() : answer,expected[id],id);
  assert(frames.length >= 2 && frames.every(([event,line],i) => i === frames.length-1
    ? !line : !!lines[line-1]?.trim() && (!i || event > frames[i-1][0])),id+' has invalid source steps');
}

function execute(id,input) {
  const {params} = manifest.cases[id];
  assert.equal(validateInputs(id,params,input),null);
  return engine(id,params,input);
}
const pair = execute(1,[[4,7,13],11]);
assert.deepEqual(pair.frames.at(-1)[2][result],[0,1]);
assert(pair.frames.some(([, , vars]) => vars.need === 4 && vars.seen?.length === 1));
const text = execute(3,['abcabcbb']);
assert.equal(text.frames.at(-1)[2][result],3);
assert(text.frames.some(([, , vars]) => vars.s === 'abcabcbb' && vars.after?.v.some(([index, value]) => index === 97 && value === 1)));
const dp = execute(72,['abc','ac']);
assert.equal(dp.frames.at(-1)[2][result],1);
assert(new Set(dp.frames.filter(([, , vars])=>vars.row).map(([, , vars])=>String(vars.row))).size > 2);
assert.equal(execute(322,[[4,7],9]).frames.at(-1)[2][result],-1);
const long = execute(72,['a'.repeat(48),'b'.repeat(48)]);
assert(long.sampled && long.frames.length <= 601);
assert(long.frames.at(-2)[0] > long.total-50);
assert.equal(long.frames.at(-1)[2][result],48);
assert.equal(validateInputs(72,manifest.cases[72].params,['emoji 😀','a']).field,0);
assert.equal(validateInputs(72,manifest.cases[72].params,['a\n','a']).field,0);
assert.equal(validateInputs(74,manifest.cases[74].params,[[[1,3],[2,4]],2]).rule,'sortedGrid');
assert.equal(validateInputs(239,manifest.cases[239].params,[[1,2],3]).rule,'window');
assert.equal(validateInputs(322,manifest.cases[322].params,[[0,2],3]).rule,'coinChange');
console.log('Verified '+Object.keys(expected).length+' C++ defaults, both source languages, additional inputs, and long-trace sampling.');

const {values} = parseArgs({options:{site:{type:'string'},playwright:{type:'string'}}});
if (!values.site) process.exit(0);
const {chromium} = createRequire(import.meta.url)(values.playwright || 'playwright-core');
const browser = await chromium.launch({channel:'msedge'});
try {
  for (const [path,id,fields,answer,size] of [
    ['notes/',1,['[4,7,13]','11'],['0','1'],[1440,900]],
    ['en/notes/',3,['abcabcbb'],['3'],[320,720]],
    ['notes/',72,['abc','ac'],['1'],[390,844]],
    ['en/notes/',322,['[4,7]','9'],['-1'],[740,390]],
  ]) {
    const [width,height] = size;
    const page = await browser.newPage({viewport:{width,height},isMobile:width<800,hasTouch:width<800});
    const errors = [], requests = [];
    page.on('pageerror',error => errors.push(error.message));
    page.on('request',request => requests.push(request));
    try {
      await page.goto(new URL(path+'leetcode-'+id+'/',values.site).href);
      await page.locator('a.path-lab-jump').click();
      const lab = page.locator('[data-algorithm-trace]');
      const code = lab.locator('[aria-current="step"]');
      await code.waitFor();
      const resource = request => request.url().endsWith('/labs/leetcode-custom.wasm');
      assert.equal(requests.filter(resource).length,0,'Only load WASM after explicit Run');
      await lab.locator('[data-trace-custom]').click();
      const field = lab.locator('[data-trace-field]');
      for (const [i,value] of fields.entries()) await field.nth(i).fill(value);
      const run = lab.locator('[data-trace-run]');
      if (id === 1) {
        await field.first().fill('[4,');
        await run.click();
        await lab.locator('[data-trace-status][data-error]').waitFor();
        assert.equal(await field.first().getAttribute('aria-invalid'),'true');
        await field.first().fill(fields[0]);
      }
      await run.click();
      await page.locator('[data-trace-mode="custom"]').waitFor();
      assert.equal(requests.filter(resource).length,1);
      const state = lab.locator('.trace-variable').first();
      assert(await state.isVisible());
      const first = await code.textContent();
      await lab.locator('[data-trace-step="1"]').click();
      assert.notEqual(await code.textContent(),first);
      await lab.locator('[data-trace-step="-1"]').click();
      assert.equal(await code.textContent(),first);
      await lab.locator('[data-trace-range]').focus();
      await page.keyboard.press('End');
      const output = lab.locator('.trace-variable').filter({hasText:/Result|返回值/});
      const valuesSelector = answer.length === 1 ? '.trace-scalar' : '.trace-tile';
      assert.deepEqual(await output.locator(valuesSelector).allTextContents(),answer);
      assert.equal(await code.count(),0);
      const layout = await lab.evaluate(node => {
        const box = element => element.getBoundingClientRect();
        const bounds = box(node);
        const controls = node.querySelectorAll('[data-trace-step]');
        const fields = node.querySelectorAll('[data-trace-field]');
        return bounds.right <= innerWidth && [...controls,...fields].every(element => {
          const preferred = box(element);
          return preferred.right <= innerWidth && preferred.left >= 0 && preferred.height >= 44;
        });
      });
      assert(layout,'Touch controls and inputs fit '+width+' × '+height);
      await lab.locator('[data-trace-preset]').click();
      assert.equal(await lab.getAttribute('data-trace-mode'),'preset');
      assert.equal(await lab.locator('[data-trace-form]').isVisible(),false);
      assert.deepEqual(errors,[]);
    } finally { await page.close(); }
  }
} finally { await browser.close(); }
console.log('Verified input, code stepping, values, preset restore and controls on desktop, 320px phones and mobile landscape.');
