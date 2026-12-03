import { spawnSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { readFileSync, readdirSync } from 'node:fs';
import { localizeEnglish } from './localize-english.mjs';

function bin(name) {
  const file = resolve('node_modules',name,'package.json');
  const config = JSON.parse(readFileSync(file,'utf8'));
  return resolve(dirname(file),typeof config.bin==='string'?config.bin:config.bin[name]);
}
const originals = readdirSync('content/notes').filter(n=>n.endsWith('.md')).sort();
const translations = readdirSync('content/en-notes').filter(n=>n.endsWith('.md')).sort();
if(JSON.stringify(originals)!==JSON.stringify(translations))throw new Error('The English and Chinese article slugs must match.');
function run(program,args,lang) {
  const child=spawnSync(process.execPath,[bin(program),...args],{stdio:'inherit',env:{...process.env,GDX_LOCALE:lang}});
  if(child.error)throw child.error;
  if(child.status!==0)process.exit(child.status??1);
}
for(const [lang,out] of [['zh','dist'],['en','dist/en']]) {
  run('astro',['build'],lang);
  if(lang==='en')await localizeEnglish();
  run('pagefind',['--site',out,'--force-language',lang],lang);
}
