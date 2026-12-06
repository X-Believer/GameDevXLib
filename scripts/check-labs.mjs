import { strict as assert } from 'node:assert';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [dist = 'dist', results = '.lab-check', baseline] = process.argv.slice(2);
const destination = path.resolve(results);
const moduleName = process.env.PLAYWRIGHT_CORE;
const { chromium } = await import(moduleName ? pathToFileURL(path.resolve(moduleName)).href : 'playwright-core');
const base = '/GameDevXLib/';
const mime = { '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.css':'text/css', '.svg':'image/svg+xml', '.woff2':'font/woff2', '.zip':'application/zip', '.webp':'image/webp' };
const checksum = bytes => createHash('sha256').update(bytes).digest('hex');
const servers = [];

async function serve(root) {
  const folder = path.resolve(root);
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      const pathname = decodeURIComponent(url.pathname);
      assert(pathname.startsWith(base));
      let file = path.join(folder, pathname.slice(base.length));
      assert(file === folder || file.startsWith(folder + path.sep));
      if ((await stat(file)).isDirectory()) file = path.join(file, 'index.html');
      const bytes = await readFile(file);
      res.writeHead(200, { 'content-type':mime[path.extname(file)] || 'application/octet-stream', 'content-length':bytes.length });
      res.end(bytes);
    } catch { res.writeHead(404).end(); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  servers.push(server);
  return 'http://127.0.0.1:' + server.address().port + base;
}

