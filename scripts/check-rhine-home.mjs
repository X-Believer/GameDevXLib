import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { createRequire } from 'node:module';
import { parseArgs } from 'node:util';
import { checkEntryAudio } from './check-entry-audio.mjs';
import { checkDeferredEntry, measureEntry } from './check-deferred-entry.mjs';

const options = Object.fromEntries(['mode','site','reference','artifacts','screenshots','playwright','edge'].map(k => [k, { type: 'string' }]));
const { values } = parseArgs({ options });
const mode = values.mode || 'all';
assert.ok(['all','entry','reference','compare','smoke','trails','audio','audio-baseline','entry-routing','deferred-entry','entry-metrics','entry-study'].includes(mode), 'Invalid --mode');
const site = values.site || 'http://127.0.0.1:4381/GameDevXLib/';
const reference = values.reference || 'http://127.0.0.1:4382/';
const work = resolve(values.artifacts || '.qa/rhine-home');
const gallery = resolve(values.screenshots || 'docs/screenshots/home-v2');
await mkdir(work, { recursive: true });
await mkdir(gallery, { recursive: true });
// Playwright creates its browser profiles and transport files under the system temp directory.
// Place them with the local measurements; only comparison images are intended for publication.
const scratch = join(work, 'browser-tmp');
await mkdir(scratch, { recursive: true });
process.env.TEMP = process.env.TMP = process.env.TMPDIR = scratch;
const require = createRequire(import.meta.url);
const { chromium } = require(values.playwright || process.env.PLAYWRIGHT_MODULE || 'playwright-core');
const edge = values.edge || process.env.EDGE_PATH;
const installedEdge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const browser = await chromium.launch({
  executablePath: edge || (existsSync(installedEdge) ? installedEdge : undefined),
  args: ['--enable-webgl', '--enable-unsafe-swiftshader', '--disable-background-timer-throttling'],
});

const viewport = { width: 1600, height: 900 };
const frames = [
  { name: 'logo', time: 7, targets: ['.boot-logo', '.brand', '.auth-status'] },
  { name: 'scan', time: 15.3, targets: ['.scan', '.scan-core', '.auth-status'] },
  // The catalog cover has its own typography and geometry. Compare only its
  // common film viewport, phase and frame with the historical reference.
  { name: 'welcome', time: 19.6, targets: ['.boot'] },
  { name: 'archive', targets: ['.brand', '.archive-callout', '.system-nav', '.archive-navigation', '.column-navigation', '.archive-counter'] },
];
const report = { browser: browser.version(), viewport, deviceScaleFactor: 1, captures: {}, comparisons: [], checks: [] };
function url(base, params) {
  const u = new URL(base);
  u.search = new URLSearchParams(params).toString();
  return u.href;
}

async function context(opts = {}) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1, colorScheme: 'dark', reducedMotion: 'no-preference', serviceWorkers: 'block', ...opts });
  await ctx.addInitScript(() => {
    // Both apps share the upstream preferences schema but can use independent storage keys.
    const prefs = JSON.stringify({ sound: false, music: false, quality: true, colorTheme: 'dark' });
    for (const key of ['rhine-settings', 'GameDevXLib:rhine-settings:v1']) {
      if (!localStorage.getItem(key)) localStorage.setItem(key, prefs);
    }
  });
  return ctx;
}

async function ready(page) {
  await page.waitForFunction(() => window.rhine?.stats().startup === 'started', undefined, { timeout: 150000 });
  await page.locator('#loading').waitFor({ state: 'detached', timeout: 15000 });
  await page.evaluate(() => document.fonts.ready.then(() => true));
}

