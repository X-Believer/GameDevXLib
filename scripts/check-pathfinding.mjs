import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { parseArgs } from 'node:util';
import { join } from 'node:path';
import { algorithms, cellPoint, sampleBoard, traceSearch } from '../src/lib/pathfinding-search.js';

const { values } = parseArgs({options:{site:{type:'string'},playwright:{type:'string'},screenshots:{type:'string'}}});
const sample = sampleBoard();
const results = Object.fromEntries(algorithms.map(algorithm => [algorithm, traceSearch(sample, algorithm)]));
assert.equal(results.astar.cost, 15);
assert.equal(results.dijkstra.cost, results.astar.cost);
assert(results.astar.steps.length < results.dijkstra.steps.length);
assert.equal(results.bfs.path.length - 1, 9);
assert.equal(results.bfs.cost, 25);

function reference(board, weighted) {
  const { columns, tiles, start, goal } = board;
  const edges = [];
  for (const [a, cost] of tiles.entries()) {
    if (!cost) continue;
    for (const [b, nextCost] of tiles.entries()) {
      if (!nextCost) continue;
      const [x, y] = cellPoint(a, columns);
      const [nx, ny] = cellPoint(b, columns);
      if (Math.abs(x-nx) + Math.abs(y-ny) === 1) edges.push([a, b, weighted ? nextCost : 1]);
    }
  }
  const distance = Array(tiles.length).fill(Infinity);
  distance[start] = 0;
  for (let i = 0; i < tiles.length - 1; i++)
    for (const [a, b, cost] of edges) distance[b] = Math.min(distance[b], distance[a]+cost);
  return distance[goal];
}

let seed = 12031;
const random = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 2**32;
for (let trial = 0; trial < 64; trial++) {
  const columns = 3 + Math.floor(random()*4);
  const rows = 3 + Math.floor(random()*4);
  const tiles = Uint8Array.from({length:columns*rows}, () => [0, 1, 1, 1, 5][Math.floor(random()*5)]);
  const start = Math.floor(random()*tiles.length);
  const goal = (start + 1 + Math.floor(random()*(tiles.length-1))) % tiles.length;
  tiles[start] = 1;
  tiles[goal] = 5;
  const board = { columns, rows, tiles, start, goal };
  const cost = reference(board, true);
  const moves = reference(board, false);
  for (const algorithm of algorithms) {
    const { path, steps, cost: sum } = traceSearch(board, algorithm);
    assert.equal(new Set(steps.map(step => step.index)).size, steps.length);
    assert.equal(steps[0].index, start);
    if (!Number.isFinite(cost)) {
      assert.equal(path.length, 0);
      assert.equal(sum, null);
      continue;
    }
    assert.equal(path[0], start);
    assert.equal(path.at(-1), goal);
    assert.equal(steps.at(-1).index, goal);
    for (let i = 1; i < path.length; i++) {
      const [x, y] = cellPoint(path[i-1], columns);
      const [nx, ny] = cellPoint(path[i], columns);
      assert.equal(Math.abs(x-nx) + Math.abs(y-ny), 1);
      assert(tiles[path[i]] > 0);
    }
    assert.equal(sum, path.slice(1).reduce((total, i) => total+tiles[i], 0));
    if (algorithm === 'bfs') assert.equal(path.length-1, moves);
    else assert.equal(sum, cost);
  }
}
console.log('A*, Dijkstra and BFS passed an independent shortest-path reference on 64 weighted grids.');
if (!values.site) process.exit(0);

