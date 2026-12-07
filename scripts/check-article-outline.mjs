import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {parseArgs} from 'node:util';

const {values}=parseArgs({options:{site:{type:'string'},playwright:{type:'string'}}});
const root=new URL(values.site);
const {chromium}=createRequire(import.meta.url)(values.playwright || 'playwright-core');
const browser=await chromium.launch({channel:'msedge'});
const outline=page=>page.locator('[data-article-outline]');
const handle=page=>outline(page).locator('summary');
const panel=page=>outline(page).locator('nav');
const url=(slug,locale='')=>new URL(locale+'notes/'+slug+'/',root).href;
const masthead=page=>page.locator('.reader-masthead');
async function checkSticky(page) {
  await page.evaluate(() => {
    const scroller = document.querySelector('.folio-scroll');
    const scrollTarget = scroller.scrollHeight > scroller.clientHeight ? scroller : window;
    scrollTarget.scrollTo(0, 0);
  });
  const before = await masthead(page).boundingBox();
  const bookmark = await handle(page).boundingBox();
  const article = await page.locator('.reader h1').boundingBox();
  await page.evaluate(() => {
    const scroller = document.querySelector('.folio-scroll');
    const scrollTarget = scroller.scrollHeight > scroller.clientHeight ? scroller : window;
    scrollTarget.scrollTo(0, 500);
  });
  await page.waitForFunction(top => document.querySelector('.reader h1').getBoundingClientRect().top < top - 100, article.y);
  assert.equal((await masthead(page).boundingBox()).y, before.y);
  assert.equal((await handle(page).boundingBox()).y, bookmark.y);
  assert(await page.locator('.reader-tools').getByRole('button', {name:/批注|annotations/i}).first().isVisible());
}

async function checkNavigationScroll(page) {
  const nav = masthead(page).locator('.global-header nav');
  const box = await nav.evaluate(element => ({
    width: element.clientWidth,
    contentWidth: element.scrollWidth,
    linkTops: [...element.querySelectorAll('a')].map(link => link.offsetTop),
  }));
  assert.equal(new Set(box.linkTops).size, 1, 'the top navigation stays on one row');
  assert(box.contentWidth > box.width, 'overflowing links can be scrolled into view');
  await nav.locator('a').last().focus();
  assert(await nav.evaluate(element => element.scrollLeft > 0 &&
    element.lastElementChild.getBoundingClientRect().right <= element.getBoundingClientRect().right + 1));
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
}

try {
  const desktop=await browser.newPage({viewport:{width:1440,height:820},reducedMotion:'reduce'});
  await desktop.goto(url('tga-2018-celeste'));
  assert.equal(await outline(desktop).getAttribute('open'),null);
  const button=await handle(desktop).boundingBox();
  assert(button.width>=44);
  await checkSticky(desktop);
  await handle(desktop).focus();
  await desktop.keyboard.press('Enter');
  assert(await panel(desktop).isVisible());
  const point=await panel(desktop).boundingBox();
  assert(Math.abs(point.x - button.x)<2 && point.width>200);
  await desktop.keyboard.press('Escape');
  assert.equal(await outline(desktop).getAttribute('open'),null);
  assert(await handle(desktop).evaluate(node=>document.activeElement===node));
  await handle(desktop).click();
  await panel(desktop).locator('a').nth(2).click();
  assert.equal(await outline(desktop).getAttribute('open'),null);
  await desktop.waitForFunction(()=>document.activeElement?.id===decodeURIComponent(location.hash.slice(1)));
  assert(await desktop.evaluate(()=>document.activeElement.getBoundingClientRect().top >=
    document.querySelector('.reader-masthead').getBoundingClientRect().bottom - 1));

  const phone=await browser.newPage({viewport:{width:320,height:680},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  await phone.goto(url('gas-scenario-013','en/'));
  await phone.evaluate(()=>document.documentElement.dataset.dockFoot='');
  await checkNavigationScroll(phone);
  await handle(phone).tap();
  assert.equal(await panel(phone).getAttribute('aria-label'),'Article outline');
  assert(await panel(phone).evaluate(node=>node.getBoundingClientRect().right<=innerWidth));
  const bottom=await panel(phone).evaluate(node=>node.getBoundingClientRect().bottom);
  assert(bottom<640,'the panel should clear the reading soundtrack bar');
  await panel(phone).locator('a').nth(1).tap();
  assert.equal(await outline(phone).getAttribute('open'),null);
  assert.equal(await phone.locator('details.answer').getAttribute('open'),'');
  await phone.waitForFunction(()=>document.activeElement?.id===decodeURIComponent(location.hash.slice(1)));

  const landscape=await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  await landscape.goto(url('tga-2018-celeste'));
  await landscape.evaluate(()=>document.documentElement.dataset.dockFoot='');
  await checkSticky(landscape);
  await handle(landscape).tap();
  assert(await panel(landscape).evaluate(node=>node.getBoundingClientRect().bottom <=
    document.querySelector('.folio-scroll').getBoundingClientRect().bottom));

  const noScript=await browser.newPage({javaScriptEnabled:false,reducedMotion:'reduce'});
  await noScript.goto(url('gdc-2008'));
  await handle(noScript).click();
  await panel(noScript).locator('a').last().click();
  assert.match(noScript.url(),/#reader-sources$/);
  assert.equal(await noScript.locator('#reader-sources').count(),1);
} finally {await browser.close();}

console.log('Verified fixed masthead and bookmark, single-row scrollable navigation, heading clearance, keyboard and touch outline, landscape music dock, and outline without scripts.');