async function checkEntryStudy() {
  for (const [width, height, javaScriptEnabled] of [[1600, 900, true], [320, 640, false]]) {
    const ctx = await browser.newContext({ viewport: { width, height }, javaScriptEnabled, serviceWorkers: 'block' });
    try {
      const page = await ctx.newPage();
      const requests = [];
      page.on('request', request => requests.push(new URL(request.url()).pathname));
      await page.goto(site, { waitUntil: 'networkidle' });
      const study = page.getByRole('region', { name: '球穿过了墙吗？' });
      for (const value of ['ends', 'mid', 'sweep']) {
        const input = study.locator('input[value="' + value + '"]');
        await input.locator('..').click();
        assert.ok(await input.isChecked());
        assert.ok(await study.locator('#query-result-' + value).isVisible());
        assert.equal(await study.locator('.study-readout span:visible').count(), 1);
      }
      assert.ok(!requests.some(path => path.endsWith('.glb') || path.endsWith('.ogg') || path.includes('/catalog/')));
      const notes = study.getByRole('link');
      await notes.click();
      await page.waitForURL('**/gdc-2015-foddy-physics/**');
      const anchor = decodeURIComponent(new URL(page.url()).hash.slice(1));
      assert.ok(anchor && await page.locator('h2[id="' + anchor + '"]').count() === 1);
    } finally { await ctx.close(); }
  }
  report.checks.push('The opening physics study supports three observations, even without JavaScript, and links to the measured UE case without starting the terminal.');
}

async function captureEntry() {
  // A first-time visitor sees this gate before either the timeline or the array.
  const ctx = await browser.newContext({ viewport, deviceScaleFactor:1, colorScheme:'dark', serviceWorkers:'block' });
  try {
    const page = await ctx.newPage();
    page.on('pageerror', e => console.error('entry',e.message));
    page.on('console', msg => { if (msg.type() === 'error') console.warn('entry',msg.text(),msg.location().url); });
    page.on('response', res => { if (res.status() >= 400) console.warn('HTTP',res.status(),res.url()); });
    await page.goto(site, { waitUntil:'domcontentloaded' });
    await page.waitForFunction(() => document.querySelector('.entry-start:enabled,.error-state,#gdx-recovery:not([hidden])'), undefined, { timeout:150000 });
    if (!(await page.locator('.entry-start').count()) || !(await page.locator('.entry-start').isEnabled())) {
      const cause = await page.evaluate(async () => {
        const module = performance.getEntriesByType('resource').find(r => /\/main\.[\w-]+\.js$/.test(r.name));
        if (module) { try { await import(module.name); } catch (e) { return e.stack; } }
        return document.querySelector('#loading,#gdx-connect')?.textContent;
      });
      throw new Error('First-visit gate encountered a loading error: '+cause);
    }
    await page.evaluate(() => document.fonts.ready.then(() => true));
    await page.screenshot({ path:join(gallery,'home-entry.jpg'), type:'jpeg', quality:88 });
    const shortcuts = await page.locator('.entry-shortcuts a').evaluateAll(links => links.map(link => link.pathname));
    for (const path of ['browse/','trails/']) assert.ok(shortcuts.includes(new URL(path,site).pathname), 'Entry shortcut: '+path);
    report.checks.push('First-visit entry gate and direct reading routes.');
  } finally { await ctx.close(); }
}

