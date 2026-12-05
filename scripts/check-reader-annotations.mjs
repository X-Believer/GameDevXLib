import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { parseArgs } from 'node:util';

const { values } = parseArgs({ options: {
  site: {type:'string'}, playwright: {type:'string'}, edge: {type:'string'}, screenshots: {type:'string'},
} });
if (!values.site) throw new Error('Pass --site with a running GameDevXLib preview.');
const base = new URL(values.site.replace(/\/?$/, '/'));
const article = 'notes/gdc-2015-foddy-physics/';
const { chromium } = createRequire(import.meta.url)(values.playwright || 'playwright-core');
const browser = await chromium.launch(values.edge ? {executablePath:values.edge} : {channel:'msedge'});

async function selectText(page, selector, position = 0) {
  await page.locator(selector).scrollIntoViewIfNeeded();
  await page.evaluate(({ selector, position }) => {
    const source = document.querySelector(selector);
    const walker = document.createTreeWalker(source, NodeFilter.SHOW_TEXT);
    const selection = getSelection();
    let node;
    while ((node = walker.nextNode()) && node.length < position + 8) { /* Find a selectable text node. */ }
    const range = new Range();
    range.setStart(node, position);
    range.setEnd(node, Math.min(node.length, position + 20));
    selection.removeAllRanges();
    selection.addRange(range);
  }, { selector, position });
  await page.locator('.annotations-add').waitFor();
}

async function addNote(page, text) {
  await page.locator('.annotations-add').click();
  await page.locator('#annotation-text').fill(text);
  await page.locator('.annotation-primary').click();
  await page.locator('.annotation-card').filter({hasText:text}).waitFor();
}

