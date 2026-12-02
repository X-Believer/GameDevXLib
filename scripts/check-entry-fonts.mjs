import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';

const {values} = parseArgs({options:Object.fromEntries(['site','out','label','playwright','edge'].map(k=>[k,{type:'string'}]))});
if (!values.site) throw new Error('Pass --site with a production preview URL.');
const label = values.label || 'after';
const out = resolve(values.out || '.qa/entry-fonts');
await mkdir(join(out,'browser-tmp'),{recursive:true});
process.env.TMP = process.env.TEMP = process.env.TMPDIR = join(out,'browser-tmp');
const {chromium} = createRequire(import.meta.url)(values.playwright || process.env.PLAYWRIGHT_MODULE || 'playwright-core');
const browser = await chromium.launch({
  executablePath:values.edge || process.env.EDGE_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  args:['--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader'],
});
const rows = [];
try {
  for (const [width,height] of [[1600,900],[390,844],[320,640]]) {
    const phone = width < 500;
    const ctx = await browser.newContext({viewport:{width,height},locale:'zh-CN',isMobile:phone,hasTouch:phone,deviceScaleFactor:1,colorScheme:'dark',serviceWorkers:'block'});
    try {
      const page = await ctx.newPage();
      const cdp = await ctx.newCDPSession(page);
      for (const domain of ['DOM','CSS','Network']) await cdp.send(domain+'.enable');
      await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
      const requests=[];
      page.on('request',r=>requests.push(new URL(r.url()).pathname));
      await page.goto(values.site);
      await page.getByRole('button',{name:'静音进入'}).waitFor();
      await page.evaluate(()=>document.fonts.ready);
      await page.waitForLoadState('networkidle');
      const {root} = await cdp.send('DOM.getDocument');
      const fontsByElement={};
      const selectors = {title:'.entry-title h1', mark:'.loading-mark svg text', subtitle:'.entry-title p', sound:'.entry-start', mute:'.entry-silent', status:'.entry-status', shortcut:'.entry-shortcuts a'};
      const layout={};
      for (const [name,selector] of Object.entries(selectors)) {
        const {nodeId} = await cdp.send('DOM.querySelector',{nodeId:root.nodeId,selector});
        fontsByElement[name]=(await cdp.send('CSS.getPlatformFontsForNode',{nodeId})).fonts;
        layout[name] = await page.locator(selector).first().evaluate(e=>{
          const range=document.createRange();
          range.selectNodeContents(e);
          const b=e.getBoundingClientRect();
          const centers=[];
          for (const box of range.getClientRects()) {
            if (!box.height) continue;
            const y=box.y+box.height/2;
            if (!centers.some(v=>Math.abs(v-y)<parseFloat(getComputedStyle(e).fontSize)*.65)) centers.push(y);
          }
          return {x:b.x,y:b.y,width:b.width,height:b.height,lines:centers.length,
            overflow:e.clientWidth>0 && e.scrollWidth>e.clientWidth+1};
        });
      }
      const performanceData=await page.evaluate(()=>{
        const entries=[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')];
        const fonts=entries.filter(r=>r.name.endsWith('.woff2')).map(r=>({path:new URL(r.name).pathname,bytes:r.encodedBodySize}));
        return {bodyBytes:entries.reduce((n,e)=>n+e.encodedBodySize,0),fontBytes:fonts.reduce((n,f)=>n+f.bytes,0),fonts};
      });
      if (label!=='before') {
        assert.deepEqual(performanceData.fonts.map(f=>f.path.split('/').slice(-2).join('/')).sort(),['bold/0.woff2','bold/2.woff2']);
        for (const key of ['subtitle','sound','mute','status','shortcut']) {
          assert.ok(fontsByElement[key].length>0 && fontsByElement[key].every(f=>!f.isCustomFont),'System-only font for '+key);
        }
        assert.ok(fontsByElement.title.every(f=>f.isCustomFont),'Keep the original wordmark font');
      }
      for (const key of ['sound','mute','subtitle','status']) {
        assert.equal(layout[key].overflow,false,key+' overflows');
        assert.equal(layout[key].lines,1,key+' wraps unnecessarily');
      }
      for (const key of ['sound','mute']) {
        const b=layout[key];
        assert.ok(b.width>=44 && b.height>=44 && b.x>=0 && b.x+b.width<=width);
      }
      assert.ok(layout.sound.x+layout.sound.width <= layout.mute.x);
      assert.deepEqual(requests.filter(r=>/\.glb$|\.ogg$|\/catalog\/|\/_astro\/(?:main|scene)\.[^/]+\.(?:js|css)$/.test(r)),[]);
      await page.screenshot({path:join(out,label+'-'+width+'.png')});
      const mark=page.locator('.loading-mark svg');
      for (const [name,locator] of [['brand',page.locator('.entry-title h1')],['mark',mark]]) {
        await locator.screenshot({path:join(out,label+'-'+width+'-'+name+'.png')});
      }
      if (width===320) {
        await page.locator('.entry-start').focus();
        await page.keyboard.press('Tab');
        assert.ok(await page.locator('.entry-silent').evaluate(e=>e===document.activeElement));
        await page.keyboard.press('Tab');
        await page.keyboard.press('Enter');
        await page.waitForURL('**/browse/');
        if (label !== 'before') {
          let hold;
          const held = new Promise(resolve => { hold = resolve; });
          await page.route('**/archive-cassette.glb', route => hold(route));
          await page.goto(values.site);
          await page.getByRole('button',{name:'静音进入'}).tap();
          const model = await held;
          const status = page.getByRole('status').filter({hasText:'继续等待'});
          await status.waitFor({timeout:15000});
          assert.ok(await status.evaluate(e => e.scrollWidth<=e.clientWidth+1 && e.getBoundingClientRect().right<=innerWidth));
          await model.fulfill({status:503,body:'Transient failure'});
          const retry = page.getByRole('button',{name:'静音重试'});
          await retry.waitFor();
          const retryBox=await retry.boundingBox();
          assert.ok(retryBox.width>=44 && retryBox.height>=44 && retryBox.x+retryBox.width<=width);
          await page.screenshot({path:join(out,'model-error-320.png')});
        }
      }
      if (width===390) {
        await page.getByRole('button',{name:'静音进入'}).tap();
        await page.locator('#loading').waitFor({state:'detached',timeout:60000});
        await page.locator('.mobile-entry').tap();
        await page.waitForFunction(()=>window.rhine.stats().mode==='archive' && window.rhine.stats().drawCalls>0);
        assert.ok(requests.some(r=>r.endsWith('archive-cassette.glb')));
        assert.ok(requests.filter(r=>r.endsWith('.woff2')).length>performanceData.fonts.length);
        assert.ok(!requests.some(r=>r.endsWith('.ogg')));
      }
      rows.push({width,height,layout,fontsByElement,...performanceData});
    } finally {await ctx.close();}
  }
} finally {
  await writeFile(join(out,label+'.json'),JSON.stringify({browser:browser.version(),rows},null,2)+'\n');
  await browser.close();
}