async function capture(name, base) {
  const ctx = await context();
  try {
    const page = await ctx.newPage();
    page.on('pageerror', error => console.error(name, error.message));
    await page.goto(url(base, { review: 1, freeze: 1, time: 7 }), { waitUntil: 'domcontentloaded' });
    await ready(page);
    const shots = [];
    for (const frame of frames) {
      if (frame.time !== undefined) {
        await page.evaluate(t => postMessage({ type: 'rhine-review-frame', time: t }, location.origin), frame.time);
        await page.waitForFunction(t => Number(document.querySelector('#stage').dataset.bootFrame) === Math.floor((t+5)*25+0.00001), frame.time);
      } else {
        await page.evaluate(() => window.rhine.archive());
        // Damping advances in rendered frames, not wall-clock milliseconds. A
        // faster GPU otherwise gets a different camera for exactly the same capture.
        await page.waitForFunction(() => {
          const s = window.rhine.stats();
          if (s.mode !== 'archive' || s.drawCalls <= 0) return false;
          const values = [s.fieldOfView, ...s.cameraPosition];
          const previous = window.cameraSample;
          const stable = previous && values.every((v,i) => Math.abs(v-previous.values[i]) < 0.0005);
          const count = stable ? previous.count+1 : 0;
          window.cameraSample = { values, count };
          return count >= 6 && s.selectionPhase === 'settled';
        }, undefined, { timeout:90000, polling:'raf' });
      }
      const measurements = await page.evaluate(targets => {
        const stage = document.querySelector('#stage');
        const stats = window.rhine.stats();
        const boxes = Object.fromEntries(targets.map(sel => {
          const e = document.querySelector(sel), b = e.getBoundingClientRect();
          return [sel, Object.fromEntries(['x','y','width','height'].map(k => [k, +b[k].toFixed(2)]))];
        }));
        return { mode: stats.mode, selected: stats.selected, phase: stage.dataset.boot,
          frame: stage.dataset.bootFrame, sourceTime: stats.bootTime, dark: document.documentElement.dataset.darkSurface,
          shelfIndex: Boolean(document.querySelector('.spine-index')),
          lane: document.querySelector('#column-index')?.textContent.trim() ??
            String(Number(document.querySelector('.spine-index [aria-pressed="true"]').dataset.lane) + 1).padStart(2, '0'),
          counterText: document.querySelector('.count-total').textContent.trim(),
          counterTextWidth: document.querySelector('.count-total').getBoundingClientRect().width,
          camera:stats.cameraPosition, fieldOfView:stats.fieldOfView,
          model:stats.modelPosition, cell:stats.selectedCell, boxes, drawCalls: stats.drawCalls, triangles: stats.triangles };
      }, frame.targets);
      assert.equal(measurements.dark, 'true', name + ' requires dark mode');
      if (frame.time !== undefined) assert.ok(Math.abs(measurements.sourceTime - (frame.time + 5)) < 1e-5);
      else assert.ok(measurements.drawCalls > 0);
      const file = join(work, name + '-' + frame.name + '.jpg');
      const shot = await page.screenshot({ path: file, type: 'jpeg', quality: 86, timeout: 90000 });
      if (name === 'site' && frame.name === 'archive') await writeFile(join(gallery, 'home-archive.jpg'),shot);
      shots.push({ name: frame.name, ...measurements });
      console.log(name, frame.name, measurements.phase, measurements.frame, measurements.drawCalls);
    }
    return shots;
  } finally { await ctx.close(); }
}

async function pairs() {
  const page = await browser.newPage({ viewport: { width: 1600, height: 490 }, deviceScaleFactor: 1 });
  try {
    for (const frame of frames) {
      const ref = report.captures.reference.find(s => s.name === frame.name);
      const app = report.captures.site.find(s => s.name === frame.name);
      assert.equal(app.phase, ref.phase, frame.name + ' phase');
      if (frame.time !== undefined) assert.equal(app.frame, ref.frame, frame.name + ' frame');
      else {
        assert.equal(app.lane, ref.lane, 'Initial archive camera lane');
        assert.deepEqual(app.cell, ref.cell, 'Initial archive cell');
        assert.ok(Math.abs(app.fieldOfView-ref.fieldOfView) <= 0.01, 'Settled archive field of view');
        assert.ok(app.camera.every((v,i) => Math.abs(v-ref.camera[i]) <= 0.03), 'Settled archive camera position');
      }
      const deltas = Object.fromEntries(frame.targets.map(selector => [selector,
        Object.fromEntries(Object.keys(app.boxes[selector]).map(axis => [axis, +(app.boxes[selector][axis]-ref.boxes[selector][axis]).toFixed(2)]))]));
      report.comparisons.push({ name: frame.name, deltas });
      for (const [sel, dimensions] of Object.entries(deltas)) {
        // The project intentionally replaces the selected-record label with a reading panel.
        if (frame.name === 'archive' && sel === '.archive-callout') continue;
        if (frame.name === 'archive' && sel === '.column-navigation' && app.shelfIndex && !ref.shelfIndex) {
          assert.ok(Math.abs(dimensions.x) <= 1, 'Five category spines share the original left anchor');
          assert.ok(app.boxes[sel].width >= ref.boxes[sel].width, 'Five direct choices fit by widening the index');
          continue;
        }
        for (const [axis, delta] of Object.entries(dimensions)) {
          // Library counts can differ (e.g. 11 versus 08). Only remove the
          // measured glyph-width difference; still assert the rest of the box.
          if (frame.name === 'archive' && sel === '.archive-counter' && axis === 'width' && app.counterText !== ref.counterText) {
            assert.ok(Math.abs(delta - (app.counterTextWidth - ref.counterTextWidth)) <= 1, 'Archive counter spacing');
            continue;
          }
          // Swapping an operator name changes the measured text box; the anchor stays fixed.
          const tolerance = sel === '.auth-status' && ['width','height'].includes(axis) ? 4 : 1;
          assert.ok(Math.abs(delta) <= tolerance, frame.name+' '+sel+' '+axis+' drifted '+delta+'px');
        }
      }
      const images = await Promise.all(['reference','site'].map(s => readFile(join(work,s+'-'+frame.name+'.jpg'))));
      const stamp = frame.time === undefined ? 'ARCHIVE' : 't = ' + frame.time.toFixed(2) + 's';
      await page.setContent('<style>*{box-sizing:border-box}body{margin:0;background:#11171c;color:#eee;font:16px system-ui;display:grid;grid-template-columns:1fr 1fr}header{height:40px;padding:9px 14px}img{width:800px;height:450px;display:block}</style>' +
        images.map((img,i) => '<section><header>'+['RhineLabUI','GameDevXLib'][i]+' · '+stamp+'</header><img src="data:image/jpeg;base64,'+img.toString('base64')+'"></section>').join(''));
      await page.locator('img').evaluateAll(imgs => Promise.all(imgs.map(i => i.decode())));
      await page.screenshot({ path: join(gallery, 'compare-'+frame.name+'.jpg'), type: 'jpeg', quality: 83 });
    }
  } finally { await page.close(); }
}

