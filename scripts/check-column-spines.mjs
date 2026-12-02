import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { resolve, join } from 'node:path';
import { parseArgs } from 'node:util';

const { values } = parseArgs({ options: Object.fromEntries(
  ['site', 'out', 'label', 'edge', 'playwright'].map(k => [k, {type:'string'}]),
) });
if (!values.site) throw new Error('Pass --site with a production preview URL.');
const before = values.label === 'before';
const out = resolve(values.out || '.qa/column-spines');
await mkdir(join(out, 'browser-tmp'), {recursive:true});
process.env.TMP = process.env.TEMP = process.env.TMPDIR = join(out, 'browser-tmp');
const { chromium } = createRequire(import.meta.url)(values.playwright || process.env.PLAYWRIGHT_MODULE || 'playwright-core');
const browser = await chromium.launch({
  executablePath: values.edge || process.env.EDGE_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  args:['--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader'],
});
const report = [];
function overlap(a, b) {
  return Math.min(a.x+a.width,b.x+b.width) > Math.max(a.x,b.x) && Math.min(a.y+a.height,b.y+b.height) > Math.max(a.y,b.y);
}
for (const [width, height] of [[1600,900],[390,844],[320,640],[844,390]]) {
  const phone = width < 1000;
  const ctx = await browser.newContext({viewport:{width,height}, deviceScaleFactor:1, isMobile:phone, hasTouch:phone, colorScheme:'dark'});
  try {
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror',error => errors.push(error.message));
    const url = new URL(values.site);
    url.search = '?mode=3d&scene=archive';
    await page.goto(url.href);
    const stable = () => page.waitForFunction(() => {
      const s = window.rhine?.stats();
      return s?.mode === 'archive' && s.drawCalls > 0 && s.selectionPhase === 'settled' && !document.querySelector('#loading');
    }, undefined, {timeout:60000});
    await stable();
    await page.evaluate(() => document.fonts.ready);
    const nav = page.locator('.column-navigation');
    const controls = await Promise.all(['.column-navigation','.selected-record','.archive-navigation','.archive-counter','.system-footer','.powered'].map(s=>page.locator(s).boundingBox()));
    const metrics = await page.evaluate(() => {
      const s=window.rhine.stats();
      return {camera:s.cameraPosition,cell:s.selectedCell,drawCalls:s.drawCalls};
    });
    await page.screenshot({path:join(out, (values.label || 'after')+'-'+width+'.jpg'),type:'jpeg',quality:88});
    if (before) {
      report.push({width,height,controls,metrics});
      continue;
    }
    const buttons = nav.getByRole('button');
    assert.equal(await buttons.count(),5);
    assert.equal(await nav.locator('[aria-pressed="true"]').count(),1);
    for (const other of controls.slice(1).filter(Boolean)) assert.ok(!overlap(controls[0],other),'Shelf overlaps another control at '+width);
    const labels = [];
    for (let i=0;i<5;i++) {
      const button = buttons.nth(i);
      if (phone) await button.tap(); else await button.click();
      const name = await page.locator('#record-category').innerText();
      const count = Number(await page.locator('.count-total').innerText());
      assert.equal(await button.getAttribute('aria-label'),name+'，'+count+'篇');
      assert.equal(await button.getAttribute('aria-pressed'),'true');
      const model = await page.evaluate(() => {
        const s = window.rhine.stats();
        return {lane:s.selectedLane, absolute:s.selectedCell.lane + s.coordinateOrigin.lane};
      });
      assert.equal(model.lane,i);
      assert.equal(((model.absolute % 5)+5)%5,i,'The selected physical model column matches the reading panel');
      const box = await button.boundingBox();
      assert.ok(box.x >= 0 && box.x+box.width <= width+.5 && (!phone || box.width >= 44 && box.height >= 44));
      const title = button.locator(':scope > span');
      assert.ok(await title.evaluate(e => e.scrollWidth <= e.clientWidth+1 || e.clientWidth === 0), 'Clipped category at '+width);
      labels.push({name,count});
    }
    // Move inside one shelf. Returning directly must restore that article.
    await buttons.nth(1).click();
    await page.locator('[data-action="next"]').click();
    const remembered = await page.locator('#record-full').getAttribute('href');
    await buttons.nth(4).click();
    await buttons.nth(1).click();
    assert.equal(await page.locator('#record-full').getAttribute('href'),remembered);
    await buttons.nth(0).focus();
    await page.keyboard.press('Space');
    await page.keyboard.press('ArrowLeft');
    assert.ok(await buttons.nth(4).evaluate(el=>el === document.activeElement && el.getAttribute('aria-pressed')==='true'));
    await page.keyboard.press('ArrowRight');
    assert.ok(await buttons.nth(0).evaluate(el=>el === document.activeElement && el.getAttribute('aria-pressed')==='true'));
    await buttons.nth(3).focus();
    await page.keyboard.press('Enter');
    assert.equal(await buttons.nth(3).getAttribute('aria-pressed'),'true');
    await stable();
    const peek = page.locator('.selected-record [data-action="open"]');
    await peek.click();
    await page.waitForFunction(() => window.rhine.stats().mode === 'detail' && !document.querySelector('#detail-content').inert);
    assert.ok(!await nav.isVisible());
    assert.ok(await page.locator('.preview-full').isVisible());
    await page.locator('.back-button').click();
    await stable();
    assert.equal(await buttons.nth(3).getAttribute('aria-pressed'),'true');
    assert.deepEqual(errors,[]);
    report.push({width,height,controls,metrics,labels,remembered});
  } finally { await ctx.close(); }
}
await writeFile(join(out,(values.label || 'after')+'.json'),JSON.stringify(report,null,2)+'\n');
await browser.close();
