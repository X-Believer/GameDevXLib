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

try {
  const desktop=await browser.newPage({viewport:{width:1440,height:820},reducedMotion:'reduce'});
  await desktop.goto(url('tga-2018-celeste'));
  assert.equal(await outline(desktop).getAttribute('open'),null);
  const button=await handle(desktop).boundingBox();
  assert.equal(button.x,0);
  assert(button.width>=44);
  assert(Number(await handle(desktop).evaluate(node=>getComputedStyle(node).opacity))<1);
  await handle(desktop).focus();
  await desktop.keyboard.press('Enter');
  assert(await panel(desktop).isVisible());
  const point=await panel(desktop).boundingBox();
  assert(point.x<50 && point.width>200);
  await desktop.keyboard.press('Escape');
  assert.equal(await outline(desktop).getAttribute('open'),null);
  assert(await handle(desktop).evaluate(node=>document.activeElement===node));
  await handle(desktop).click();
  await panel(desktop).locator('a').nth(2).click();
  assert.equal(await outline(desktop).getAttribute('open'),null);
  await desktop.waitForFunction(()=>document.activeElement?.id===decodeURIComponent(location.hash.slice(1)));
  assert(await desktop.evaluate(()=>document.activeElement.getBoundingClientRect().top>=-1));

  const phone=await browser.newPage({viewport:{width:320,height:680},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  await phone.goto(url('gas-scenario-013','en/'));
  await phone.evaluate(()=>document.documentElement.dataset.dockFoot='');
  await handle(phone).tap();
  assert.equal(await panel(phone).getAttribute('aria-label'),'Article outline');
  assert(await panel(phone).evaluate(node=>node.getBoundingClientRect().right<=innerWidth));
  const bottom=await panel(phone).evaluate(node=>node.getBoundingClientRect().bottom);
  assert(bottom<640,'the panel should clear the reading soundtrack bar');
  await panel(phone).locator('a').nth(1).tap();
  assert.equal(await outline(phone).getAttribute('open'),null);
  assert.equal(await phone.locator('details.answer').getAttribute('open'),'');
  await phone.waitForFunction(()=>document.activeElement?.id===decodeURIComponent(location.hash.slice(1)));

  const noScript=await browser.newPage({javaScriptEnabled:false,reducedMotion:'reduce'});
  await noScript.goto(url('gdc-2008'));
  await handle(noScript).click();
  await panel(noScript).locator('a').last().click();
  assert.match(noScript.url(),/#reader-sources$/);
  assert.equal(await noScript.locator('#reader-sources').count(),1);
} finally {await browser.close();}

console.log('Verified left bookmark, overlay, keyboard and touch dismissal, heading focus, folded GAS answers, dock clearance and basic outline without scripts.');
