import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { access, mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { experiments } from '../src/lib/study-scenes.js';

assert.equal(experiments.length,20);
assert.equal(new Set(experiments.map(study=>study.id)).size,20);
assert.equal(experiments[0].id,'sweep');
const pick=(locale)=>(...copy)=>copy[locale];
const render=(id,mode,frame)=>experiments.find(study=>study.id===id).draw(mode,frame,pick(1)).text;
const diagrams=new Set();
for (const study of experiments.slice(1)) {
  await Promise.all(['notes','en-notes'].map(locale=>access(new URL('../content/'+locale+'/'+study.slug+'.md',import.meta.url))));
  assert(study.preview === undefined || study.preview < study.frames);
  for(let frame=0;frame<study.frames;frame++) for(let mode=0;mode<2;mode++) {
    for (const locale of [0,1]) {
      const {art,text}=study.draw(mode,frame,pick(locale));
      assert(art.includes('<') && text.trim(),study.id);
      assert(!/undefined|NaN|Infinity/.test(art+text),study.id);
      assert.equal(/\p{Script=Han}/u.test(text),locale===0,study.id);
      if (locale===1) assert(!/\p{Script=Han}/u.test(art),study.id+' has untranslated labels');
      if (frame===study.frames-1 && mode===1 && locale===0) diagrams.add(art);
    }
  }
}
assert.equal(diagrams.size,19);
assert.match(render('weighted-route',0,4),/6 steps.*cost: 18/);
assert.match(render('weighted-route',1,4),/8 steps.*cost: 8/);
assert.match(render('snapshots',0,2),/0% across/);
assert.match(render('snapshots',1,2),/50% across/);
assert.match(render('rollback',0,4),/cell 1/);
assert.match(render('rollback',1,4),/cell 5/);
assert.match(render('sat',0,2),/bounding boxes overlap/);
assert.match(render('sat',1,2),/axis separates/);
assert.match(render('sat',1,4),/rotated boxes intersect/);
assert.match(render('pruning',0,4),/8\/8 leaves.*root is 4/);
assert.match(render('pruning',1,4),/6\/8 leaves.*root is 4/);
console.log('Verified all twenty studies, bilingual diagrams and linked archives, and representative mechanism outcomes.');

const {values}=parseArgs({options:{site:{type:'string'},playwright:{type:'string'},out:{type:'string'}}});
if(!values.site) process.exit(0);
const out=values.out ? resolve(values.out) : null;
if(out) {
  await mkdir(join(out,'browser-tmp'),{recursive:true});
  process.env.TMP=process.env.TEMP=process.env.TMPDIR=join(out,'browser-tmp');
}
const {chromium}=createRequire(import.meta.url)(values.playwright || 'playwright-core');
const browser=await chromium.launch({channel:'msedge'});
async function changeTheme(page, theme) {
  await page.locator('.page-settings .settings-open').click();
  await page.locator(`#page-settings [data-theme-choice="${theme}"]`).click();
  assert.equal(await page.locator('html').getAttribute('data-site-theme'),theme);
  await page.locator('#page-settings form button').click();
}
async function entryColors(page, light) {
  const scheme=await page.evaluate(()=>{
    const logo=document.querySelector('.loading-mark svg');
    const panel=document.querySelector('.entry-study .study-diagram');
    return {
      logo:getComputedStyle(logo.querySelector('path')).stroke,
      filter:getComputedStyle(logo).filter,
      wallpaper:getComputedStyle(document.querySelector('#loading')).backgroundImage,
      diagram:getComputedStyle(panel).backgroundColor,
      drawing:getComputedStyle(panel.querySelector('svg text')).fill,
    };
  });
  assert.equal(scheme.logo,light?'rgb(8, 10, 8)':'rgb(255, 255, 255)');
  if(light) assert.equal(scheme.filter,'none','The light logo has no shadow, including on hover');
  assert.equal(scheme.diagram,light?'rgb(251, 250, 246)':'rgb(19, 31, 40)');
  assert(scheme.wallpaper.startsWith('repeating-linear-gradient('));
  assert(!scheme.wallpaper.includes('radial-gradient'),'The entry uses a flat background with a grid');
  return scheme;
}
async function readerColors(page, lang) {
  await page.goto(new URL((lang==='en'?'en/':'')+'notes/leetcode-72/',values.site).href);
  assert.equal(await page.locator('html').getAttribute('data-site-theme'),'light');
  const pre=page.locator('.prose pre.astro-code[data-language="cpp"]').first();
  const syntax=()=>pre.evaluate(block=>{
    const keyword=[...block.querySelectorAll('[style*="--shiki-light"]')].find(token=>token.textContent.trim()==='return');
    return {paper:getComputedStyle(block).backgroundColor, keyword:getComputedStyle(keyword).color};
  });
  const articleLogo=page.locator('.brand-mark');
  assert.deepEqual(await articleLogo.evaluate(node=>[getComputedStyle(node).stroke,getComputedStyle(node).filter]),
    ['rgb(8, 10, 8)','none']);
  const light=await syntax();
  assert.equal(light.paper,'rgb(251, 250, 246)');
  const replay=page.locator('[data-trace-code]');
  await replay.scrollIntoViewIfNeeded();
  await replay.locator('[aria-current="step"]').waitFor();
  assert.equal(await replay.evaluate(node=>getComputedStyle(node).backgroundColor),light.paper);
  if(out) await pre.screenshot({path:join(out,`code-light-${lang}.png`)});
  await changeTheme(page,'dark');
  const dark=await syntax();
  assert.equal(dark.paper,'rgb(36, 41, 46)');
  assert.notEqual(dark.keyword,light.keyword,'Syntax tokens change together with the code background');
  assert.equal(await articleLogo.evaluate(node=>getComputedStyle(node).stroke),'rgb(255, 255, 255)');
}
try {
  for(const {width,height,lang,reduced,seed,light} of [
    {width:1600,height:900,lang:'zh',seed:.52},
    {width:320,height:720,lang:'zh',reduced:true,seed:.01},
    {width:390,height:844,lang:'en',seed:.87},
    {width:568,height:320,lang:'zh',seed:.62},
    {width:667,height:375,lang:'zh',seed:.65},
    {width:740,height:390,lang:'en',reduced:true,seed:.99,light:true},
    {width:890,height:400,lang:'zh',seed:.62},
    {width:960,height:440,lang:'zh',seed:.67},
  ]) {
    const page=await browser.newPage({
      viewport:{width,height},hasTouch:width<800,isMobile:width<800,
      reducedMotion:reduced?'reduce':'no-preference',deviceScaleFactor:1,
    });
    const errors=[], requests=[];
    page.on('pageerror',error=>errors.push(error.message));
    page.on('request',request=>requests.push(new URL(request.url()).pathname));
    await page.addInitScript(({seed,light})=>{
      Math.random=()=>seed;
      if(light) localStorage.setItem('GameDevXLib:rhine-settings:v1',JSON.stringify({colorTheme:'light'}));
    },{seed,light});
    try {
      await page.goto(new URL(lang==='en'?'en/':'',values.site).href);
      const lab=page.locator('.entry-study');
      const navigator=lab.locator('.study-navigator');
      const select=navigator.locator('select');
      await navigator.waitFor();
      if(light) assert.equal(await page.locator('html').getAttribute('data-site-theme'),'light');
      assert.equal(await select.locator('option').count(),20);
      const initial=Math.floor(seed*20);
      assert.equal(await lab.getAttribute('data-study'),experiments[initial].id);
      assert(!requests.some(path=>/\.glb$|\.ogg$|\/catalog\//.test(path)), 'Entering remains deferred');
      const firstColors=await entryColors(page,Boolean(light));
      if(width>=560 && height<=500) {
        const layout=await lab.evaluate(node=>{
          const area=node.getBoundingClientRect();
          const diagram=node.querySelector('.study-diagram svg').getBoundingClientRect();
          const transport=node.querySelector('.query-transport').getBoundingClientRect();
          const dock=document.querySelector('.music-dock:not([hidden])')?.getBoundingClientRect().top ?? innerHeight;
          const controls=[...document.querySelectorAll('.home-settings,.home-fullscreen:not([hidden])')]
            .map(control=>control.getBoundingClientRect().right);
          return {top:area.top,bottom:area.bottom,left:area.left,
            mark:document.querySelector('.loading-mark').getBoundingClientRect().top,dock,controls,
            diagramTop:diagram.top,diagramBottom:diagram.bottom,diagramHeight:diagram.height,
            transport:transport.bottom,overflow:getComputedStyle(node).overflowY};
        });
        assert(layout.mark>=0 && layout.top>=0 && layout.bottom<=layout.dock && layout.dock-layout.bottom<=10 &&
          layout.overflow==='auto' && layout.controls.every(right=>right<=layout.left),
          `Use the space above the dock and avoid fixed controls at ${width} × ${height}: ${JSON.stringify(layout)}`);
        assert(layout.diagramTop>=layout.top && layout.diagramBottom<=layout.bottom && layout.diagramHeight>= (width===890?110:54),
          `Keep the complete diagram visible at ${width} × ${height}: ${JSON.stringify(layout)}`);
        if(height>=375) assert(layout.transport<=layout.bottom,
          `Show playback, stepping and scrubbing without scrolling at ${width} × ${height}: ${JSON.stringify(layout)}`);
      }
      if (width===1600) {
        // Walk every option through the live gallery, including the special sweep.
        for(const [index,study] of experiments.entries()) {
          await select.selectOption(String(index));
          assert.equal(await lab.getAttribute('data-study'),study.id);
          assert.equal(await lab.locator('svg[role=img]').count(),1);
          const link=await lab.locator('.study-link').getAttribute('href');
          assert(link.includes('/notes/'+(study.slug || 'gdc-2015-foddy-physics')+'/'));
        }
        await navigator.locator('[data-next]').click();
        assert.equal(await select.inputValue(),'0');
        await navigator.locator('[data-previous]').click();
        assert.equal(await select.inputValue(),'19');
        await select.selectOption('10');
      }
      if (out) {
        await page.screenshot({path:join(out,`entry-${lang}-${width}.png`),animations:'disabled'});
        if (width===390) await lab.screenshot({path:join(out,'study-phone.png'),animations:'disabled'});
      }
      const raw=await page.locator('.entry-start').evaluate(node=>{
        const style=getComputedStyle(node);
        const rect=node.getBoundingClientRect();
        return [style.outlineStyle,style.borderTopWidth,style.borderBottomWidth,rect.width,rect.height];
      });
      assert.deepEqual(raw.slice(0,3),['none','0px','0px'],`Borderless entry at ${width}px`);
      assert(raw[3]>=44 && raw[4]>=44,`Entry touch target at ${width}px`);
      if (lang==='en') {
        assert(!/\p{Script=Han}/u.test(await lab.locator('header').textContent()));
        assert(!/\p{Script=Han}/u.test(await lab.locator('.study-readout').textContent()));
      }
      const timeline = lab.locator('[data-timeline]');
      const play = lab.locator('[data-play]');
      const next = lab.locator('[data-step]');
      const back = lab.locator('[data-back]');
      await timeline.focus();
      await page.keyboard.press('End');
      assert.equal(await timeline.inputValue(),await timeline.getAttribute('max'));
      assert(await back.isEnabled());
      await next.click();
      assert.equal(await timeline.inputValue(),'0');
      await next.click();
      assert.equal(await timeline.inputValue(),'1');
      await back.click();
      assert.equal(await timeline.inputValue(),'0');
      await play.click();
      assert.equal(await play.getAttribute('data-playing'),'');
      await page.waitForFunction(()=>Number(document.querySelector('.entry-study [data-timeline]').value)>0);
      // A switch during playback releases the old scene's timers and starts a new view.
      const transitioned=await navigator.locator('[data-next]').evaluate(button=>{
        button.click();
        return button.closest('.entry-study').querySelector('.study-diagram').getAnimations().length>0;
      });
      assert.equal(transitioned,!reduced,`Scene motion preference at ${width}px`);
      assert.equal(await play.getAttribute('data-playing'),null);
      if(reduced) assert.equal(await lab.evaluate(node=>node.getAnimations({subtree:true}).length),0);
      const fits=await lab.evaluate(node=>{
        const bounds=node.getBoundingClientRect();
        const buttons=node.querySelectorAll('.study-navigator button,.query-transport button,.query-transport input');
        return bounds.left>=0 && bounds.right<=innerWidth+1 && [...buttons].every(control=>{
          const area=control.getBoundingClientRect();
          return area.left>=0 && area.right<=innerWidth+1 && area.height>=44;
        });
      });
      assert(fits,`Controls fit within ${width} × ${height}`);
      if(width===1600 || width===390) {
        // Change the theme in place before following it to a reader page.
        const before=await entryColors(page,false);
        const study=await lab.getAttribute('data-study');
        await changeTheme(page,'light');
        await page.locator('.loading-mark').hover();
        const changed=await entryColors(page,true);
        assert.notEqual(before.drawing,changed.drawing,'SVG paint changes along with its drafting surface');
        assert.equal(await lab.getAttribute('data-study'),study);
        if(width===1600) {
          await select.selectOption('0');
          assert.equal(await lab.locator('.wall-note text').evaluate(node=>getComputedStyle(node).fill),'rgb(43, 69, 76)');
          if(out) await page.screenshot({path:join(out,'entry-light-sweep.png'),animations:'disabled'});
        }
        await readerColors(page,lang);
      } else if(light) assert.equal(firstColors.drawing,'rgb(128, 80, 21)','Light frustum diagram uses its own visible palette');
      assert.deepEqual(errors,[]);
    } finally { await page.close(); }
  }
} finally { await browser.close(); }
console.log('Verified study controls and phone layouts, live theme switching, logo colors, SVG paints, and reader syntax colors.');