async function checkTrailLessons(page, touch = false) {
  const listing = new URL('trails/', site).href;
  await page.goto(listing);
  const trails = await page.locator('.trails section').evaluateAll(sections => sections.map(section => ({
    id: section.id,
    name: section.querySelector('.discipline').textContent,
    steps: [...section.querySelectorAll('ol a')].map(link => ({ title: link.textContent, href: link.href })),
  })));
  assert.deepEqual(trails.map(trail => trail.id).sort(), ['interview', 'level', 'movement', 'performance']);
  for (const trail of trails) {
    assert.equal(trail.steps.length, 3);
    assert.ok(trail.steps.every(step => new URL(step.href).searchParams.get('trail') === trail.id));
    const selector = page.getByRole('navigation', { name: '选择研读路线' }).getByRole('link', { name: trail.name });
    assert.ok((await selector.boundingBox()).height >= 44);
    if (touch) await selector.tap();
    else { await selector.focus(); await selector.press('Enter'); }
    await page.waitForURL(listing + '#' + trail.id);
    const first = page.locator('#' + trail.id + ' ol a').first();
    assert.ok((await first.boundingBox()).height >= 44);
    if (touch) await first.tap();
    else await first.click();
    const nav = page.getByRole('navigation', { name: trail.name + '研读路线' });
    for (const [index, step] of trail.steps.entries()) {
      await nav.waitFor();
      assert.equal(page.url(), step.href);
      assert.equal(await page.locator('h1').textContent(), step.title);
      assert.ok((await nav.locator('[aria-current="step"]').textContent()).includes('第 ' + (index + 1) + ' 课 / 共 ' + trail.steps.length + ' 课'));
      const previous = nav.locator('a[rel=prev]');
      const next = nav.locator('a[rel=next]');
      assert.equal(await previous.count(), index > 0 ? 1 : 0);
      assert.equal(await next.count(), index < trail.steps.length - 1 ? 1 : 0);
      if (index > 0) assert.equal(await previous.evaluate(link => link.href), trail.steps[index - 1].href);
      if (index < trail.steps.length - 1) {
        const nextLink = nav.getByRole('link', { name: '下一课 ' + trail.steps[index + 1].title });
        assert.ok((await nextLink.boundingBox()).height >= 44);
        if (touch) await nextLink.tap();
        else { await nextLink.focus(); await page.keyboard.press('Enter'); }
      }
    }
    await nav.getByRole('link', { name: '上一课 ' + trail.steps.at(-2).title }).click();
    await page.waitForURL(trail.steps.at(-2).href);
    await nav.getByRole('link', { name: '返回' + trail.name + '路线' }).click();
    await page.waitForURL(listing + '#' + trail.id);
  }
}

