import { locateArchiveShelf } from './locate-archive-shelf.mjs';
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { resolve, join } from 'node:path';
import { parseArgs } from 'node:util';

const { values } = parseArgs({ options: Object.fromEntries(['site','out','label','playwright','edge'].map(k => [k, { type: 'string' }])) });
const out = resolve(values.out || '.qa/reader');
await mkdir(join(out, 'browser-tmp'), { recursive: true });
process.env.TEMP = process.env.TMP = process.env.TMPDIR = join(out, 'browser-tmp');
const { chromium } = createRequire(import.meta.url)(values.playwright || process.env.PLAYWRIGHT_MODULE || 'playwright-core');
const browser = await chromium.launch({ executablePath: values.edge || process.env.EDGE_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', args: ['--enable-webgl','--enable-unsafe-swiftshader'] });
const site = values.site || 'http://127.0.0.1:4395/GameDevXLib/';
const label = values.label || 'after';
const report = {};
const recordId = 'gdc-2015-foddy-physics';
try {
  const devices = { desktop: { width:1600, height:900 }, mobile: { width:390, height:844 } };
  devices.narrow = { width:320, height:640 };
  for (const [device, viewport] of Object.entries(devices)) {
    const ctx = await browser.newContext({ viewport, deviceScaleFactor:1, colorScheme:'dark', isMobile:device !== 'desktop', hasTouch:device !== 'desktop', serviceWorkers:'block' });
    try {
      await ctx.addInitScript(() => localStorage.setItem('GameDevXLib:rhine-settings:v1', JSON.stringify({sound:false,music:false,quality:true,colorTheme:'dark'})));
      const page = await ctx.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(new URL('?scene=archive&mode=3d&record='+recordId, site).href);
      await page.waitForFunction(() => window.rhine?.stats().startup === 'started');
      await page.locator('#loading').waitFor({ state:'detached' });
      const record = await page.evaluate(async () => (await (await fetch(document.querySelector('#viewport').dataset.catalogUrl)).json()).records.find(r => r.id === window.rhine.stats().selected));
      assert.equal(record.id, recordId);
      await page.locator('.selected-record [data-action="open"]').click();
      await page.waitForFunction(() => window.rhine.stats().mode === 'detail' && !document.querySelector('#detail-content').inert && Number(getComputedStyle(document.querySelector('#detail-content')).opacity) > .99 && !document.querySelector('.document-redaction-window') && window.rhine.stats().drawCalls > 0);
      await page.evaluate(() => document.fonts.ready);
      const p = page.locator('#detail-content');
      if (label !== 'before') assert.equal(await p.locator('h2').innerText(), record.title);
      assert.ok((await p.innerText()).includes(record.title));
      const source = p.locator('.preview-byline a[target="_blank"]');
      const full = p.getByRole('link', { name:'阅读全文 ' + record.title });
      assert.equal(await source.getAttribute('href'), record.source);
      assert.equal(await full.getAttribute('href'), record.href);
      await page.screenshot({ path: join(out, device+'-'+label+'.jpg'), type:'jpeg', quality:87 });
      const bounds = await p.boundingBox();
      const clip = await p.evaluate(e => ({ width:e.clientWidth, content:e.scrollWidth, height:e.clientHeight, totalHeight:e.scrollHeight }));
      assert.ok(clip.content <= clip.width + 1);
      let action;
      if (label !== 'before') {
        assert((await source.innerText()).includes(record.sourceLabel));
        const feature = record.passages[0];
        assert.equal(await p.locator('.preview-passage').getAttribute('href'),feature.href);
        assert.equal(await p.locator('.preview-passage strong').innerText(),feature.heading || '从首段读起');
        const contrast = await p.locator('.preview-extract').evaluate(card => {
          const lum = color => {
            const channels = color.match(/[\d.]+/g).slice(0,3).map(n=>Number(n)/255)
              .map(n=>n<=.04045 ? n/12.92 : ((n+.055)/1.055)**2.4);
            return channels[0]*.2126+channels[1]*.7152+channels[2]*.0722;
          };
          const paper = lum(getComputedStyle(card).backgroundColor);
          const content = [...card.querySelectorAll('strong,p')].map(node => lum(getComputedStyle(node).color));
          const ratios = [...card.querySelectorAll('strong,p,.preview-reference > span,.preview-reference a')].map(node=>{
            const ink=lum(getComputedStyle(node).color);
            return (Math.max(ink,paper)+.05)/(Math.min(ink,paper)+.05);
          });
          return {paper,content,ratios};
        });
        assert(contrast.paper<.03 && contrast.content.every(ink=>ink>.8),'Expected a near-black card with white text');
        assert(contrast.ratios.every(ratio=>ratio>=4.5),'Excerpt text contrast '+contrast.ratios);
        assert.equal(await p.locator('.preview-reference a').getAttribute('href'),feature.citation.href);
        assert((await p.locator('.preview-reference a').innerText()).includes(feature.citation.label));
        await p.locator('.preview-reference').evaluate(el=>el.scrollIntoView({block:'center'}));
        const referenceBox = await p.locator('.preview-reference a').boundingBox();
        const excerptBox = await p.locator('.preview-extract p').boundingBox();
        const footerBox = await p.locator('.preview-actions').boundingBox();
        assert(referenceBox.y + referenceBox.height <= footerBox.y && excerptBox.y + 24 <= footerBox.y,
          'Source and first line must be readable above the fixed actions');
        // The source citation should lead to the video moment actually cited in this paragraph.
        assert((new URL(feature.citation.href)).searchParams.get('t') === '77s');
        const passageTab = page.waitForEvent('popup');
        // Test the browser navigation without requiring the video host or loading its media.
        await ctx.route(feature.citation.href, route=>route.fulfill({contentType:'text/html',body:'<title>Source</title>'}));
        await p.locator('.preview-reference a').click();
        const opened = await passageTab;
        await opened.waitForLoadState();
        assert.equal(opened.url(), feature.citation.href);
        await opened.close();
        await p.locator('.preview-passage').click();
        const paragraph = page.locator('.prose p:target');
        await paragraph.waitFor({state:'visible'});
        assert.equal(new URL(page.url()).hash,new URL(feature.href,site).hash);
        assert(await paragraph.locator('a').evaluateAll((items, href)=>items.some(a=>a.href === href),feature.citation.href));
        await page.goBack();
        await page.waitForFunction(() => window.rhine?.stats().startup === 'started');
        if (await page.evaluate(() => window.rhine.stats().mode === 'archive')) {
          await page.locator('.selected-record [data-action="open"]').click();
        }
        await page.waitForFunction(id => {
          const panel = document.querySelector('#detail-content');
          return window.rhine.stats().selected === id && !panel.inert && Number(panel.style.opacity) > .99;
        }, recordId);
        await p.locator('.preview-outline summary').click();
        const chapters = await p.locator('.preview-chapters a').evaluateAll(links => links.map(link => link.getAttribute('href')));
        assert.deepEqual(chapters, record.headings.slice(0, 2).map(h => h.href));
        const scroll = p.locator('.preview-scroll');
        assert.ok(await scroll.evaluate(e => e.scrollWidth <= e.clientWidth + 1));
        action = await full.boundingBox();
        assert.ok(action.height >= (device === 'desktop' ? 40 : 44)
          && action.y >= 0 && action.y + action.height < viewport.height, JSON.stringify({device,action}));
        await scroll.evaluate(e => { e.scrollTop = e.scrollHeight; });
        assert.deepEqual(await full.boundingBox(), action);
        await scroll.evaluate(e => { e.scrollTop = 0; });
      }
      await p.getByRole('tab', { name:/概述|摘要|选读/ }).focus();
      await page.keyboard.press('ArrowRight');
      const notes = p.locator('[data-tab="notes"]');
      assert.equal(await notes.getAttribute('aria-selected'), 'true');
      const passage = p.locator('.research-notes a').first();
      assert.equal(await passage.getAttribute('href'), record.passages[0].href);
      await notes.focus();
      await page.keyboard.press('ArrowRight');
      assert.equal(await p.locator('[data-tab="history"]').getAttribute('aria-selected'), 'true');
      assert.ok(await p.locator('.log-row').count() > 0);
      await p.locator('[data-action="bookmark"]').click();
      assert.equal(await p.locator('[data-action="bookmark"]').getAttribute('aria-pressed'), 'true');
      assert((await page.evaluate(()=>window.rhine.stats().saved)).includes(record.id));
      await page.locator('[data-action="model-viewer"]').click();
      await page.locator('[data-viewer="frosted"]').click();
      await page.locator('[data-viewer="explode"]').click();
      await page.locator('[data-viewer="close"]').click();
      await full.click();
      await page.locator('article.reader h1').waitFor();
      assert.equal(await page.locator('article.reader h1').innerText(), record.title);
      await page.goBack();
      await page.waitForFunction(() => window.rhine?.stats().startup === 'started');
      if (await page.evaluate(() => window.rhine.stats().mode === 'archive')) {
        await page.locator('.selected-record [data-action="open"]').click();
      }
      await page.locator('[data-action="back"]').click();
      await page.waitForFunction(() => window.rhine.stats().mode === 'archive');
      if (label !== 'before' && device === 'desktop') {
        const colors = new Set();
        for (let lane = 0; lane < 5; lane++) {
          const shelf = await locateArchiveShelf(page,lane);
          const category = await shelf.locator(':scope > span').textContent();
          await shelf.click();
          await page.locator('.selected-record [data-action="open"]').click();
          await page.waitForFunction(() => window.rhine.stats().mode === 'detail' && !document.querySelector('#detail-content').inert);
          assert.equal(await p.locator('.preview-section > span').first().innerText(), category);
          colors.add(await p.evaluate(e => getComputedStyle(e).borderTopColor));
          await page.locator('[data-action="back"]').click();
        }
        assert.deepEqual([...colors], ['rgb(216, 187, 137)']);
      }
      assert.deepEqual(errors, []);
      report[device] = { viewport, record:record.id, bounds, clip, action, checks:['3D extraction','title','source','full text','keyboard tabs','paragraph anchor','access history','bookmark','model viewer','archive return'] };
    } finally { await ctx.close(); }
  }
} finally {
  await writeFile(join(out, 'reader-'+label+'.json'),JSON.stringify(report, null, 2)+'\n');
  await browser.close();
}
