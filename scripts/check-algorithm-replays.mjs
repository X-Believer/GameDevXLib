import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { readFile, readdir } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { gameAlgorithmTraces } from '../src/lib/game-algorithm-traces.js';

const load = file => readFile(new URL('../' + file,import.meta.url),'utf8');
const traces = JSON.parse(await load('src/lib/leetcode-traces.json'));
const cases = JSON.parse(await load('scripts/leetcode-cases.json'));
const files = await readdir(new URL('../content/notes/',import.meta.url));
assert.deepEqual(Object.keys(traces).sort(),Object.keys(cases).sort());
assert.equal(Object.keys(traces).length,183);
const gameIds = files.filter(file=>file.startsWith('game-algorithm-')).map(file=>file.slice(0,-3));
assert.deepEqual(gameIds.filter(id=>!gameAlgorithmTraces[id]).sort(),
  ['game-algorithm-astar','game-algorithm-dijkstra','game-algorithm-flood-fill']);
for (const [id, trace] of Object.entries(traces)) {
  const code = [];
  for (const locale of ['notes','en-notes']) {
    const note = await load('content/' + locale + '/' + id + '.md');
    const block = note.match(/^```cpp\r?\n([\s\S]+?)\r?\n```$/m)?.[1].replaceAll('\r\n','\n');
    code.push(block.replace(/\/\/[^\n]*/g,'').split('\n').map(line=>line.trimEnd()).join('\n'));
    assert(trace.frames.every(([,line])=>line >= 1 && line <= block.split('\n').length),id);
  }
  assert.equal(code[0],code[1],id + ' changes the code line numbers between languages');
  assert.equal(trace.hash,createHash('sha256').update(code[0]).digest('hex').slice(0,16),id + ' needs a fresh recording');
  assert(trace.frames.length >= 2 && trace.frames.some(([, , vars])=>Object.keys(vars).length),id);
  assert(trace.frames.every(([step],i)=>!i || step > trace.frames[i-1][0]),id);
}
for (const trace of Object.values(gameAlgorithmTraces)) {
  assert(trace.frames.length >= 3 && trace.frames.every(([,line,values,message])=>
    !line && Object.keys(values).length && message.length === 2 && message.every(Boolean)));
}
console.log('Verified 183 recorded C++ examples and 28 game demonstrations, plus the three editable pathfinding modes.');

const { values } = parseArgs({options:{site:{type:'string'},playwright:{type:'string'}}});
if (!values.site) process.exit(0);
const { chromium } = createRequire(import.meta.url)(values.playwright || 'playwright-core');
const browser = await chromium.launch({channel:'msedge'});
const root = new URL(values.site);
try {
  const desktop = await browser.newPage({viewport:{width:1440,height:920}});
  const mobile = await browser.newPage({viewport:{width:320,height:720},isMobile:true,hasTouch:true});
  for (const [page, path, expected] of [
    [desktop,'notes/leetcode-1/','[data-trace-code] [aria-current=step]'],
    [desktop,'notes/leetcode-98/','.trace-tree'],
    [mobile,'en/notes/leetcode-72/','.trace-scalar'],
    [mobile,'en/notes/game-algorithm-fabrik/','.trace-plot'],
  ]) {
    const errors = [];
    const onError = error => errors.push(error.message);
    page.on('pageerror',onError);
    await page.goto(new URL(path,root).href);
    await page.locator('a.path-lab-jump').click();
    const lab = page.locator('[data-algorithm-trace]');
    await lab.locator(expected).first().waitFor();
    const before = await lab.locator('[data-trace-count]').textContent();
    await lab.locator('[data-trace-step="1"]').click();
    assert.notEqual(await lab.locator('[data-trace-count]').textContent(),before);
    await lab.locator('[data-trace-step="-1"]').click();
    assert.equal(await lab.locator('[data-trace-count]').textContent(),before);
    assert(await lab.evaluate(node=>node.getBoundingClientRect().right <= innerWidth));
    assert.deepEqual(errors,[]);
    page.off('pageerror',onError);
  }
} finally {
  await browser.close();
}
console.log('Verified lazy mounting, labeled replay, code positions, tree/array/geometry diagrams, and touch layout.');