try {
  const desktop = await browser.newPage({viewport:{width:1600,height:900}});
  await desktop.goto(new URL(article, base).href);
  const bookmark = desktop.locator('.article-outline summary');
  assert.equal(await bookmark.innerText(),'','The bookmark should have no visible label');
  assert.equal(await bookmark.getAttribute('aria-label'),'文章大纲');
  const paper = bookmark.locator('.bookmark-paper');
  assert.match(await paper.evaluate(node => getComputedStyle(node).clipPath), /^polygon\(/);
  const buttonBounds = await bookmark.boundingBox();
  const tucked = await paper.boundingBox();
  await bookmark.click();
  const outline = desktop.locator('#reader-outline');
  await outline.waitFor();
  await outline.evaluate(async node => { await Promise.all(node.getAnimations().map(animation => animation.finished)); });
  const [nav, panel, reader] = await Promise.all([
    desktop.locator('.global-header').boundingBox(), outline.boundingBox(), desktop.locator('article.reader').boundingBox(),
  ]);
  assert(buttonBounds.y >= nav.y + nav.height - 1);
  assert((await paper.boundingBox()).y >= tucked.y + 9,'The bookmark should pull out before the outline settles');
  assert(panel.y >= nav.y + nav.height && panel.y >= reader.y - 1);
  assert(panel.y + panel.height <= Math.min(900, reader.y + reader.height));
  assert(panel.height < 460, 'A short outline should only occupy the room it needs');
  if (values.screenshots) await desktop.screenshot({path:values.screenshots + '/reader-outline.png'});
  const target = outline.locator('li:nth-child(2) a');
  const hash = await target.getAttribute('href');
  await target.click();
  assert.equal(decodeURI(new URL(desktop.url()).hash), decodeURI(hash));
  assert(await outline.isHidden());
  await selectText(desktop, '.reader .subtitle');
  const above = await desktop.evaluate(() => {
    const source = getSelection().getRangeAt(0).getClientRects()[0];
    return document.querySelector('.annotations-add').getBoundingClientRect().bottom <= source.top;
  });
  assert(above, 'Selection action belongs above the selected passage when it fits');
  await addNote(desktop, '检查碰撞反馈 <b>plain text</b>');
  assert.equal(await desktop.locator('.annotation-text b').count(),0,'User notes must render as text');
  assert.equal(await desktop.evaluate(() => CSS.highlights.get('gdx-annotation-active').size), 1);
  const side = await desktop.locator('.annotations-panel').boundingBox();
  assert(side.x >= reader.x + reader.width, 'Wide readers have a separate right margin for notes');
  if (values.screenshots) await desktop.screenshot({path:values.screenshots + '/reader-annotations.png',animations:'disabled'});
  await desktop.locator('.annotations-close').click();
  await desktop.reload();
  await desktop.waitForFunction(() => CSS.highlights?.get('gdx-annotation')?.size === 1);
  await desktop.locator('.reader .subtitle').scrollIntoViewIfNeeded();
  await desktop.locator('.annotation-mark').click();
  await desktop.locator('.annotation-card[data-active]').waitFor();
  assert.match(await desktop.locator('.annotation-text').innerText(), /碰撞反馈/);
  await desktop.getByRole('button',{name:'编辑',exact:true}).click();
  await desktop.locator('#annotation-text').fill('保留上下文后复测碰撞反馈');
  await desktop.locator('.annotation-primary').click();
  await desktop.getByRole('button',{name:'定位原文',exact:true}).click();
  await desktop.getByRole('button',{name:'删除',exact:true}).click();
  assert.equal(await desktop.locator('[data-note-command=delete] svg').count(),1);
  assert.equal(await desktop.locator('[data-note-command=delete]').evaluate(node=>getComputedStyle(node).backgroundColor),'rgba(0, 0, 0, 0)');
  assert.match(await desktop.locator('.annotation-confirm').innerText(), /要删除这条批注吗/);
  assert.equal(await desktop.locator('.annotation-card').count(),1);
  await desktop.locator('.annotation-confirm').getByRole('button',{name:'取消'}).click();
  assert.equal(await desktop.locator('.annotation-card').count(),1);
  await desktop.getByRole('button',{name:'删除',exact:true}).click();
  await desktop.getByRole('button',{name:'确认删除',exact:true}).click();
  assert.equal(await desktop.locator('.annotation-card').count(),0);
  await desktop.reload();
  assert.equal(await desktop.locator('.annotation-mark').count(),0);
  const settings = desktop.locator('.header-tools .settings-open');
  const full = desktop.locator('.header-tools [data-fullscreen-toggle]');
  assert((await settings.boundingBox()).x < (await full.boundingBox()).x);
  await settings.click();
  const appearance = desktop.locator('#page-settings');
  await appearance.getByRole('button',{name:'浅色',exact:true}).click();
  assert.equal(await appearance.getByRole('button',{name:'浅色',exact:true}).getAttribute('aria-pressed'),'true');
  await appearance.locator('[data-volume=musicVolume]').fill('37');
  assert.equal(await desktop.locator('#music-volume').inputValue(),'37');
  await appearance.locator('[data-preset=reduced]').click();
  await desktop.keyboard.press('Escape');
  assert(await appearance.isHidden());
  await desktop.reload();
  assert.equal(await desktop.locator('html').getAttribute('data-site-theme'),'light');
  assert.equal(await desktop.locator('html').getAttribute('data-surface-motion'),'off');
  assert.equal(await desktop.locator('#music-volume').inputValue(),'37');
  await desktop.locator('.article-outline summary').click();
  assert.equal(await desktop.locator('#reader-outline').evaluate(node=>getComputedStyle(node).animationName),'none');
  await desktop.keyboard.press('Escape');
  if (values.screenshots) await desktop.screenshot({path:values.screenshots + '/reader-light.png'});
  for (const destination of ['browse/','library/','gdc/','interview/','saved/','portfolio/','labs/','labs/grid-circle/','categories/game-appreciation/','en/library/']) {
    await desktop.goto(new URL(destination,base).href);
    assert.equal(await desktop.locator('html').evaluate(node=>getComputedStyle(node).backgroundColor),'rgb(244, 241, 234)',destination);
    assert(await desktop.locator('.header-tools .settings-open').isVisible(),destination);
  }
  await desktop.locator('.header-tools .settings-open').click();
  assert.equal(await desktop.locator('#page-settings [data-volume=musicVolume]').inputValue(),'37');
  assert.equal(await desktop.locator('#page-settings [data-preset=reduced]').getAttribute('aria-pressed'),'true');

  const mobile = await browser.newContext({viewport:{width:390,height:760},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  const phone = await mobile.newPage();
  await phone.goto(new URL(article, base).href);
  await phone.locator('.article-outline summary').click();
  assert.equal(await phone.locator('#reader-outline').evaluate(node => getComputedStyle(node).animationName),'none');
  await phone.keyboard.press('Escape');
  await selectText(phone, '.reader .subtitle', 3);
  await addNote(phone, '手机批注');
  const mobilePanel = await phone.locator('.annotations-panel').boundingBox();
  assert(mobilePanel.x >= 0 && mobilePanel.x + mobilePanel.width <= 390);
  assert(mobilePanel.y > 100 && mobilePanel.y + mobilePanel.height <= 760);
  if (values.screenshots) await phone.screenshot({path:values.screenshots + '/reader-mobile.png'});
  await phone.goto(new URL('en/' + article, base).href);
  await phone.getByRole('button',{name:'Settings',exact:true}).tap();
  await phone.getByRole('button',{name:'Light',exact:true}).tap();
  await phone.getByRole('button',{name:'Close settings',exact:true}).tap();
  assert.equal(await phone.locator('html').getAttribute('data-site-theme'),'light');
  assert(await phone.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await phone.getByRole('button',{name:'Annotations',exact:true}).click();
  assert.equal(await phone.locator('.annotation-card').count(),0);
  assert.match(await phone.locator('.annotations-empty').innerText(),/No annotations/);
  await phone.locator('.annotations-close').tap();
  await selectText(phone, '.reader .subtitle');
  await addNote(phone, 'An English annotation');
  await phone.goto(new URL(article, base).href);
  await phone.locator('.annotations-toggle').tap();
  assert.equal(await phone.locator('.annotation-text').innerText(),'手机批注');
  await mobile.close();

  const fallback = await browser.newPage({viewport:{width:1100,height:720}});
  await fallback.addInitScript(() => { window.Highlight = undefined; });
  await fallback.goto(new URL(article, base).href);
  await selectText(fallback, '.reader .subtitle');
  await addNote(fallback, '旧浏览器仍能定位批注');
  await fallback.locator('.annotation-fallback span[data-active]').first().waitFor();
  await fallback.route('**/notes/gdc-2015-foddy-physics/', async route => {
    const response = await route.fetch();
    const body = (await response.text()).replace(/(class="subtitle"[^>]*>)/, '$1新增一段导语，用来测试批注定位。');
    await route.fulfill({response, body});
  });
  await fallback.reload();
  await fallback.locator('.annotation-mark').click();
  assert.equal(await fallback.locator('.annotation-text').innerText(),'旧浏览器仍能定位批注');
  for (const path of [article,'interview/','library/','browse/','portfolio/','en/library/']) {
    await fallback.goto(new URL(path, base).href);
    const mark = fallback.locator('.global-header .brand-mark');
    assert.equal(await mark.evaluate(node => getComputedStyle(node).stroke),'rgb(255, 255, 255)');
    assert.equal(await mark.locator('path').count(),2,'Header variants must use the same full white mark');
    const replay = fallback.locator('.logo-replay svg');
    if (await replay.count()) assert.equal(await replay.evaluate(node => getComputedStyle(node).color),'rgb(255, 255, 255)');
  }
  console.log('Reader outline and stored annotations passed on desktop and mobile in both languages.');
} finally {
  await browser.close();
}
