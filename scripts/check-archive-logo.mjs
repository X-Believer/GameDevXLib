import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import { resolve,join } from 'node:path';
import { parseArgs } from 'node:util';

const {values}=parseArgs({options:Object.fromEntries(['site','out','playwright','edge'].map(key=>[key,{type:'string'}]))});
const work=resolve(values.out||'.qa/archive-logo');
await mkdir(work,{recursive:true});
process.env.TEMP=process.env.TMP=process.env.TMPDIR=work;
const {chromium}=createRequire(import.meta.url)(values.playwright||'playwright-core');
const browser=await chromium.launch({executablePath:values.edge||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  args:['--enable-webgl','--enable-unsafe-swiftshader']});

async function replay(page, button, {touch, reduced}) {
  await button.waitFor();
  const bounds=await button.boundingBox();
  const {width,height}=page.viewportSize();
  assert(bounds.width>=85 && bounds.height>=44 && bounds.x>=0 && bounds.y>=0 &&
    bounds.x+bounds.width<=width+1 && bounds.y+bounds.height<=height+1);
  const started=await button.locator('[data-logo-contour]').getAttribute('stroke-dasharray');
  const url=page.url();
  await button.evaluate(el=>{
    window.logoFrames=[];
    new MutationObserver(()=>window.logoFrames.push(el.querySelector('[data-logo-contour]').getAttribute('stroke-dasharray')))
      .observe(el.querySelector('svg'),{attributes:true,subtree:true,attributeFilter:['stroke-dasharray']});
  });
  if(touch) await button.tap();
  else {await button.focus();await page.keyboard.press('Enter');}
  await page.waitForFunction(()=>window.logoFrames.length>0);
  if(!reduced)await page.waitForFunction(initial=>window.logoFrames.some(frame=>frame!==initial),started);
  await page.waitForFunction(initial=>window.logoFrames.at(-1)===initial,started);
  if(reduced)assert(await page.evaluate(initial=>window.logoFrames.every(frame=>frame===initial),started));
  assert.equal(page.url(),url);
}

async function checkQuickViewFade(page, reduced) {
  for (const opening of [true, false]) {
    const result = await page.evaluate(open => {
      const logo = document.querySelector('.archive-shelf-logo');
      const slot = logo.parentElement;
      const preview = document.querySelector('#detail-ui');
      document.querySelector(open ? '.read-file' : '.back-button').click();
      const states = [slot, preview].map(element => {
        const animation = element.getAnimations()[0];
        if (!animation) return null;
        const {duration} = animation.effect.getTiming();
        animation.pause();
        animation.currentTime = 0;
        const from = Number(getComputedStyle(element).opacity);
        animation.currentTime = duration / 2;
        const midpoint = Number(getComputedStyle(element).opacity);
        animation.currentTime = duration;
        const to = Number(getComputedStyle(element).opacity);
        animation.currentTime = duration / 2;
        animation.play();
        return {duration, from, midpoint, to};
      });
      return {states, logoInert:logo.inert, previewInert:preview.inert};
    }, opening);
    assert.equal(result.logoInert, opening);
    assert.equal(result.previewInert, !opening);
    if (reduced) {
      assert.deepEqual(result.states, [null, null]);
    } else {
      assert.equal(result.states[0].duration, result.states[1].duration);
      for (const [index, state] of result.states.entries()) {
        const fadingIn = opening === (index === 1);
        assert(state.duration > 0 && state.duration <= 200);
        assert.equal(state.from, fadingIn ? 0 : 1);
        assert(state.midpoint > 0 && state.midpoint < 1);
        assert.equal(state.to, fadingIn ? 1 : 0);
      }
    }
    await page.waitForFunction(open =>
      document.querySelector('#archive-logo-slot').hidden === open &&
      document.querySelector('#detail-ui').hidden === !open &&
      !document.querySelector('#archive-logo-slot').getAnimations().length &&
      !document.querySelector('#detail-ui').getAnimations().length, opening);
  }
}

