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
        const gl = WebGL2RenderingContext.prototype;
        const lookup = gl.getUniformLocation;
        const uniform3f = gl.uniform3f;
        gl.getUniformLocation = function (program, name) {
          const result = lookup.call(this, program, name);
          if (result && name==='gdxCornerColor') locations.set(result,name);
          return result;
        };
        gl.uniform3f = function (location, r, g, b) {
          if (locations.get(location)==='gdxCornerColor') cornerColors.push([r,g,b]);
          return uniform3f.call(this,location,r,g,b);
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
        window.qaMarks = () => ({corner:cornerColors.at(-1), faceCenterEmpty});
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
          return {id,mode,selected,selectedLane,interiorStyle:s.interiorStyle,topLeft,topRight,labelTopLeft,labelBottomLeft,drawCalls,lastDrawn:window.qaDraws?.[mode+'-'+selectedLane],reusedFrames:s.reusedFrames,triangles,renderQuality,motion,marks:window.qaMarks()};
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
      for (const kind of ['章节研读','GDC 精读','游戏算法']) {
        const index = records.findIndex(record => record.kind === kind);
        assert.ok(index >= 0,kind);
        await page.evaluate(index => window.rhine.select(index),index);
        await stable('archive');
        await page.waitForFunction(id => window.rhine.stats().selected === id, records[index].id);
        const sample = await snapshot(kind);
        assert.equal(sample.marks.faceCenterEmpty,true,'The label canvas must leave the insert visible');
        assert.ok(sample.interiorStyle, 'Every record should resolve to an insert');
      }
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
      rows.push(detail);
      await page.screenshot({path:join(out,name+'-detail.png')});
      await page.locator('[data-action="model-viewer"]').click();
      const controls=page.locator('.model-viewer :is(.viewer-surface,.viewer-actions)');
      assert.equal(await controls.count(),2);
      assert(await controls.evaluateAll(groups=>groups.every(group=>{
        const style=getComputedStyle(group);
        return style.backgroundColor==='rgba(0, 0, 0, 0)' &&
          ['borderTopWidth','borderRightWidth','borderBottomWidth','borderLeftWidth'].every(side=>style[side]==='0px');
      })));
      await page.locator('[data-viewer="frosted"]').click();
      await page.locator('[data-viewer="explode"]').click();
      const model = page.locator('[data-stats]').filter({has:page.locator('[data-viewer="explode"]')});
      await page.waitForFunction(()=>JSON.parse(document.querySelector('.model-viewer').dataset.stats).spread>=.99);
      const stats = JSON.parse(await model.getAttribute('data-stats'));
      assert.equal(stats.interiorStyle,detail.interiorStyle);
      const groups = ['read-head','guides','medium'].map(id=>stats.parts.find(part=>part.id===id));
      assert.ok(groups.every(part=>part?.meshes>0));
      assert.equal(new Set(groups.map(part=>part.z)).size,3);
      for (const part of groups) assert(await model.locator('[data-part='+part.id+']').isVisible());
      assert.equal(await page.evaluate(() => window.qaMarks().faceCenterEmpty),true);
      rows.push(await snapshot('viewer'));
      await page.screenshot({path:join(out,name+'-viewer.png')});
      await page.locator('[data-viewer="assemble"]').click();
      await page.waitForFunction(()=>JSON.parse(document.querySelector('.model-viewer').dataset.stats).spread===0);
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