async function checkTrails(page) {
  await checkTrailLessons(page);
  const gas = new URL('notes/gas-5/', site);
  await page.goto(gas.href + '?trail=interview');
  const hash = await page.locator('.prose p[id] .permalink').first().getAttribute('href');
  await page.goto(gas.href + '?trail=interview' + hash);
  await page.waitForFunction(() => document.querySelector('details.answer')?.open);
  assert.equal(await page.locator('.lesson-nav:visible').count(), 1);
  assert.ok(await page.locator(hash).isVisible());
  const save = page.locator('[data-save-id="gas-5"]');
  if (await save.getAttribute('aria-pressed') !== 'true') await save.click();
  await page.getByRole('link', { name: '我的阅读清单' }).click();
  await page.locator('#saved-results a[href*="gas-5"]').click();
  assert.equal(page.url(), gas.href);
  assert.equal(await page.locator('.lesson-nav:visible').count(), 0);
  for (const query of ['', '?trail=level', '?trail=unknown', '?kind=' + encodeURIComponent('开发者访谈')]) {
    await page.goto(gas.href + query);
    assert.equal(await page.locator('[data-trail]:visible').count(), 0);
  }
  const interviews = new URL('library/', site);
  interviews.searchParams.set('kind', '开发者访谈');
  await page.goto(interviews.href);
  const interview = page.locator('#results a').first();
  await interview.click();
  assert.equal(await page.locator('.reader-meta [data-pagefind-filter="kind"]').textContent(), '开发者访谈');
  assert.equal(new URL(page.url()).searchParams.has('trail'), false);
  assert.equal(await page.locator('[data-trail]').count(), 0);
  await page.getByRole('link', { name: '返回检索结果' }).click();
  assert.equal(new URL(page.url()).searchParams.get('kind'), '开发者访谈');
  report.checks.push('Four learning trails and twelve lessons: keyboard navigation, return anchors, paragraph links, canonical bookmarks, and independent interview search.');
}

