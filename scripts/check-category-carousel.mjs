import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { parseArgs } from 'node:util';
import { locateArchiveShelf } from './locate-archive-shelf.mjs';

const {values} = parseArgs({options:{site:{type:'string'},playwright:{type:'string'}}});
const {chromium} = createRequire(import.meta.url)(values.playwright || 'playwright-core');
const site = new URL(values.site);
const browser = await chromium.launch({channel:'msedge',args:['--enable-webgl','--enable-unsafe-swiftshader']});
const home = (root, params='') => new URL('?mode=3d&scene=archive' + params,root).href;
const order = page => page.locator('.spine-tab').evaluateAll(nodes =>
  nodes.map(node=>node.dataset.shelf ?? node.dataset.lane));
const previous = page => page.locator('[data-spine-step="-1"]');
const next = page => page.locator('[data-spine-step="1"]');
const waitForTabs = page => page.locator('.spine-tab').first().waitFor({timeout:45000});
const savedSelection = page => page.evaluate(()=>window.rhine.stats().selected);
try {
  const desktop = await browser.newPage({viewport:{width:1600,height:900},reducedMotion:'reduce'});
  await desktop.goto(home(site));
  await waitForTabs(desktop);
  const initial=await order(desktop);
  assert.equal(initial.length,5);
  const selected=await savedSelection(desktop);
  const seen=new Set(initial);
  for(let count=0;count<9;count++) {
    await next(desktop).click();
    for (const item of await order(desktop)) seen.add(item);
  }
  assert.deepEqual(await order(desktop),initial);
  assert.deepEqual([...seen].sort(),['0','1','2','3','4','algorithms','arcade','game-appreciation','portfolio']);
  await previous(desktop).click();
  await next(desktop).click();
  assert.deepEqual(await order(desktop),initial);
  assert.equal(await savedSelection(desktop),selected,'scrolling changed the selected record');
  const first=desktop.locator('.spine-tab').first();
  await first.focus();
  await desktop.keyboard.press('End');
  const algorithmShelf=desktop.locator('.spine-tab[data-shelf="algorithms"]');
  assert.equal(await algorithmShelf.evaluate(tile=>tile===document.activeElement),true);
  await desktop.keyboard.press('ArrowLeft');
  assert.equal(await desktop.locator('[data-arcade-shelf]').evaluate(tile=>tile===document.activeElement),true);
  await desktop.keyboard.press('ArrowLeft');
  const portfolio=desktop.locator('.spine-tab[data-shelf="portfolio"]');
  assert(await portfolio.isVisible());
  assert.equal(await portfolio.evaluate(link=>link===document.activeElement),true);
  await desktop.keyboard.press('ArrowRight');
  await desktop.keyboard.press('ArrowRight');
  await desktop.keyboard.press('ArrowRight');
  assert.equal(await desktop.locator('.spine-tab[data-lane="0"]').evaluate(tab=>tab===document.activeElement),true);
  await desktop.locator('.spine-pages').hover();
  const beforeWheel=await order(desktop);
  await desktop.mouse.wheel(0,121);
  await desktop.waitForFunction(first=>{ const item=document.querySelector('.spine-tab'); return (item?.dataset.shelf ?? item?.dataset.lane)!==first; },beforeWheel[0]);
  const shelf=await locateArchiveShelf(desktop,4);
  await shelf.click();
  await desktop.waitForFunction(()=>document.querySelector('.spine-tab[data-lane="4"]')?.getAttribute('aria-pressed')==='true');
  assert.notEqual(await savedSelection(desktop),selected);

  for(let i=0;i<9&&!await algorithmShelf.isVisible();i++) await next(desktop).click();
  await algorithmShelf.click();
  assert.equal(await desktop.evaluate(()=>window.rhine.stats().selectedLane),8);
  assert.equal(await algorithmShelf.locator('small').textContent(),'214 篇');
  await desktop.locator('#archive-ui .read-file').click();
  await desktop.locator('#preview-title').waitFor();
  assert.match(await desktop.locator('#detail-content .preview-full').getAttribute('href'), /\/notes\/(?:leetcode-|game-algorithm-)/);

  const mobile = await browser.newPage({viewport:{width:320,height:720},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  const en = new URL('en/',site);
  await mobile.goto(home(en));
  await waitForTabs(mobile);
  const beforeSwipe = await order(mobile);
  assert.equal(beforeSwipe.length,2);
  const bounds = await mobile.locator('.spine-pages').boundingBox();
  const cdp = await mobile.context().newCDPSession(mobile);
  const point = x => ({x, y:bounds.y+bounds.height/2});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point(bounds.x+bounds.width-12)]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[point(bounds.x+24)]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await mobile.waitForFunction(first=>{ const item=document.querySelector('.spine-tab'); return (item?.dataset.shelf ?? item?.dataset.lane)!==first; },beforeSwipe[0]);
  const tile=mobile.locator('.spine-tab[data-shelf="portfolio"]');
  for(let i=0;i<9&&!await tile.isVisible();i++) await next(mobile).tap();
  const count=Number((await tile.locator('small').textContent()).split(' ')[0]);
  await tile.tap();
  assert.equal(await mobile.evaluate(()=>window.rhine.stats().mode),'archive');
  assert.equal(await mobile.evaluate(()=>window.rhine.stats().selectedLane),6);
  await mobile.locator('#archive-ui .read-file').tap();
  await mobile.locator('#preview-title').waitFor();
  if (count) {
    const previewArticle = await mobile.locator('#detail-content .preview-full').getAttribute('href');
    assert(new URL(previewArticle, en).pathname.startsWith(new URL('notes/portfolio-', en).pathname));
    await mobile.goto(new URL('portfolio/',en).href);
  } else await mobile.locator('#detail-content .preview-full').tap();
  await mobile.waitForURL(new URL('portfolio/',en).href);
  await mobile.getByRole('heading',{name:'Portfolio',exact:true}).waitFor();
  assert.equal(await mobile.locator('.portfolio .card').count(),count);
  if (count) {
    await mobile.locator('.portfolio .card').first().tap();
    await mobile.locator('.prose h2').filter({hasText:/^Résumé highlights/}).waitFor();
    await mobile.locator(`.crumb a[href="${new URL('portfolio/',en).pathname}"]`).tap();
    await mobile.waitForURL(new URL('portfolio/',en).href);
    const hits = await mobile.evaluate(async () => {
      const pagefind = await import(new URL('../pagefind/pagefind.js', location.href).href);
      const { results } = await pagefind.search('GameDevXLib',{filters:{category:'portfolio'}});
      return (await Promise.all(results.map(result => result.data()))).map(result => result.url);
    });
    assert(hits.some(url => url.endsWith('/notes/portfolio-gamedevxlib/')));
  } else await mobile.getByText('Projects will appear here as they are published.',{exact:true}).waitFor();

  const noJS = await browser.newPage({javaScriptEnabled:false});
  await noJS.goto(new URL('browse/',site).href);
  await noJS.getByRole('link',{name:/作品集/}).click();
  await noJS.getByRole('heading',{name:'作品集',exact:true}).waitFor();
  assert.equal(await noJS.locator('.portfolio .card').count(),count);
  console.log(JSON.stringify({desktop:initial.length,mobile:beforeSwipe.length,categoryCount:seen.size,projects:count,mouse:true,keyboard:true,wheel:true,touch:true,bilingual:true,noJsBrowse:true}));
} finally { await browser.close(); }
