import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { parseArgs } from 'node:util';

const {values:o}=parseArgs({options:Object.fromEntries(['site','out','label','playwright','edge'].map(k=>[k,{type:'string'}]))});
const out=resolve(o.out||'.qa/cassette-mark'), before=o.label==='before';
await mkdir(join(out,'browser-tmp'),{recursive:true});
process.env.TEMP=process.env.TMP=process.env.TMPDIR=join(out,'browser-tmp');
const {chromium}=createRequire(import.meta.url)(o.playwright||process.env.PLAYWRIGHT_MODULE||'playwright-core');
const browser=await chromium.launch({executablePath:o.edge||process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  args:['--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']});
const result=[];
try {
  for (const [name,width,height,reduced,performance] of [
    ['desktop',1600,900,false,false],['phone',390,844,true,true],['small',320,640,true,true],
  ]) {
    const ctx=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,isMobile:width<500,hasTouch:width<500,reducedMotion:reduced?'reduce':'no-preference',colorScheme:'dark'});
    try {
      await ctx.addInitScript(({performance})=>{
        localStorage.setItem('GameDevXLib:rhine-settings:v1',JSON.stringify({sound:false,music:false,quality:true,colorTheme:'dark',rendering:performance
          ? {scale:80,pixelRatio:1,antialias:'off',shadows:1024,aoSamples:0,aoResolution:.5,depthOfField:0,transmission:.5,anisotropy:4}
          : {scale:125,pixelRatio:2,antialias:'smaa',shadows:4096,aoSamples:32,aoResolution:1,depthOfField:100,transmission:1,anisotropy:16}}));
        const rows=new Map(), names=new WeakMap(), proto=WebGL2RenderingContext.prototype;
        function gpu(gl) {
          let r=rows.get(gl);
          if (!r) {r={textures:new Set(),bars:new Map(),color:new Map()};rows.set(gl,r);}
          return r;
        }
        const texture=proto.createTexture,del=proto.deleteTexture,location=proto.getUniformLocation,scalar=proto.uniform1f,color=proto.uniform3f;
        proto.createTexture=function(){const t=texture.call(this);if(t)gpu(this).textures.add(t);return t;};
        proto.deleteTexture=function(t){gpu(this).textures.delete(t);return del.call(this,t);};
        proto.getUniformLocation=function(p,n){const u=location.call(this,p,n);if(u && ['gdxShelfBars','gdxShelfInk'].includes(n))names.set(u,{p,n});return u;};
        proto.uniform1f=function(u,v){const key=names.get(u);if(key?.n==='gdxShelfBars')gpu(this).bars.set(key.p,v);return scalar.call(this,u,v);};
        proto.uniform3f=function(u,x,y,z){const key=names.get(u);if(key?.n==='gdxShelfInk')gpu(this).color.set(key.p,[x,y,z]);return color.call(this,u,x,y,z);};
        window.qaGPU=()=>[...rows.values()].map(r=>({textures:r.textures.size,bars:[...r.bars.values()],color:[...r.color.values()]}));
      },{performance});
      const page=await ctx.newPage(), errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('console',m=>{if(m.type()==='error' && /shader|WebGLProgram|VALIDATE_STATUS/.test(m.text())) errors.push(m.text());});
      await page.goto(new URL('?mode=3d&scene=archive',o.site).href);
      async function stable(mode) {
        await page.waitForFunction(m=>{
          const s=window.rhine?.stats();
          if (!s || s.mode!==m) return false;
          if (s.drawCalls>0 && !s.returningFiles) (window.qaDraws??={})[m+'-'+s.selectedLane]=s.drawCalls;
          return (s.drawCalls>0 || s.reusedFrames>0) && !s.returningFiles && !document.querySelector('#loading') &&
            (m==='archive'?s.selectionPhase==='settled'&&s.extraction>.39:s.cameraDetail>.99 && !document.querySelector('#detail-content').inert && !document.querySelector('.document-redaction-window'));
        },mode,{timeout:45000}).catch(async error=>{
          const state=await page.evaluate(()=>window.rhine?.stats());
          throw new Error(name+' could not settle '+mode+': '+JSON.stringify({actual:state?.mode, phase:state?.selectionPhase, extraction:state?.extraction, motion:state?.motion, returning:state?.returningFiles, camera:state?.cameraDetail, drawCalls:state?.drawCalls}),{cause:error});
        });
      }
      async function snapshot(id) {
        await page.evaluate(()=>document.fonts.ready);
        return page.evaluate(id=>{
          const s=window.rhine.stats();const {topLeft,topRight,labelTopLeft,labelBottomLeft,drawCalls,triangles,selectedLane,selected,mode,motion}=s;
          const renderQuality=JSON.parse(document.querySelector('#three-scene').dataset.renderQuality);
          return {id,mode,selected,selectedLane,topLeft,topRight,labelTopLeft,labelBottomLeft,drawCalls,lastDrawn:window.qaDraws?.[mode+'-'+selectedLane],reusedFrames:s.reusedFrames,triangles,renderQuality,motion,gpu:window.qaGPU()};
        },id);
      }
      await stable('archive');
      const rows=[];
      for(const lane of [2,4,0,1,3]) {
        const button=page.locator('.spine-index button').nth(lane);
        if(width<500)await button.tap();else await button.click();
        await stable('archive');
        const row=await snapshot('lane-'+lane);
        assert.equal(row.selectedLane,lane);
        assert.equal(row.motion.reduced,reduced);
        assert.equal(row.renderQuality.antialias,performance?'off':'smaa');
        if(!before) {
          assert.ok(row.gpu.some(g=>g.bars.includes(lane+1)),'GPU received the correct number of marks for lane '+lane);
          const color=await button.evaluate(b=>getComputedStyle(b).getPropertyValue('--spine-accent').trim());
          const linear=color.slice(1).match(/../g).map(hex=>{
            const c=parseInt(hex,16)/255;
            return c<=.04045?c/12.92:((c+.055)/1.055)**2.4;
          });
          assert.ok(row.gpu.some(g=>g.color.some(rgb=>rgb.every((c,i)=>Math.abs(c-linear[i])<.00001))),
            'The submitted GPU color matches the navigation accent for lane '+lane);
        }
        rows.push(row);
        if(lane===4 || (name==='desktop'&&lane===0))
          await page.screenshot({path:join(out,name+'-archive-'+lane+'.png')});
      }
      const lane=0;
      await page.locator('.spine-index button').nth(lane).click();
      const first=await page.locator('#record-full').getAttribute('href');
      await page.locator('[data-action="next"]').click();
      await stable('archive');
      assert.notEqual(await page.locator('#record-full').getAttribute('href'),first);
      await page.locator('.selected-record .read-file').click();
      await stable('detail');
      const detail=await snapshot('detail');
      assert.equal(detail.selectedLane,lane);
      if(!before) assert.ok(detail.gpu.some(g=>g.bars.includes(1)));
      rows.push(detail);
      await page.screenshot({path:join(out,name+'-detail.png')});
      await page.locator('[data-action="model-viewer"]').click();
      await page.locator('[data-viewer="frosted"]').click();
      await page.locator('[data-viewer="explode"]').click();
      if(!before) await page.waitForFunction(()=>window.qaGPU().some((g,i)=>i>0&&g.bars.includes(1)));
      rows.push(await snapshot('viewer'));
      await page.screenshot({path:join(out,name+'-viewer.png')});
      await page.locator('[data-viewer="close"]').click();
      await page.locator('.back-button').click();
      await stable('archive');
      assert.deepEqual(errors,[]);
      result.push({name,width,height,reduced,performance,rows});
    } finally {await ctx.close();}
  }
} finally {
  await writeFile(join(out,'report.json'),JSON.stringify({browser:browser.version(),result},null,2)+'\n');
  await browser.close();
}
