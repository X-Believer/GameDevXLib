import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { parseArgs } from 'node:util';

const { values } = parseArgs({options:{site:{type:'string'},playwright:{type:'string'}}});
const site = new URL(values.site);
const { chromium } = createRequire(import.meta.url)(values.playwright || 'playwright-core');
const browser = await chromium.launch({channel:'msedge',args:['--enable-webgl','--enable-unsafe-swiftshader']});
const route = (locale='') => new URL(locale+'?mode=3d&scene=archive',site).href;
const shelf = page => page.locator('[data-arcade-shelf]');
const opening = page => page.locator('#detail-content #archive-arcade');
const score = page => page.locator('#archive-arcade [data-score]');
const board = page => page.locator('#archive-arcade canvas');
const next = page => page.locator('[data-spine-step="1"]');
const close = page => opening(page).locator('[data-action=back]');
const isArcadeChunk = url => /\/_astro\/arcade\.[^/?]+\.js/.test(url);
async function reveal(page) {
  await page.locator('.spine-tab').first().waitFor();
  for (let i=0;i<7 && !await shelf(page).isVisible();i++) await next(page).click();
  await shelf(page).waitFor();
}

async function chooseTape(page,id,touch=false) {
  const record='arcade-'+id;
  const advance=page.locator('.archive-navigation [data-action=next]');
  for (let i=0;i<6 && await page.evaluate(()=>window.rhine.stats().selected)!==record;i++) {
    if(touch) await advance.tap(); else await advance.click();
  }
  assert.equal(await page.evaluate(()=>window.rhine.stats().selected),record);
  assert.equal(await page.evaluate(()=>window.rhine.stats().selectedLane),7);
  const preview=page.locator('#archive-ui .read-file');
  if(touch) await preview.tap(); else await preview.click();
  await opening(page).locator('.arcade-play').waitFor();
  assert.equal(await opening(page).locator('[data-action=play-game]').count(),0);
}