const {chromium} = createRequire(import.meta.url)(values.playwright || 'playwright-core');
const browser = await chromium.launch({channel:'msedge'});
const home = new URL(values.site);
try {
  const desktop = await browser.newPage({viewport:{width:1440,height:930}});
  const errors = [];
  desktop.on('pageerror', error => errors.push(error.message));
  await desktop.goto(new URL('categories/algorithms/',home).href);
  await desktop.locator('#game-algorithms').getByRole('link',{name:'寻路演示 ↗'}).click();
  const lab = desktop.locator('[data-pathfinding]');
  const action = name => lab.locator(`[data-search-action="${name}"]`);
  const algorithm = name => lab.locator(`[data-algorithm="${name}"]`);
  const brush = name => lab.locator(`[data-brush="${name}"]`);
  const cell = index => lab.locator(`[data-cell="${index}"]`);
  const field = name => lab.locator(`[data-${name}]`).textContent();
  const route = lab.locator('polyline');
  await action('next').click();
  assert.equal(await field('expanded'), '1');
  assert.equal(await lab.locator('[data-search=current]').getAttribute('data-marker'), 'start');
  await action('next').click();
  assert.equal(await field('expanded'), '2');
  await action('previous').click();
  assert.equal(await field('expanded'), '1');
  await action('finish').click();
  assert.equal(await field('cost'), '15');
  assert((await route.getAttribute('points')).length > 0);
  if (values.screenshots) await desktop.screenshot({path:join(values.screenshots,'pathfinding-desktop.png')});
  await algorithm('bfs').click();
  assert.equal(await field('expanded'), '0');
  await action('finish').click();
  assert.equal(await field('moves'), '9');
  assert.equal(await field('cost'), '25');
  await action('rewind').click();
  assert.equal(await route.getAttribute('points'), '');
  await algorithm('dijkstra').click();
  await action('finish').click();
  assert.equal(await field('cost'), '15');
  await cell(0).click();
  assert.equal(await cell(0).getAttribute('data-tile'), 'wall');
  assert.equal(await field('expanded'), '0');
  await brush('start').click();
  await cell(0).click();
  assert.equal(await cell(0).getAttribute('data-marker'), 'start');
  assert.equal(await cell(0).getAttribute('data-tile'), 'floor');
  await brush('goal').click();
  await cell(2).click();
  assert.equal(await cell(2).getAttribute('data-marker'), 'goal');
  await brush('wall').click();
  await cell(1).click();
  await cell(12).click();
  await action('finish').click();
  assert.equal(await lab.getAttribute('data-phase'),'blocked');
  await cell(1).focus();
  await desktop.keyboard.press('Enter');
  assert.equal(await cell(1).getAttribute('data-tile'),'floor');
  await desktop.keyboard.press('ArrowRight');
  assert(await cell(2).evaluate(node => document.activeElement === node));
  await brush('mud').click();
  await cell(1).click();
  await action('finish').click();
  assert.equal(await field('cost'), '6');
  await action('restore').click();
  assert.equal(await cell(sample.start).getAttribute('data-marker'),'start');
  assert.equal(await cell(sample.goal).getAttribute('data-marker'),'goal');
  await algorithm('compare').click();
  const compared = lab.locator('[data-map-view]:visible');
  assert.equal(await compared.count(),3);
  await action('next').click();
  assert.deepEqual(await compared.locator('[data-expanded]').allTextContents(),['1','1','1']);
  const comparisonMap = id => compared.filter({has:desktop.locator(`.path-board[aria-label^="${id}"]`)});
  await brush('start').click();
  await comparisonMap('Dijkstra').locator('[data-cell="0"]').click();
  assert.equal(await compared.locator('[data-cell="0"][data-marker=start]').count(),3);
  assert.deepEqual(await compared.locator('[data-expanded]').allTextContents(),['0','0','0']);
  await brush('goal').click();
  await comparisonMap('BFS').locator('[data-cell="2"]').click();
  assert.equal(await compared.locator('[data-cell="2"][data-marker=goal]').count(),3);
  await brush('wall').click();
  await comparisonMap('A*').locator('[data-cell="1"]').click();
  assert.equal(await compared.locator('[data-cell="1"][data-tile=wall]').count(),3);
  await lab.locator('[data-search-speed]').selectOption('8');
  await action('play').click();
  await desktop.waitForFunction(() => Number(document.querySelector('.path-panel:not([hidden]) [data-expanded]').textContent) >= 2);
  await action('play').click();
  const paused = await compared.locator('[data-expanded]').allTextContents();
  await desktop.waitForTimeout(220);
  assert.deepEqual(await compared.locator('[data-expanded]').allTextContents(),paused);
  await action('finish').click();
  const edited = sampleBoard();
  edited.start = 0;
  edited.goal = 2;
  edited.tiles[1] = 0;
  const expectedCost = String(reference(edited,true));
  assert.deepEqual(await compared.locator('[data-cost]').allTextContents(),Array(3).fill(expectedCost));
  if (values.screenshots) {
    await lab.locator('.path-algorithms').scrollIntoViewIfNeeded();
    await desktop.screenshot({path:join(values.screenshots,'pathfinding-compare-desktop.png')});
  }
  await action('previous').click();
  assert.equal(await lab.getAttribute('data-phase'),'searching');
  assert.deepEqual(errors,[]);

  const mobile = await browser.newPage({viewport:{width:320,height:700}, isMobile:true,hasTouch:true});
  await mobile.goto(new URL('en/notes/game-algorithm-flood-fill/',home).href);
  const mobileLab = mobile.locator('[data-pathfinding]');
  assert.equal(await mobileLab.locator('[data-algorithm=bfs]').getAttribute('aria-pressed'), 'true');
  await mobile.getByRole('link',{name:'Try the pathfinding demo ↓'}).tap();
  assert(mobile.url().endsWith('#pathfinding-lab'));
  await mobileLab.getByRole('button',{name:'Next →'}).tap();
  assert.match(await mobileLab.locator('[role=status]').textContent(), /moves from start/);
  assert(await mobileLab.locator('.path-board').evaluate(node => {
    const rect = node.getBoundingClientRect();
    return rect.left >= 0 && rect.right <= innerWidth;
  }));
  const mobileGrid = await mobileLab.locator('.path-board').boundingBox();
  const mobileControls = await mobileLab.locator('.path-transport').boundingBox();
  assert(mobileControls.y - (mobileGrid.y + mobileGrid.height) < 75, 'Step buttons must stay beside the map on a small screen');
  await mobile.evaluate(() => document.documentElement.dataset.siteTheme = 'light');
  if (values.screenshots) {
    await mobileLab.locator('.path-board').scrollIntoViewIfNeeded();
    await mobile.screenshot({path:join(values.screenshots,'pathfinding-mobile.png')});
  }
  await mobileLab.locator('[data-algorithm=compare]').tap();
  assert.equal(await mobileLab.locator('[data-map-view]:visible').count(),1);
  await mobileLab.locator('[data-phone-algorithm=astar]').tap();
  assert.equal(await mobileLab.locator('[data-map-view]:visible').getAttribute('data-map-view'),'astar');
  await mobileLab.locator('[data-search-action=next]').tap();
  assert.deepEqual(await mobileLab.locator('[data-phone-progress]').allTextContents(),['2 expanded','2 expanded','2 expanded']);
  if (values.screenshots) {
    await mobileLab.locator('.path-phone').scrollIntoViewIfNeeded();
    await mobile.screenshot({path:join(values.screenshots,'pathfinding-compare-mobile.png')});
  }
  for (const [file, selected] of [['astar','astar'],['dijkstra','dijkstra']]) {
    await mobile.goto(new URL('en/notes/game-algorithm-' + file + '/',home).href);
    assert.equal(await mobileLab.locator(`[data-algorithm=${selected}]`).getAttribute('aria-pressed'),'true');
  }
} finally {
  await browser.close();
}
console.log('Verified both languages, all article presets, route cost, edit tools, unreachable goals, rewind, keyboard and narrow touch layout.');