async function smoke() {
  const ctx = await context();
  try {
    const page = await ctx.newPage();
    page.setDefaultTimeout(20000);
    await page.goto(url(site, { scene: 'archive', mode: '3d' }), { waitUntil: 'domcontentloaded' });
    await ready(page);
    const catalog = await page.locator('#viewport').evaluate(async e => (await fetch(e.dataset.catalogUrl)).json());
    assert.equal(new Set(catalog.records.map(r => r.id)).size, catalog.records.length);
    assert.equal(catalog.columns.length, 5);
    await page.locator('[data-action="search"]').first().click();
    await page.locator('#archive-search').fill('120 ms 开火');
    assert.equal(new URL(await page.locator('#full-search').getAttribute('href'),site).searchParams.get('q'), '120 ms 开火');
    const match = page.locator('.result-row').filter({ hasText: '120 ms 延迟下的开火手感' });
    await match.click();
    // The modal closes before the selected document begins its extraction.
    await page.waitForFunction(() => window.rhine.stats().mode === 'detail' && window.rhine.stats().selected === 'gas-5');
    const note = catalog.records.find(r => r.id === 'gas-5');
    await page.locator('[data-tab="notes"]').click();
    await page.locator('#detail-content a[href*="#p-"]').first().waitFor();
    const links = await page.locator('#detail-content a[href]').evaluateAll(items => items.map(e => e.getAttribute('href')));
    assert.ok(links.includes(note.href), 'Full note link in terminal detail');
    assert.ok(links.includes(note.source), 'Terminal source points to the article’s cited reference');
    const destination = links.find(h => h.startsWith(note.href+'#p-'));
    assert.ok(destination, 'Direct paragraph link in native reader');
    await page.locator('[data-action="bookmark"]').click();
    await page.waitForFunction(() => window.rhine.stats().saved.includes('gas-5'));
    await page.locator('[data-action="model-viewer"]').click();
    await page.locator('[data-viewer="frosted"]').click();
    await page.waitForFunction(() => document.querySelector('[data-viewer="frosted"]')?.getAttribute('aria-pressed') === 'true');
    await page.locator('[data-viewer="explode"]').click();
    await page.waitForFunction(() => document.querySelector('[data-viewer="explode"]')?.getAttribute('aria-pressed') === 'true');
    await page.locator('[data-viewer="close"]').click();
    const reader = await ctx.newPage();
    await reader.goto(new URL(destination,site).href);
    await reader.waitForFunction(() => !!document.getElementById(decodeURIComponent(location.hash.slice(1))) && document.querySelector('details.answer')?.open);
    await reader.goto(new URL('saved/',site).href);
    await reader.locator('#saved-results a[href*="gas-5"]').waitFor();
    await reader.goto(new URL('library/?q='+encodeURIComponent('120ms 开火'),site).href);
    await reader.locator('#results a[href*="gas-5"]').first().waitFor();
    assert.ok(!(await reader.locator('#summary').textContent()).includes('暂不可用'), 'Pagefind production index loaded');
    await checkTrails(reader);
    for (const r of catalog.records) {
      const res = await ctx.request.get(new URL(r.href,site).href);
      assert.ok(res.ok(), r.href + ' ' + res.status());
      const html = await res.text();
      for (const p of [...r.passages, ...r.headings]) {
        assert.ok(html.includes('id="'+decodeURIComponent(new URL(p.href,site).hash.slice(1))+'"'), p.href);
      }
    }
    report.checks.push('Native multi-term search, full-search link, real passage link, shared saved list, frosted and exploded viewer, Pagefind result, '+catalog.records.length+' document routes and anchors.');
  } finally { await ctx.close(); }

  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor:1, colorScheme:'dark', serviceWorkers:'block' });
  try {
    const page = await mobile.newPage();
    await page.goto(site, { waitUntil:'domcontentloaded' });
    const start = page.locator('.entry-start:enabled');
    await start.waitFor({timeout:150000});
    await start.tap();
    await ready(page);
    await page.locator('.mobile-entry').tap();
    await page.waitForFunction(() => window.rhine.stats().mode === 'archive');
    await page.locator('.selected-record [data-action="open"]').tap();
    await page.waitForFunction(() => window.rhine.stats().mode === 'detail');
    await page.locator('[data-action="back"]').tap();
    await page.waitForFunction(() => window.rhine.stats().mode === 'archive');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Mobile horizontal overflow');
    await page.locator('[data-action="search"]').first().tap();
    await page.locator('#archive-search').fill('Portal');
    await page.locator('.result-row').first().waitFor();
    report.checks.push('390×844 first-visit gate, touch entry, new record panel, back navigation, search and viewport width.');
  } finally { await mobile.close(); }

  const recovery = await context();
  try {
    await recovery.addInitScript(() => {
      const get = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function(type,...args) {
        return /webgl/i.test(type) ? null : get.call(this,type,...args);
      };
    });
    const page = await recovery.newPage();
    await page.goto(url(site,{mode:'3d'}),{waitUntil:'domcontentloaded'});
    await page.getByRole('button', {name:'静音进入'}).click();
    const link = page.locator('.error-state a[href*="browse/"], #gdx-recovery:visible').first();
    await link.click({timeout:30000});
    await page.waitForURL('**/browse/**');
    report.checks.push('Denied WebGL opens the lightweight directory.');
  } finally { await recovery.close(); }

  const staticReader = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await staticReader.newPage();
    await page.goto(site, { waitUntil:'domcontentloaded' });
    await page.locator('#gdx-connect .entry-shortcuts a[href*="browse/"]').click();
    await page.waitForURL('**/browse/**');
    const firstArticle = page.locator('main a[href*="/notes/"]').first();
    await firstArticle.click();
    await page.locator('article.reader h1').waitFor();
    report.checks.push('JavaScript-disabled visitor opens a full article from the static directory.');
  } finally { await staticReader.close(); }
}

