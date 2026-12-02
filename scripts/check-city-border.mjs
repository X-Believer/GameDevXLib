import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dist = resolve(process.argv[2] || resolve(here, '../dist'));
const out = resolve(process.argv[3] || resolve(here, '../node_modules/.cache/city-border'));
await mkdir(out, { recursive: true });
const temp = resolve(out, 'edge-tmp');
await mkdir(temp, { recursive: true });
for (const key of ['TEMP', 'TMP', 'TMPDIR']) process.env[key] = temp;
const { chromium } = await import(process.env.PLAYWRIGHT_CORE ? pathToFileURL(resolve(process.env.PLAYWRIGHT_CORE)).href : 'playwright-core');
const base = '/GameDevXLib/';
const server = createServer(async (req, res) => {
  try {
    const requested = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    assert(requested.startsWith(base));
    const file = resolve(dist, requested.slice(base.length) + (requested.endsWith('/') ? 'index.html' : ''));
    assert(file.startsWith(dist + sep));
    const data = await readFile(file);
    const mime = { '.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript', '.svg':'image/svg+xml' }[extname(file)] || 'application/octet-stream';
    res.writeHead(200, {'Content-Type': mime}).end(data);
  } catch { res.writeHead(404).end(); }
});
await new Promise(resolveReady => server.listen(0, '127.0.0.1', resolveReady));
const url = 'http://127.0.0.1:' + server.address().port + base + 'labs/city-border/';
// Independent reference walk in four directions. Neither of the site's distance calculations is imported.
function walk(center) {
  const dist = { [center]:0 };
  const queue = [center];
  for (const key of queue) {
    const x = key.charCodeAt(0) - 65, y = Number(key[1]) - 1;
    for (const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1]]) {
      const cx = x+dx, cy = y+dy;
      if (cx<0 || cx>=7 || cy<0 || cy>=5) continue;
      const id = String.fromCharCode(65+cx) + (cy+1);
      if (Object.hasOwn(dist, id)) continue;
      dist[id] = dist[key]+1;
      queue.push(id);
    }
  }
  return dist;
}
const fromA = walk('B3'), fromB = walk('F3');
const changes = ['A1','C1','E1','G1','A5','C5','E5','G5'];
const results = [];
let browser;
try {
  browser = await chromium.launch(process.env.EDGE_PATH ? {executablePath:process.env.EDGE_PATH} : {channel:'msedge'});
  for (const [width,height,mode] of [[1440,900,'desktop'],[390,844,'390'],[320,740,'320'],[700,860,'forced'],[700,860,'grayscale']]) {
    const touch = width === 390 || width === 320;
    const ctx = await browser.newContext({viewport:{width,height},hasTouch:touch,javaScriptEnabled:false,forcedColors:mode==='forced'?'active':'none', serviceWorkers:'block'});
    const page = await ctx.newPage();
    if (mode==='grayscale') await (await ctx.newCDPSession(page)).send('Emulation.setEmulatedVisionDeficiency',{type:'achromatopsia'});
    const requests = [];
    page.on('request',r => requests.push(r.resourceType()));
    assert.equal((await page.goto(url)).status(),200);
    const rule = page.getByRole('radio',{name:'只认两步'}), unlimited = page.getByRole('radio',{name:'最近城市'});
    const a1 = page.getByRole('radio',{name:'角上的 A1'}), d3 = page.getByRole('radio',{name:'中线的 D3'});
    assert(await rule.isChecked()); assert(await a1.isChecked());
    async function readBoard(ruleName) {
      const board = await page.locator('[data-coordinate]').evaluateAll(cells => Object.fromEntries(cells.map(cell => {
        const visible = [...cell.querySelectorAll('.land')].filter(item => getComputedStyle(item).display !== 'none');
        if (visible.length!==1) throw Error('Expected one owner at ' + cell.dataset.coordinate + ', got ' + visible.length);
        return [cell.dataset.coordinate, visible[0].dataset.owner];
      })));
      assert.equal(Object.keys(board).length,35);
      for (const [id,owner] of Object.entries(board)) {
        const a = fromA[id], b = fromB[id];
        const expected = a===b || (ruleName==='limited' && Math.min(a,b)>2) ? 'neutral' : a<b ? 'a' : 'b';
        assert.equal(owner,expected,id);
      }
      const counts = ['a','b','neutral'].map(v=>Object.values(board).filter(c=>c===v).length);
      assert.deepEqual(counts,ruleName==='limited'?[11,11,13]:[15,15,5]);
      assert.deepEqual(await page.locator('.allocation dd b:visible').allTextContents(),counts.map(String));
      return board;
    }
    async function select(previous,next) {
      if (touch) await next.locator('..').tap();
      else { await previous.focus(); await previous.press('ArrowRight'); }
      assert(await next.isChecked());
    }
    async function pointText(point, phrase) {
      const region = page.locator('[data-point="'+point+'"]:visible');
      assert.deepEqual(await region.locator('b').allTextContents(),[String(fromA[point]),String(fromB[point])]);
      assert((await region.innerText()).includes(phrase));
      const outlined = await page.locator('[data-coordinate="'+point+'"] .land:visible').evaluate(el => getComputedStyle(el).outlineStyle);
      assert.equal(outlined,'double');
    }
    const limitedBoard = await readBoard('limited');
    await pointText('A1','超过两步');
    if (mode==='desktop') await page.screenshot({path:resolve(out,'city-border-limited.jpg'),quality:86,fullPage:true});
    await select(a1,d3);
    await pointText('D3','平局仍判中立');
    await select(rule,unlimited);
    await pointText('D3','依然等距');
    const nearestBoard = await readBoard('nearest');
    assert.deepEqual(Object.keys(nearestBoard).filter(id => nearestBoard[id]!==limitedBoard[id]),changes);
    const affectedPermits = ['a','b'].map(city=>Object.keys(nearestBoard).filter(id=>(nearestBoard[id]===city)!==(limitedBoard[id]===city)).length);
    assert.deepEqual(affectedPermits,[4,4]);
    await select(d3,a1);
    await pointText('A1','可以在这里建造');
    const summary = page.locator('.territory summary');
    if (touch) await summary.tap(); else { await summary.focus(); await summary.press('Enter'); }
    assert(await page.locator('.territory details').evaluate(el=>el.open));
    assert((await page.locator('.territory details p').innerText()).includes('A 城新增四格许可，B 城也新增四格'));
    assert.deepEqual((await page.locator('details li').allTextContents()).flatMap(t=>t.match(/[A-G][1-5]/g)).sort(),[...changes].sort());
    const metrics = await page.locator('.territory').evaluate(article => {
      const sizes = [...article.querySelectorAll('label,summary,.return')].map(el=>el.getBoundingClientRect().height);
      const shape = cls=>getComputedStyle(article.querySelector('.land.'+cls+' .mark'));
      return {width:document.documentElement.clientWidth,actualWidth:document.documentElement.scrollWidth,hitHeights:sizes,shapes:[shape('a').borderRadius,shape('b').transform,shape('neutral').height],forced:matchMedia('(forced-colors:active)').matches, headingColor:getComputedStyle(article.querySelector('h1')).color, paperColor:getComputedStyle(article).backgroundColor};
    });
    assert.equal(metrics.width,metrics.actualWidth); assert(Math.min(...metrics.hitHeights)>=44);
    assert.equal(metrics.shapes[0],'50%'); assert.notEqual(metrics.shapes[1],'none'); assert.equal(metrics.shapes[2],'0px');
    assert.equal(metrics.forced,mode==='forced');
    if (mode==='forced') assert.notEqual(metrics.headingColor,metrics.paperColor);
    await page.evaluate(()=>window.scrollTo(0,0));
    await page.screenshot({path:resolve(out,'city-border-'+mode+'.jpg'),quality:86,fullPage:true});
    await select(unlimited,rule); await readBoard('limited');
    const link = page.getByRole('link',{name:'返回 Brian Reynolds 演讲精读'});
    assert.equal(await link.getAttribute('href'),base+'notes/gdc-2004-reynolds-borders/');
    const labRequests = [...requests];
    const [nav] = await Promise.all([page.waitForNavigation(),link.click()]);
    assert.equal(nav.status(),200); assert.match(await page.locator('h1').innerText(),/议和/);
    assert(!labRequests.includes('script'));
    results.push({mode,width,height,ruleCounts:{limited:[11,11,13],nearest:[15,15,5]},distances:{A1:[fromA.A1,fromB.A1],D3:[fromA.D3,fromB.D3]},changed:changes,affectedPermits,interaction:touch?'tap':'ArrowRight, Enter',metrics,labRequests});
    await ctx.close();
  }
  const output = {browser:browser.version(),javascript:false,results};
  await writeFile(resolve(out,'qa.json'),JSON.stringify(output,null,2));
  console.log(JSON.stringify({browser:output.browser,verified:results.map(({mode,metrics})=>[mode,metrics.actualWidth,Math.min(...metrics.hitHeights)])}));
} finally {
  if (browser) await browser.close();
  await new Promise(done=>server.close(done));
}