await mkdir(destination, { recursive: true });
const site = await serve(dist);
const previous = baseline && await serve(baseline);
const browser = await chromium.launch({ channel: process.env.EDGE_EXE ? undefined : 'msedge', executablePath: process.env.EDGE_EXE, headless: true });
const observed = { browser:browser.version(), homepage:{}, bench:{}, targets:[], downloads:{} };
const desktop = { width:1440, height:900 };
const mobile = { width:320, height:760 };
const contexts = [];
const lab = site + 'labs/';
async function tab(viewport, javaScriptEnabled=true, touch=false) {
  const ctx = await browser.newContext({ viewport, javaScriptEnabled, hasTouch:touch, reducedMotion:'reduce', deviceScaleFactor:1 });
  contexts.push(ctx);
  return await ctx.newPage();
}
async function recordPage(page, href) {
  const responses = [];
  const watch = response => responses.push({ url:response.url().replace(/^https?:\/\/[^/]+/,''), status:response.status(), bytes:Number(response.headers()['content-length'] || 0) });
  page.on('response', watch);
  await page.goto(href, { waitUntil:'networkidle' });
  page.off('response', watch);
  assert(responses.every(r=>r.status === 200), JSON.stringify(responses));
  return { responses, bytes:responses.reduce((n,r)=>n+r.bytes,0), requests:responses.length };
}
async function screen(page, filename, fullPage=false) {
  await page.screenshot({ path:path.join(destination,filename+'.jpg'), type:'jpeg', quality:85, fullPage, animations:'disabled' });
}
async function overflow(page) {
  const widths = await page.evaluate(()=>[document.documentElement.clientWidth,document.documentElement.scrollWidth]);
  assert(widths[0] === widths[1], 'Horizontal overflow ' + widths);
}
async function assertVisible(locator) {
  await locator.waitFor({ state:'visible' });
  assert(await locator.isVisible());
}
const meters = ['.entry-study','.entry-study h2','.study-diagram','.study-modes','.study-readout','.study-link'];
try {
  // Capture fresh, isolated desktop and phone visits to the original gate before entry.
  for (const [tag, url] of [['before',previous],['after',site]]) {
    if (!url) continue;
    for (const [size, viewport] of [['desktop',desktop],['mobile',mobile]]) {
      const page = await tab(viewport);
      const visit = await recordPage(page,url);
      await assertVisible(page.locator('.entry-silent'));
      const boxes = {};
      for (const selector of meters) boxes[selector] = await page.locator(selector).boundingBox();
      const controlsHeight = await page.locator('.query-transport:visible').evaluateAll(nodes =>
        nodes.reduce((sum, el) => sum + el.getBoundingClientRect().height + parseFloat(getComputedStyle(el).marginTop), 0));
      observed.homepage[tag+'-'+size] = { ...visit, boxes, controlsHeight };
      assert(!visit.responses.some(r=>/\.(glb|zip|ogg)(\?|$)|three\.core/.test(r.url)));
      if (tag === 'after' && previous) {
        const original = observed.homepage['before-'+size];
        assert.equal(visit.requests,original.requests,'Homepage acquired another request');
        const added = controlsHeight - original.controlsHeight;
        for (const selector of meters) for (const axis of ['x','y','width','height']) {
          let expected = original.boxes[selector][axis];
          if (axis === 'height' && selector === '.entry-study') expected += added;
          if (axis === 'y' && size === 'desktop') expected -= added / 2;
          if (axis === 'y' && selector === '.study-link') expected += added;
          assert(Math.abs(boxes[selector][axis] - expected) <= 1, size+' changed '+selector+' '+axis);
        }
      }
      if (tag === 'after') {
        const shortcut = page.getByRole('link', { name: '动手实验', exact: true });
        const target = await shortcut.boundingBox();
        assert(target && target.width >= 44 && target.height >= 44);
        await shortcut.focus();
        await Promise.all([page.waitForURL(lab), page.keyboard.press('Enter')]);
        assert.equal(page.url(), lab);
      }
      await page.context().close();
    }
  }
  const page = await tab(desktop);
  await page.goto(site+'browse/');
  await page.getByRole('link',{name:'动手实验',exact:true}).click();
  assert.equal(page.url(),lab);
  await screen(page,'labs-desktop',true);
  const station = page.locator('.station');
  await station.getByText('首尾取样',{exact:true}).click();
  await assertVisible(station.locator('#query-result-ends'));
  await page.keyboard.press('ArrowRight');
  await assertVisible(station.locator('#query-result-mid'));
  await page.keyboard.press('ArrowRight');
  await assertVisible(station.locator('#query-result-sweep'));
  const step = station.locator('[data-step]');
  for (const text of ['从 0 cm','经过 4 cm','球心止于 8 cm']) {
    await step.press('Enter');
    assert((await station.getByRole('status').innerText()).includes(text));
  }
  await assertVisible(station.locator('[data-frame="contact"] .sample-sweep'));
  await station.getByRole('link').click();
  assert(await page.evaluate(()=>!!document.getElementById(decodeURIComponent(location.hash.slice(1)))));
  await page.goto(lab);
  await page.getByRole('link',{name:/固定步长插值/}).click();
  assert.equal(new URL(page.url()).hash,'#timing-caption');
  const range = page.locator('#timestep-elapsed');
  await range.focus();
  await page.keyboard.press('End');
  assert.equal(await page.locator('[data-position]').textContent(),'40');
  assert.equal(await page.locator('[data-current]').textContent(),'50');
  await page.context().close();

  for (const width of [320,390,1440]) {
    const phone = width < 400;
    const clean = await tab({width,height:phone?800:900},false,phone);
    const visits = await recordPage(clean,lab);
    assert(!visits.responses.some(r=>/\.(js|zip|glb|ogg|woff2)(\?|$)/.test(r.url)));
    observed.bench['no-js-'+width] = visits;
    await overflow(clean);
    if (phone) await screen(clean,'labs-'+width,true);
    const areas = await clean.locator('.workbench a, .study-modes label').evaluateAll(nodes=>nodes.map(node=>({name:node.textContent.trim(),height:node.getBoundingClientRect().height,width:node.getBoundingClientRect().width})));
    assert(areas.every(r=>r.height >= 44 && r.width >= 44),JSON.stringify(areas));
    await clean.getByText('中点取样',{exact:true}).click();
    await assertVisible(clean.locator('#query-result-mid'));
    await clean.getByRole('link',{name:'跳到 UE 工程 ↓'}).click();
    assert(new URL(clean.url()).hash === '#engine-title');
    if (width !== 320) { await clean.context().close(); continue; }
    await clean.getByRole('link',{name:/固定步长插值/}).tap();
    await clean.getByText('比较余量到达 10 ms 前后',{exact:true}).tap();
    await assertVisible(clean.locator('.static-steps p').last());
    await clean.goto(lab);
    await clean.getByRole('link',{name:/格子上的治疗圈/}).tap();
    await clean.getByText('格面接触圆',{exact:true}).tap();
    assert.equal(await clean.locator('#contact-result strong').innerText(),'21 格');
    await clean.getByText('格心在圈内',{exact:true}).tap();
    assert.equal(await clean.locator('#centers-result strong').innerText(),'13 格');
    await clean.goto(lab);
    const inputs = await clean.locator('.engine-labs li').evaluateAll(nodes=>nodes.map(n=>({
      name:n.querySelector('h3').textContent, read:n.querySelector('a').href, file:n.querySelector('a[download]').getAttribute('href'),
    })));
    assert.equal(inputs.length,6);
    for (const row of inputs) {
      await clean.goto(row.read);
      const target = clean.locator(':target');
      await assertVisible(target);
      assert(await target.evaluate(node=>node.getBoundingClientRect().height>1));
      observed.targets.push({name:row.name,section:await target.textContent()});
      await clean.goto(lab);
      const link = clean.getByRole('link',{name:row.name+'，下载实验工程 ZIP'});
      const pending = clean.waitForEvent('download');
      await link.tap();
      const download = await pending;
      const content = await readFile(await download.path());
      assert(content.subarray(0,2).equals(Buffer.from('PK')));
      const original = await readFile(path.join(dist,'labs',path.posix.basename(row.file)));
      assert.equal(checksum(content),checksum(original));
      observed.downloads[download.suggestedFilename()] = content.length;
    }
    await clean.context().close();
  }
  const light = await tab(desktop);
  await light.goto(site+'browse/');
  await light.evaluate(()=>localStorage.setItem('gdx-archive-mode','lite'));
  await light.getByRole('link',{name:'动手实验',exact:true}).click();
  await light.getByText('首尾取样',{exact:true}).click();
  assert.equal(await light.evaluate(()=>localStorage.getItem('gdx-archive-mode')),'lite');
  await light.context().close();
  const measurement = await tab(desktop);
  observed.bench['js-desktop'] = await recordPage(measurement,lab);
  await measurement.context().close();
  await writeFile(path.join(destination,'results.json'),JSON.stringify(observed,null,2));
  console.log('Checked home requests and geometry, browser labs, six section anchors and six matching ZIPs, no-JS, saved lite and 320/390/1440px.');
} finally {
  await browser.close();
  await Promise.all(servers.map(server=>new Promise(resolve=>server.close(resolve))));
}
