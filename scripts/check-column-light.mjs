import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { resolve, join } from 'node:path';
import { parseArgs } from 'node:util';

const {values:o} = parseArgs({options:Object.fromEntries(['site','label','out','playwright','edge','only'].map(k=>[k,{type:'string'}]))});
const after = o.label !== 'before';
const site = o.site || 'http://127.0.0.1:4321/GameDevXLib/';
const out = resolve(o.out || 'node_modules/.cache/column-light-qa');
await mkdir(join(out,'browser-tmp'),{recursive:true});
process.env.TEMP=process.env.TMP=process.env.TMPDIR=join(out,'browser-tmp');
const {chromium}=createRequire(import.meta.url)(o.playwright || process.env.PLAYWRIGHT_MODULE || 'playwright-core');
const browser=await chromium.launch({executablePath:o.edge || process.env.EDGE_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  args:['--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']});
const results=[];
try {
  if(o.only==='opening') {
    const ctx=await browser.newContext({viewport:{width:1600,height:900},deviceScaleFactor:1,colorScheme:'dark'});
    try {
      const page=await ctx.newPage();
      await page.goto(new URL('?mode=3d&review=1&freeze=1&time=23.4',site).href);
      await page.waitForFunction(()=>window.rhine?.stats().loaded && window.rhine.stats().startup==='started');
      const rows=[];
      for(const time of [23.4,26.7]) {
        await page.evaluate(t=>postMessage({type:'rhine-review-frame',time:t},location.origin),time);
        const frame=Math.floor((time+5)*25+.00001);
        await page.waitForFunction(f=>Number(document.querySelector('#stage').dataset.bootFrame)===f,frame);
        await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
        rows.push(await page.evaluate(frame=>{const s=window.rhine.stats();return {frame,camera:s.cameraPosition,fov:s.fieldOfView,cell:s.selectedCell,mode:s.mode,calls:s.drawCalls};},frame));
        await page.screenshot({path:join(out,'opening-'+frame+'.png')});
      }
      results.push({name:'opening',rows});
    } finally {await ctx.close();}
  }
  for(const [name,width,height,theme,fast] of [
    ['desktop',1600,900,'dark',false],['mobile',390,844,'dark',true],
    ['light',1200,760,'light',false],['compact',320,640,'dark',true],
  ]) {
    if(o.only && o.only!==name)continue;
    const ctx=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,
      isMobile:width<500,hasTouch:width<500,colorScheme:theme,reducedMotion:width<500?'reduce':'no-preference'});
    try {
      await ctx.addInitScript(({theme,fast})=>{
        // Stationary comparisons need the same camera on GPUs of different speeds.
        const motion=fast ? undefined : {preset:'custom',idleWave:false,pointerParallax:false};
        localStorage.setItem('GameDevXLib:rhine-settings:v1',JSON.stringify({sound:false,music:false,quality:true,
          colorTheme:theme,superPerformance:fast,motion}));
        const proto=WebGL2RenderingContext.prototype, live=new Set(), locations=new WeakSet(), programs=new Set();
        const create=proto.createTexture,remove=proto.deleteTexture,loc=proto.getUniformLocation,send=proto.uniform3f;
        let focus;
        proto.createTexture=function(){const t=create.call(this);if(t)live.add(t);return t;};
        proto.deleteTexture=function(t){live.delete(t);return remove.call(this,t);};
        proto.getUniformLocation=function(p,n){const v=loc.call(this,p,n);if(v && n==='gdxColumnFocus'){locations.add(v);programs.add(p);}return v;};
        proto.uniform3f=function(u,x,y,z){if(locations.has(u))focus=[x,y,z];return send.call(this,u,x,y,z);};
        window.qaShelfGPU=()=>({textures:live.size,programs:programs.size,focus});
        function observe(){
          const s=window.rhine?.stats();
          if(s?.loaded && s.drawCalls>0 && !s.returningFiles) {
            (window.qaDrawn??={})[s.mode+'-'+s.selected]={calls:s.drawCalls,triangles:s.triangles,count:s.archiveCount};
          }
          requestAnimationFrame(observe);
        }
        requestAnimationFrame(observe);
      },{theme,fast});
      const page=await ctx.newPage(),errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('console',m=>{if(m.type()==='error' && /shader|WebGLProgram|VALIDATE_STATUS/.test(m.text()))errors.push(m.text());});
      await page.goto(new URL('?mode=3d&scene=archive',site).href, {waitUntil:'domcontentloaded'});
      async function capture(id,mode,lane,save=true) {
        await page.waitForFunction(({mode,lane})=>{
          const s=window.rhine?.stats();
          if(!s || s.mode!==mode || !s.loaded || s.returningFiles || s.selectedLane!==lane ||
             s.selectionPhase!=='settled' || !window.qaDrawn?.[s.mode+'-'+s.selected])return false;
          if(mode==='archive' && (s.extraction<.399 || s.cameraDetail>0.001))return false;
          if(mode==='detail' && (s.cameraDetail<.999 || document.querySelector('#detail-content').inert))return false;
          const values=[s.fieldOfView,...s.cameraPosition,...s.modelPosition],old=window.qaStable;
          const count=old && old.mode===mode && old.lane===lane && values.every((v,i)=>Math.abs(v-old.values[i])<.0001) ? old.count+1 : 0;
          window.qaStable={mode,lane,count,values};return count>=5;
        },{mode,lane},{polling:'raf',timeout:48000}).catch(async error=>{
          const diagnosis=await page.evaluate(()=>{const s=window.rhine?.stats();return {mode:s?.mode,stage:s?.selectionPhase,drawn:window.qaDrawn,extraction:s?.extraction,detail:s?.cameraDetail,lane:s?.selectedLane,stable:window.qaStable,shader:window.qaShelfGPU()};});
          throw new Error(name+' '+id+': '+JSON.stringify(diagnosis),{cause:error});
        });
        await page.evaluate(()=>document.fonts.ready);
        const row=await page.evaluate(id=>{
          const s=window.rhine.stats();
          return {id,selected:s.selected,mode:s.mode,cell:s.selectedCell,lane:s.selectedLane,paper:s.labelTopLeft,top:s.topLeft,
            camera:s.cameraPosition,fov:s.fieldOfView,
            drawn:window.qaDrawn[s.mode+'-'+s.selected],reused:s.reusedFrames,fast:s.superPerformance,
            reduced:s.motion.reduced,gpu:window.qaShelfGPU()};
        },id);
        assert.equal(row.fast,fast);
        if(after) {
          assert.ok(row.gpu.programs>0);
          if(mode==='archive')assert.ok(row.gpu.focus?.[2]>.995,JSON.stringify(row.gpu));
          else assert.ok(row.gpu.focus?.[2]<.002,JSON.stringify(row.gpu));
        } else assert.equal(row.gpu.programs,0);
        if(save)await page.screenshot({path:join(out,name+'-'+id+'.png')});
        return row;
      }
      await page.locator('.spine-index button').nth(4).waitFor();
      const rows=[],button=page.locator('.spine-index button').nth(4);
      if(fast)await button.tap();else await button.click();
      rows.push(await capture('shelf','archive',4));
      const href=await page.locator('#record-full').getAttribute('href');
      await page.locator('[data-action="next"]').click();
      rows.push(await capture('neighbor','archive',4,false));
      assert.notEqual(await page.locator('#record-full').getAttribute('href'),href);
      await page.locator('.spine-index button').nth(0).click();
      rows.push(await capture('switched','archive',0,name==='desktop'||name==='mobile'));
      await page.locator('.selected-record .read-file').click();
      rows.push(await capture('detail','detail',0,name==='mobile'));
      await page.locator('.back-button').click();
      rows.push(await capture('back','archive',0,false));
      assert.deepEqual(errors,[]);
      console.log(name, rows.map(r=>r.id+' '+r.drawn.calls+'/'+r.gpu.textures).join(', '));
      results.push({name,width,height,theme,rows});
    } finally {await ctx.close();}
  }
} finally {
  await writeFile(join(out,'report.json'),JSON.stringify({browser:browser.version(),results},null,2)+'\n');
  await browser.close();
}
