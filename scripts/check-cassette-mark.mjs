import { locateArchiveShelf } from './locate-archive-shelf.mjs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { parseArgs } from 'node:util';

const {values:o}=parseArgs({options:Object.fromEntries(['site','out','label','playwright','edge'].map(k=>[k,{type:'string'}]))});
const out=resolve(o.out||'.qa/cassette-mark');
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
        const cornerColors = [];
        const locations = new WeakMap();
        const reel = {};
        const gl = WebGL2RenderingContext.prototype;
        const lookup = gl.getUniformLocation;
        const uniform3f = gl.uniform3f, uniform4f = gl.uniform4f;
        gl.getUniformLocation = function (program, name) {
          const result = lookup.call(this, program, name);
          if (result && ['gdxCornerColor','gdxReelSlots','gdxReelShape'].includes(name)) locations.set(result,name);
          return result;
        };
        gl.uniform3f = function (location, r, g, b) {
          if (locations.get(location)==='gdxCornerColor') cornerColors.push([r,g,b]);
          if (locations.get(location)==='gdxReelSlots') reel.slots=[r,g,b];
          return uniform3f.call(this,location,r,g,b);
        };
        gl.uniform4f = function (location, a, b, c, d) {
          if (locations.get(location)==='gdxReelShape') reel.shape=[a,b,c,d];
          return uniform4f.call(this,location,a,b,c,d);
        };
        const canvas = CanvasRenderingContext2D.prototype;
        const drawImage = canvas.drawImage;
        let faceCenterEmpty;
        canvas.drawImage = function (...args) {
          drawImage.apply(this,args);
          if (this.canvas.width === 2048) {
            const pixels = this.getImageData(800,530,480,500).data;
            faceCenterEmpty = !pixels.some((channel,i) => i%4===3 && channel>0);
          }
        };
        window.qaMarks = () => ({corner:cornerColors.at(-1), reel, faceCenterEmpty});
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
          return {id,mode,selected,selectedLane,topLeft,topRight,labelTopLeft,labelBottomLeft,drawCalls,lastDrawn:window.qaDraws?.[mode+'-'+selectedLane],reusedFrames:s.reusedFrames,triangles,renderQuality,motion,marks:window.qaMarks()};
        },id);
      }
      await stable('archive');
      const rows=[];
      for(const lane of [2,4,0,1,3]) {
        const button=(await locateArchiveShelf(page,lane));
        if(width<500)await button.tap();else await button.click();
        await stable('archive');
        const row=await snapshot('lane-'+lane);
        assert.equal(row.selectedLane,lane);
        assert.equal(row.motion.reduced,reduced);
        assert.equal(row.renderQuality.antialias,performance?'off':'smaa');
        const linear = channel => ((channel / 255 + .055) / 1.055) ** 2.4;
        assert.ok(row.marks.corner?.every((channel,i) => Math.abs(channel - linear([221,198,156][i])) < 0.00001),
          'All lanes send the same warm gold to the shader');
        rows.push(row);
        if(lane===4 || (name==='desktop'&&lane===0))
          await page.screenshot({path:join(out,name+'-archive-'+lane+'.png')});
      }
      const records = await page.evaluate(async () => {
        const url = document.querySelector('#viewport').dataset.catalogUrl;
        return (await (await fetch(url)).json()).records;
      });
      const profiles = new Set();
      for (const kind of ['章节研读','课程对读','Jam 作品分析','GDC 精读']) {
        const index = records.findIndex(record => record.kind === kind);
        assert.ok(index >= 0,kind);
        await page.evaluate(index => window.rhine.select(index),index);
        await stable('archive');
        await page.waitForFunction(id => window.rhine.stats().selected === id, records[index].id);
        const marks = await page.evaluate(() => window.qaMarks());
        assert.equal(marks.faceCenterEmpty,true,'The canvas over the reels should be transparent');
        assert.ok(marks.reel.slots?.[0]>0 && marks.reel.shape?.length===4,kind);
        profiles.add(JSON.stringify(marks.reel));
        if (name==='desktop') await page.screenshot({path:join(out,'reels-'+index+'.png')});
      }
      assert.equal(profiles.size,4,'Selected records must use distinct reel profiles');
      const lane=0;
      await (await locateArchiveShelf(page,lane)).click();
      const first=await page.locator('#record-full').getAttribute('href');
      await page.locator('[data-action="next"]').click();
      await stable('archive');
      assert.notEqual(await page.locator('#record-full').getAttribute('href'),first);
      await page.locator('.selected-record .read-file').click();
      await stable('detail');
      const detail=await snapshot('detail');
      assert.equal(detail.selectedLane,lane);
      assert.equal(detail.marks.faceCenterEmpty,true);
      assert.ok(detail.marks.reel.slots?.[0]>0);
      rows.push(detail);
      await page.screenshot({path:join(out,name+'-detail.png')});
      await page.locator('[data-action="model-viewer"]').click();
      await page.locator('[data-viewer="frosted"]').click();
      await page.locator('[data-viewer="explode"]').click();
      assert.deepEqual(await page.evaluate(() => window.qaMarks().reel), detail.marks.reel);
      assert.equal(await page.evaluate(() => window.qaMarks().faceCenterEmpty),true);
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
