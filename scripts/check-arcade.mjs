import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { parseArgs } from 'node:util';

const { values } = parseArgs({options:{site:{type:'string'},playwright:{type:'string'}}});
const site = new URL(values.site);
const { chromium } = createRequire(import.meta.url)(values.playwright || 'playwright-core');
const browser = await chromium.launch({channel:'msedge',args:['--enable-webgl','--enable-unsafe-swiftshader']});
const route = (locale='') => new URL(locale+'?mode=3d&scene=archive',site).href;
const shelf = page => page.locator('[data-arcade-shelf]');
const opening = page => page.locator('#archive-arcade[open]');
const score = page => page.locator('#archive-arcade [data-score]');
const board = page => page.locator('#archive-arcade canvas');
const next = page => page.locator('[data-spine-step="1"]');
const close = page => page.locator('[data-arcade-close]');
const isArcadeChunk = url => /\/_astro\/arcade\.[^/?]+\.js/.test(url);
async function reveal(page) {
  await page.locator('.spine-tab').first().waitFor();
  for (let i=0;i<7 && !await shelf(page).isVisible();i++) await next(page).click();
  await shelf(page).waitFor();
}

try {
  const desktop=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  const requests=[];
  desktop.on('request',request=>requests.push(request.url()));
  desktop.on('pageerror',error=>console.error(error));
  await desktop.goto(route());
  await reveal(desktop);
  assert(!requests.some(isArcadeChunk),'game code loaded before opening the games');
  const selected=await desktop.evaluate(()=>window.rhine.stats().selected);
  await shelf(desktop).click();
  const dialog=opening(desktop);
  await dialog.waitFor();
  assert(requests.some(isArcadeChunk),'no separate games chunk requested');
  assert.equal(await dialog.locator('[data-game]').count(),6);
  const shelfFrames=await desktop.evaluate(()=>window.rhine.stats().renderedFrames);
  assert(Number.isInteger(shelfFrames));

  await desktop.evaluate(()=>{ window.originalGameRandom=Math.random; Math.random=()=>.5; });
  const classics = {
    maze:'吃豆人', runner:'小恐龙跑酷', defense:'外星侵略者', stack:'俄罗斯方块', cards:'记忆翻牌', bridge:'桥牌',
  };
  const pick=async id=>{
    const tile=dialog.locator('[data-game="'+id+'"]');
    assert.equal(await tile.locator('strong').textContent(),classics[id]);
    await tile.click();
    await dialog.getByRole('heading',{name:classics[id],exact:true}).waitFor();
    assert.match(await dialog.locator('[data-instructions]').textContent(),/^本站玩法/);
    const intro=dialog.getByText('经典游戏介绍',{exact:true});
    await intro.press('Space');
    assert((await dialog.locator('[data-classic-intro]').textContent()).length>=35);
    const source=dialog.locator('[data-classic-source]');
    await source.waitFor();
    assert.match(await source.getAttribute('href'),/^https:\/\//);
    const live=id!=='cards' && id!=='bridge';
    if(live) await dialog.getByRole('button',{name:'继续',exact:true}).waitFor();
    await intro.press('Space');
    await source.waitFor({state:'hidden'});
    if(live) await dialog.getByRole('button',{name:'继续',exact:true}).click();
  };
  const back=()=>dialog.locator('[data-arcade-back]').click();
  await pick('maze');
  assert.match(await score(desktop).textContent(),/分数 0.*剩余豆子 \d+.*生命 3.*关卡 1/);
  assert.equal(await board(desktop).getAttribute('width'),'360');
  await desktop.keyboard.press('ArrowLeft');
  await desktop.waitForFunction(()=>/分数 [2-9]\d/.test(document.querySelector('[data-score]').textContent));
  await back();

  await pick('runner');
  await desktop.waitForFunction(()=>/距离 [1-9]/.test(document.querySelector('[data-score]').textContent));
  await dialog.locator('[data-arcade-action=action]').click();
  await dialog.locator('[data-arcade-action=down]').click();
  await dialog.locator('[data-arcade-pause]').click();
  const paused=await score(desktop).textContent();
  await desktop.waitForTimeout(350);
  assert.equal(await score(desktop).textContent(),paused);
  await dialog.locator('[data-arcade-pause]').click();
  await desktop.waitForFunction(previous=>document.querySelector('[data-score]').textContent!==previous,paused);
  assert.equal(await desktop.evaluate(()=>window.rhine.stats().renderedFrames),shelfFrames,'WebGL continued drawing behind the game');
  await back();

  await pick('defense');
  await desktop.keyboard.down('Space');
  await desktop.waitForFunction(()=>/分数 [1-9]/.test(document.querySelector('[data-score]').textContent));
  await desktop.keyboard.up('Space');
  await back();

  await pick('stack');
  await desktop.keyboard.press('c');
  await desktop.keyboard.press('z');
  await desktop.keyboard.press('Space');
  await desktop.waitForFunction(()=>/分数 [1-9].*消行 0/.test(document.querySelector('[data-score]').textContent));
  await back();

  await pick('cards');
  const deck=[0,1,2,3,4,5,0,1,2,3,4,5];
  for(let i=deck.length-1;i>0;i--) [deck[i],deck[Math.floor((i+1)*.5)]]=[deck[Math.floor((i+1)*.5)],deck[i]];
  const card=index=>dialog.locator('[data-card="'+index+'"]');
  await card(0).click();
  const mismatch=deck.findIndex(symbol=>symbol!==deck[0]);
  await card(mismatch).click();
  await desktop.waitForFunction(()=>!document.querySelector('.arcade-cards [data-face]'));
  for(let i=0;i<6;i++) {
    await card(deck.indexOf(i)).click();
    await card(deck.lastIndexOf(i)).click();
  }
  await dialog.getByText('任务完成。',{exact:true}).waitFor();
  assert.equal(await dialog.locator('[data-face=matched]').count(),12);
  await dialog.locator('[data-arcade-card-mode]').click();
  assert.match(await score(desktop).textContent(),/玩家 1 0.*玩家 2 0.*当前回合 1/);
  await card(0).click();
  await card(mismatch).click();
  await desktop.waitForFunction(()=>/当前回合 2/.test(document.querySelector('[data-score]').textContent));
  for(let i=0;i<6;i++) {
    await card(deck.indexOf(i)).click();
    await card(deck.lastIndexOf(i)).click();
  }
  await dialog.getByText('玩家 2 获胜。',{exact:true}).waitFor();
  await back();

  await pick('bridge');
  const bridge=dialog.locator('.arcade-bridge');
  const yourCall=bridge.getByText('轮到你叫牌。',{exact:true});
  await yourCall.waitFor();
  assert.equal(await bridge.locator('.bridge-seat-2 .bridge-card').count(),13);
  assert.equal(await bridge.locator('.bridge-seat-0 .bridge-card').count(),0);
  await bridge.locator('[data-bridge-action=bid]').click();
  await bridge.locator('[data-bridge-action="continue"], [data-bridge-action="play"]:enabled, [data-bridge-action="call"][data-call-code="-1"]').first().waitFor();
  for(let i=0;i<8 && await bridge.getAttribute('data-phase')==='auction';i++) {
    await bridge.locator('[data-call-code="-1"]').click();
    if(await bridge.getAttribute('data-phase')==='auction') {
      await bridge.locator('[data-bridge-action="play"]:enabled, [data-bridge-action="continue"], [data-call-code="-1"]').first().waitFor();
    }
  }
  await bridge.locator('.bridge-contract').waitFor();
  assert.match(await bridge.locator('.bridge-contract').textContent(),/需 [7-9]|需 1[0-3]/);
  const advanceBridge=bridge.locator('[data-bridge-action="continue"], [data-bridge-action="play"]:enabled');
  for(let i=0;i<3;i++) await advanceBridge.first().click();
  await dialog.locator('[data-arcade-reset]').click();
  await yourCall.waitFor();
  assert.equal(await bridge.locator('.bridge-seat-2 .bridge-card').count(),13);
  await desktop.evaluate(()=>{ Math.random=window.originalGameRandom; });
  await desktop.keyboard.press('Escape');
  await dialog.waitFor({state:'hidden'});
  assert.equal(await desktop.evaluate(()=>window.rhine.stats().selected),selected);
  assert.equal(await shelf(desktop).evaluate(button=>document.activeElement===button),true);
  assert.equal(await desktop.evaluate(()=>document.documentElement.hasAttribute('data-arcade-open')),false);
  await desktop.close();

  const phone=await browser.newPage({
    viewport:{width:320,height:720},isMobile:true,hasTouch:true,reducedMotion:'reduce',
  });
  await phone.goto(route('en/'));
  await reveal(phone);
  await shelf(phone).tap();
  await opening(phone).getByRole('heading',{name:'Mini games',exact:true}).waitFor();
  await opening(phone).locator('[data-game=maze]').tap();
  await opening(phone).getByRole('heading',{name:'PAC-MAN',exact:true}).waitFor();
  const phoneIntro=opening(phone).getByText('About the classic',{exact:true});
  await phoneIntro.tap();
  const phoneDescription=opening(phone).locator('[data-classic-intro]');
  await phoneDescription.waitFor();
  assert.match(await phoneDescription.textContent(),/Namco.*1980/);
  await phoneIntro.tap();
  await opening(phone).getByRole('button',{name:'Resume',exact:true}).tap();
  const controls=opening(phone).locator('.arcade-controls');
  await controls.locator('[data-arcade-action=left]').tap();
  await phone.waitForFunction(()=>/Score [2-9]\d/.test(document.querySelector('[data-score]').textContent));
  assert(await opening(phone).evaluate(node=>node.scrollWidth<=node.clientWidth+1));
  await opening(phone).locator('[data-arcade-back]').tap();
  await opening(phone).locator('[data-game=runner]').tap();
  await controls.getByRole('button',{name:'Jump'}).tap();
  await controls.getByRole('button',{name:'Duck'}).tap();
  await opening(phone).locator('[data-arcade-back]').tap();
  await opening(phone).locator('[data-game=bridge]').tap();
  await opening(phone).getByRole('heading',{name:'Contract Bridge',exact:true}).waitFor();
  await opening(phone).locator('.bridge-calls').waitFor();
  assert(await opening(phone).evaluate(node=>node.scrollWidth<=node.clientWidth+1));
  await close(phone).tap();
  await opening(phone).waitFor({state:'hidden'});
  await phone.close();
  console.log('Verified six playable games, bridge auction and play, lazy loading, paused 3D rendering, keyboard, touch, bilingual UI and return to the same archive.');
} finally {await browser.close();}