try {
  const desktop=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  const requests=[];
  desktop.on('request',request=>requests.push(request.url()));
  desktop.on('pageerror',error=>console.error(error));
  await desktop.goto(route());
  await reveal(desktop);
  assert(!requests.some(isArcadeChunk),'game code loaded before opening the games');
  await shelf(desktop).click();
  assert.equal(await desktop.evaluate(()=>window.rhine.stats().mode),'archive');
  assert.equal(await desktop.evaluate(()=>window.rhine.stats().selected),'arcade-maze');
  assert.equal(await desktop.locator('#record-full').isVisible(),false);
  assert.match(await shelf(desktop).locator('small').textContent(),/^6/);
  const dialog=opening(desktop);
  await desktop.evaluate(()=>{ window.originalGameRandom=Math.random; Math.random=()=>.5; });
  const classics = {
    maze:'吃豆人', runner:'小恐龙跑酷', defense:'外星侵略者', stack:'俄罗斯方块', cards:'记忆翻牌', bridge:'桥牌',
  };
  const pick=async id=>{
    if(id==='maze') assert(!requests.some(isArcadeChunk),'game code loaded before opening the tape preview');
    await chooseTape(desktop,id);
    await desktop.getByRole('heading',{name:classics[id],exact:true}).waitFor();
    await dialog.locator('[data-instructions]').waitFor();
    assert(requests.some(isArcadeChunk),'no separate games chunk requested');
    assert.equal(await dialog.evaluate(node=>Boolean(node.closest('#detail-content'))),true);
    assert.equal(await desktop.locator('dialog#archive-arcade').count(),0);
    assert.match(await dialog.locator('[data-instructions]').textContent(),/^本站玩法/);
    const intro=dialog.getByRole('heading',{name:'经典游戏介绍',exact:true});
    await intro.waitFor();
    assert((await dialog.locator('[data-classic-intro]').textContent()).length>=35);
    const source=dialog.locator('[data-classic-source]');
    await source.waitFor();
    assert.match(await source.getAttribute('href'),/^https:\/\//);
    assert(await dialog.getByRole('button',{name:'继续',exact:true}).isVisible());
    const columns=await dialog.evaluate(host=>{
      const field=host.querySelector('.arcade-field').getBoundingClientRect();
      const guide=host.querySelector('.arcade-guide').getBoundingClientRect();
      const session=host.querySelector('.arcade-guide .arcade-session').getBoundingClientRect();
      const preview=host.closest('#detail-content').getBoundingClientRect();
      const cassette=document.querySelector('.object-caption');
      const label=cassette.getBoundingClientRect();
      return {cassette: cassette.checkVisibility() && label.right<=preview.left && preview.left>=innerWidth/2,
        divided: field.left>=preview.left && field.right<guide.left && guide.right<=preview.right,
        actions: session.left>=guide.left && session.right<=guide.right };
    });
    assert(Object.values(columns).every(Boolean),JSON.stringify(columns));
  };
  const back=async ()=>{
    await close(desktop).click();
    await desktop.waitForFunction(()=>window.rhine.stats().mode==='archive');
    assert.equal(await dialog.locator('.arcade-play').count(),0);
  };
  await pick('maze');
  assert.match(await score(desktop).textContent(),/分数 0.*剩余豆子 \d+.*生命 3.*关卡 1/);
  assert.equal(await board(desktop).getAttribute('width'),'360');
  await desktop.keyboard.press('ArrowLeft');
  await desktop.waitForFunction(()=>/分数 [2-9]\d/.test(document.querySelector('[data-score]').textContent));
  await back();

  await pick('runner');
  await desktop.waitForTimeout(400);
  assert.equal(await score(desktop).textContent(),'距离 0');
  const canvasBackground = () => board(desktop).evaluate(canvas=>
    [...canvas.getContext('2d').getImageData(1,1,1,1).data]);
  assert.deepEqual(await canvasBackground(),[17,30,40,255]);
  await desktop.locator('.system-nav .settings-button').click();
  await desktop.locator('[data-color-theme=light]').click();
  await desktop.waitForFunction(()=>{
    const ctx=document.querySelector('#archive-arcade canvas').getContext('2d');
    return [...ctx.getImageData(1,1,1,1).data].join(',')==='244,241,234,255';
  });
  assert.equal(await score(desktop).textContent(),'距离 0');
  await desktop.locator('[data-color-theme=dark]').click();
  await desktop.locator('.settings-modal [data-action=close-modal]').click();
  assert.deepEqual(await canvasBackground(),[17,30,40,255]);
  await dialog.getByRole('button',{name:'继续',exact:true}).click();
  await desktop.waitForFunction(()=>/距离 [1-9]/.test(document.querySelector('[data-score]').textContent));
  await dialog.locator('[data-arcade-action=action]').click();
  await dialog.locator('[data-arcade-action=down]').click();
  await dialog.locator('[data-arcade-pause]').click();
  const paused=await score(desktop).textContent();
  await desktop.waitForTimeout(350);
  assert.equal(await score(desktop).textContent(),paused);
  await dialog.locator('[data-arcade-pause]').click();
  await desktop.waitForFunction(previous=>document.querySelector('[data-score]').textContent!==previous,paused);
  assert(await desktop.locator('#three-scene canvas').isVisible(),'The physical cassette vanished during play');
  await back();

  await pick('defense');
  await desktop.keyboard.down('Space');
  await desktop.waitForFunction(()=>/分数 [1-9]/.test(document.querySelector('[data-score]').textContent));
  await desktop.keyboard.up('Space');
  await back();

  await pick('stack');
  const panelGap=await dialog.evaluate(host=>{
    const pane=host.querySelector('.preview-scroll').getBoundingClientRect();
    const game=host.querySelector('.arcade-play').getBoundingClientRect();
    return pane.bottom-game.bottom;
  });
  assert(panelGap>=0 && panelGap<=22,'The desktop game panel has excess height');
  const desktopBoard=await dialog.evaluate(host=>{
    const canvas=host.querySelector('canvas').getBoundingClientRect();
    const guide=host.querySelector('.arcade-guide').getBoundingClientRect();
    const score=host.querySelector('[data-score]').getBoundingClientRect();
    return {height:canvas.height,aligned:Math.abs(canvas.top-guide.top)<=1 && Math.abs(canvas.bottom-guide.bottom)<=1,
      scoreBelow:score.top>=canvas.bottom && score.left>=canvas.left-1 && score.right<=canvas.right+1};
  });
  assert(desktopBoard.height>=210 && desktopBoard.aligned && desktopBoard.scoreBelow,JSON.stringify(desktopBoard));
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
  assert.equal(await desktop.evaluate(()=>window.rhine.stats().selected),'arcade-bridge');
  assert.equal(await desktop.locator('#archive-ui .read-file').evaluate(button=>document.activeElement===button),true);
  assert.equal(await dialog.locator('.arcade-play').count(),0);
  await desktop.close();

  const phone=await browser.newPage({
    viewport:{width:320,height:720},isMobile:true,hasTouch:true,reducedMotion:'reduce',
  });
  await phone.goto(route('en/'));
  await reveal(phone);
  await shelf(phone).tap();
  await chooseTape(phone,'maze',true);
  await phone.getByRole('heading',{name:'PAC-MAN',exact:true}).waitFor();
  await opening(phone).getByRole('heading',{name:'About the classic',exact:true}).waitFor();
  const phoneDescription=opening(phone).locator('[data-classic-intro]');
  await phoneDescription.waitFor();
  assert.match(await phoneDescription.textContent(),/Namco.*1980/);
  assert(await opening(phone).evaluate(host=>
    host.querySelector('.arcade-field').getBoundingClientRect().bottom <
    host.querySelector('.arcade-guide').getBoundingClientRect().top));
  const controls=opening(phone).locator('.arcade-controls');
  await controls.locator('[data-arcade-action=left]').tap();
  await phone.waitForFunction(()=>/Score [2-9]\d/.test(document.querySelector('[data-score]').textContent));
  assert(await opening(phone).evaluate(node=>node.scrollWidth<=node.clientWidth+1));
  await close(phone).tap();
  await chooseTape(phone,'runner',true);
  await controls.getByRole('button',{name:'Jump'}).tap();
  await controls.getByRole('button',{name:'Duck'}).tap();
  await close(phone).tap();
  await chooseTape(phone,'bridge',true);
  await phone.getByRole('heading',{name:'Contract Bridge',exact:true}).waitFor();
  await opening(phone).locator('.bridge-calls').waitFor();
  assert(await opening(phone).evaluate(node=>node.scrollWidth<=node.clientWidth+1));
  assert(await opening(phone).evaluate(node=>
    node.closest('#detail-content').getBoundingClientRect().bottom <=
    document.querySelector('.system-footer').getBoundingClientRect().top+1),
    'The mobile game area overlaps the archive toolbar');
  await close(phone).tap();
  await opening(phone).waitFor({state:'hidden'});
  await phone.close();

  for(const [width,height,locale] of [[900,405,''],[844,390,''],[667,375,'en/'],[568,320,''],[320,640,'']]) {
    const compact=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    await compact.goto(route(locale)+'&record=arcade-stack');
    await compact.locator('#archive-ui .read-file').tap();
    await board(compact).waitFor();
    await compact.waitForFunction(()=>Number(document.querySelector('#detail-content').style.opacity)>.99);
    const layout=await opening(compact).evaluate(host=>{
      const pane=host.closest('#detail-content').getBoundingClientRect();
      const footer=document.querySelector('.system-footer').getBoundingClientRect();
      const tray=host.querySelector('.arcade-controls');
      const controls=[...tray.querySelectorAll('button')];
      const unboxed=[...controls,host.querySelector('.arcade-guide-jump')].every(button=>{
        const style=getComputedStyle(button);
        return style.backgroundColor==='rgba(0, 0, 0, 0)' && style.borderTopWidth==='0px';
      });
      const inFront=element=>{
        const {x,y,width,height,bottom}=element.getBoundingClientRect();
        const target=document.elementFromPoint(x+width/2,y+height/2);
        return bottom<=pane.bottom && element.contains(target);
      };
      const viewport=host.querySelector('.preview-scroll').getBoundingClientRect();
      const dock=tray.getBoundingClientRect();
      const canvas=host.querySelector('canvas').getBoundingClientRect();
      const guide=host.querySelector('.arcade-guide').getBoundingClientRect();
      const score=host.querySelector('[data-score]').getBoundingClientRect();
      return {controls:controls.length,reachable:controls.every(inFront),unboxed,
        dockBelow:dock.top>=viewport.bottom+4, hits:controls.every(button=>button.getBoundingClientRect().height>=43),
        singleRow:new Set(controls.map(button=>button.getBoundingClientRect().top)).size===1,
        stacked:guide.top>=canvas.bottom,
        aligned:Math.abs(canvas.top-guide.top)<=1 && Math.abs(canvas.bottom-guide.bottom)<=1,
        scoreBelow:score.top>=canvas.bottom && score.bottom<=viewport.bottom+1,
        footerGap:footer.top-pane.bottom,boardHeight:canvas.height};
    });
    assert(layout.controls===7 && layout.reachable && layout.dockBelow && layout.hits && layout.unboxed &&
      layout.footerGap>=-1 && layout.boardHeight>=63 && layout.scoreBelow,
      `${width}×${height}: ${JSON.stringify(layout)}`);
    if(width>height) assert(layout.singleRow,`${width}×${height}: play controls wrap`);
    assert.equal(layout.stacked,width<900);
    if(!layout.stacked) assert(layout.aligned,`${width}×${height}: the game and guide edges do not align`);
    await opening(compact).locator('[data-arcade-action=action]').tap();
    await compact.waitForFunction(()=>/(?:分数|Score) [1-9]/.test(document.querySelector('[data-score]').textContent));
    const scroll=opening(compact).locator('.preview-scroll');
    assert.equal(await scroll.evaluate(node=>node.scrollTop),0);
    if(layout.stacked) {
      const dock=opening(compact).locator('.arcade-controls');
      const before=await dock.boundingBox();
      if(width>height) await opening(compact).locator('.arcade-guide-jump').tap();
      else await scroll.evaluate(node=>{ node.scrollTop=node.scrollHeight; });
      assert(await scroll.evaluate(node=>node.scrollTop>0));
      assert.deepEqual(await dock.boundingBox(),before,'The control dock moved with the guide');
    }
    await compact.keyboard.press('Escape');
    await compact.waitForFunction(()=>window.rhine.stats().mode==='archive');
    await compact.locator('.system-nav').waitFor({state:'visible'});
    await compact.close();
  }
  console.log('Verified six playable games, bridge auction and play, one-click tape entry, compact and split previews, keyboard, touch, bilingual UI and return to the same archive.');
} finally {await browser.close();}