try {
  if (['deferred-entry','all','smoke'].includes(mode)) {
    report.deferred = await checkDeferredEntry(browser, site, work);
  }
  if (mode === 'entry-metrics') {
    report.timings = [];
    for (const profile of [{latency:0,downloadMbps:0},{latency:60,downloadMbps:4}]) {
      for (let i=0; i<3; i++) report.timings.push(await measureEntry(browser,site,profile));
    }
    report.natural = await measureEntry(browser,site,{latency:0,downloadMbps:0},true);
  }
  if (['entry-routing','smoke','all'].includes(mode)) {
    for (const preference of ['lite','save-data']) {
      const ctx = await browser.newContext({ serviceWorkers:'block' });
      try {
        await ctx.addInitScript(value => {
          if (value === 'lite') localStorage.setItem('gdx-archive-mode', 'lite');
          else Object.defineProperty(navigator.connection, 'saveData', { value:true });
        }, preference);
        const page = await ctx.newPage();
        const heavy = [];
        page.on('request', request => {
          const path = new URL(request.url()).pathname;
          if (/\/rhine\/(?:fonts|audio|assets)\/|\/_astro\/main\.[^/]+\.(?:js|css)$/.test(path)) heavy.push(path);
        });
        await page.goto(site, { waitUntil:'commit' });
        await page.waitForURL('**/browse/');
        await page.locator('main h1').waitFor();
        await page.waitForLoadState('networkidle');
        assert.deepEqual(heavy, [], preference + ' should reach the lightweight directory without terminal assets');
      } finally { await ctx.close(); }
    }
    // A visitor can still leave for either reading surface when the terminal
    // module or its first model hasn't arrived.
    for (const [resource, route] of [
      ['**/_astro/main.*.js','browse/'],
      ['**/rhine/assets/archive-cassette.glb','trails/'],
    ]) {
      const ctx = await browser.newContext({ viewport:{width:320,height:640}, isMobile:true, hasTouch:true, serviceWorkers:'block' });
      try {
        const page = await ctx.newPage();
        await page.route(resource, () => {});
        const blocked = page.waitForRequest(resource);
        await page.goto(site, { waitUntil:'domcontentloaded' });
        await page.getByRole('button', {name:'静音进入'}).tap();
        await blocked;
        await page.locator('#loading .entry-shortcuts a[href*="'+route+'"]').tap();
        await page.waitForURL('**/'+route);
        await page.locator('main h1').waitFor();
      } finally { await ctx.close(); }
    }
    report.checks.push('Saved lightweight preference and Save-Data skip heavy terminal assets. Both phone reading shortcuts work with the terminal module or cassette model stalled.');
  }
  if (['audio-baseline','audio','all','smoke'].includes(mode)) {
    report.audio = await checkEntryAudio(browser, site, mode === 'audio-baseline', mode === 'audio' ? { work, gallery } : undefined);
  }
  if (mode === 'trails') {
    const ctx = await context();
    try { await checkTrails(await ctx.newPage()); }
    finally { await ctx.close(); }
    const offline = await context({ javaScriptEnabled: false, hasTouch: true, viewport: { width: 320, height: 740 } });
    try {
      const page = await offline.newPage();
      await checkTrailLessons(page, true);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
      await page.goto(new URL('notes/gas-5/', site).href);
      assert.ok(await page.getByRole('navigation', { name: '面试自测导航' }).isVisible());
      report.checks.push('All twelve static lessons linked through with JavaScript disabled at 320 px; topic controls, next/previous links, return anchors and direct interview practice work.');
    } finally { await offline.close(); }
  }
  if (['reference','compare','all'].includes(mode)) report.captures.reference = await capture('reference',reference);
  if (['entry-study','smoke','all'].includes(mode)) await checkEntryStudy();
  if (mode === 'entry') await captureEntry();
  if (mode === 'compare' || mode === 'all') {
    await captureEntry();
    report.captures.site = await capture('site',site);
    await pairs();
  }
  if (mode === 'smoke' || mode === 'all') await smoke();
} finally {
  await writeFile(join(work,'report-'+mode+'.json'),JSON.stringify(report,null,2)+'\n');
  await browser.close();
}