try {
  for(const {width,height,touch,reduced} of [
    {width:1600,height:900,touch:false,reduced:false},
    {width:1024,height:768,touch:false,reduced:false},
    {width:390,height:844,touch:true,reduced:false},
    {width:320,height:568,touch:true,reduced:true},
  ]) {
    const context=await browser.newContext({viewport:{width,height},hasTouch:touch,isMobile:touch,reducedMotion:reduced?'reduce':'no-preference'});
    try {
      await context.addInitScript(()=>localStorage.setItem('GameDevXLib:rhine-settings:v1',
        JSON.stringify({sound:false,music:false,quality:false,colorTheme:'dark'})));
      const page=await context.newPage(), errors=[];
      page.on('pageerror',error=>errors.push(error.message));
      await page.goto(new URL('?mode=3d',values.site).href);
      const entry=page.locator('.loading-mark[data-logo-replay]');
      await replay(page,entry,{touch,reduced});
      await page.screenshot({path:join(work,'entry-'+width+'.png')});
      await page.locator('.entry-silent').click();
      await page.waitForFunction(()=>window.rhine?.stats().startup==='started',{},{timeout:90000});
      await page.locator('#loading').waitFor({state:'detached'});
      if(!reduced) {
        await page.evaluate(()=>{
          window.bootCuts=[];
          const stage=document.querySelector('#stage');
          new MutationObserver(()=>window.bootCuts.push([stage.dataset.boot,Number(stage.dataset.bootFrame)]))
            .observe(stage,{attributes:true,attributeFilter:['data-boot','data-boot-frame']});
          window.rhine.seek(17.18);
        });
        await page.waitForFunction(()=>window.bootCuts.some(([phase])=>phase==='array'));
        const cuts=await page.evaluate(()=>window.bootCuts);
        assert(cuts.some(([phase,frame])=>phase==='scan'&&frame<569));
        assert(cuts.every(([phase,frame])=>phase!=='welcome'&&(frame<569||frame>=673)));
        assert.equal(await page.locator('.catalog-welcome').count(),0);
        const skip=page.locator(touch || width<1100 ? '.mobile-entry' : '#skip');
        if(touch) await skip.tap();
        else await skip.click();
      }
      const shelf=page.locator('.archive-shelf-logo');
      await replay(page,shelf,{touch,reduced});
      const box=await shelf.boundingBox();
      const brand=await page.locator('#stage .brand').boundingBox();
      assert(box.x<width*.16,'The shelf logo belongs in the left column');
      assert(box.y>=brand.y+brand.height-2,'The shelf logo overlaps the title');
      const guide=page.locator('.gdx-trail');
      const counter=await page.locator('.archive-counter').boundingBox();
      if (width>700 && height>540) {
        await guide.waitFor();
        const guideBox=await guide.boundingBox();
        assert(box.y>=guideBox.y+guideBox.height+8,'The shelf logo should sit below the reading trails');
      }
      assert(box.y+box.height<=counter.y,'The shelf logo overlaps the archive counter');
      await page.screenshot({path:join(work,'shelf-'+width+'.png')});
      await checkQuickViewFade(page, reduced);
      const restart=page.locator('.system-footer [data-action=replay]');
      if(touch) await restart.tap();
      else await restart.click();
      if(reduced) {
        assert(await shelf.isVisible(),'The reduced-motion reset should remain in the archive');
        assert.equal(await page.evaluate(()=>window.rhine.stats().mode),'archive');
      } else {
        await page.waitForFunction(()=>window.rhine.stats().mode==='boot');
        await shelf.waitFor({state:'hidden'});
        assert(await page.locator('.home-fullscreen').evaluate(el=>el.parentElement===document.body));
        const skip=page.locator(touch || width<1100 ? '.mobile-entry' : '#skip');
        if(touch) await skip.tap();
        else await skip.click();
        await shelf.waitFor();
        assert(await page.locator('.home-fullscreen').evaluate(el=>el.parentElement.matches('.system-footer-actions')));
      }
      await page.goto(new URL(reduced?'en/browse/':'browse/',values.site).href);
      const directory=page.locator('.directory-logo');
      await replay(page,directory,{touch,reduced});
      assert((await directory.boundingBox()).width<=140,'The directory mark must leave room for the search entry');
      await page.goto(new URL(reduced?'en/library/':'library/',values.site).href);
      const library=page.locator('.library-logo');
      await replay(page,library,{touch,reduced});
      assert((await library.boundingBox()).width<=168,'The library mark must remain beside the heading');
      assert.deepEqual(errors,[]);
    } finally {await context.close();}
  }
  console.log('Verified the shorter live opening logo replay, quick-view crossfade, boot restart and reduced motion at 1600, 1024, 390 and 320 px.');
} finally {await browser.close();}
