import assert from 'node:assert/strict';
import { join } from 'node:path';

const stems = ['atmosphere.ogg', 'motif.ogg', 'pulse.ogg'];
const isStem = url => /\/rhine\/audio\/[^/?]+\.ogg(?:\?|$)/.test(url);

export async function checkEntryAudio(browser, site, baseline, artifacts) {
  const results = {};
  async function visit(name, options, check) {
    const ctx = await browser.newContext({ viewport: { width: 320, height: 640 }, hasTouch: true, colorScheme: 'dark', serviceWorkers: 'block', ...options });
    try {
      const page = await ctx.newPage();
      const requests = [];
      page.on('request', request => {
        if (isStem(request.url())) requests.push(new URL(request.url()).pathname.split('/').at(-1));
      });
      await page.goto(site, { waitUntil: 'domcontentloaded' });
      if (options.javaScriptEnabled !== false) {
        await page.locator('.entry-start:enabled,.error-state').first().waitFor({ timeout: 90000 });
        assert.equal(await page.locator('.error-state').count(), 0, 'Expected a usable entry gate on ' + site);
      }
      results[name] = await check(page, requests);
    } finally {
      await ctx.close();
    }
  }
  const encodedBytes = page => page.evaluate(() => performance.getEntriesByType('resource')
    .filter(entry => /\/rhine\/audio\/.*\.ogg/.test(entry.name))
    .reduce((sum, entry) => sum + entry.encodedBodySize, 0));
  if (baseline) {
    await visit('beforeChoice', {}, async (page, requests) => {
      await page.waitForFunction(() => performance.getEntriesByType('resource').filter(e => /\.ogg$/.test(e.name) && e.encodedBodySize > 0).length === 3);
      const bytes = await encodedBytes(page);
      assert.deepEqual([...requests].sort(), stems);
      await page.locator('#loading a[href*="browse/"]').click();
      await page.waitForURL('**/browse/**');
      return { requests, encodedBodyBytes: bytes };
    });
    return results;
  }
  const started = async page => {
    await page.waitForFunction(() => window.rhine?.stats().startup === 'started');
    await page.locator('#loading').waitFor({ state: 'detached' });
    return page.evaluate(() => window.rhine.stats());
  };
  for (const path of ['browse/', 'trails/']) {
    await visit(path, {}, async (page, requests) => {
      await page.locator('#loading h1').click();
      assert.equal(await page.locator('#loading').getAttribute('data-entry'), 'waiting');
      await page.locator('#loading .entry-shortcuts a[href*="' + path + '"]').click();
      await page.waitForURL('**/' + path);
      assert.equal(requests.length, 0);
      return requests.length;
    });
  }
  await visit('noJavaScript', { javaScriptEnabled: false }, async (page, requests) => {
    await page.locator('#gdx-connect .entry-shortcuts a[href*="browse/"]').click();
    await page.waitForURL('**/browse/');
    assert.equal(requests.length, 0);
    return requests.length;
  });
  await visit('silent', { isMobile: true }, async (page, requests) => {
    const audible = page.getByRole('button', { name: '有声进入' });
    const silent = page.getByRole('button', { name: '静音进入' });
    const boxes = await Promise.all([audible.boundingBox(), silent.boundingBox()]);
    assert.ok(boxes.every(box => box.height >= 44 && box.width >= 44 && box.x >= 0 && box.x + box.width <= 320));
    assert.ok(boxes[0].x + boxes[0].width <= boxes[1].x || boxes[0].y + boxes[0].height <= boxes[1].y);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    if (artifacts) {
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: join(artifacts.work, 'entry-320.jpg'), type: 'jpeg', quality: 82 });
    }
    await audible.focus();
    await page.keyboard.press('Tab');
    assert.ok(await silent.evaluate(el => el === document.activeElement));
    await page.keyboard.press('Tab');
    assert.ok(await page.locator('#loading .entry-shortcuts a').first().evaluate(el => el === document.activeElement));
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Space');
    const first = await started(page);
    assert.equal(first.mode, 'boot');
    assert.equal(first.audio.tracks, 0);
    assert.equal(first.audio.preferences.sound || first.audio.preferences.music, false);
    assert.ok(await page.evaluate(() => document.activeElement === document.querySelector('#skip') || document.activeElement === document.querySelector('.mobile-entry')));
    await page.locator('.mobile-entry').tap();
    await page.waitForFunction(() => window.rhine.stats().mode === 'archive');
    await page.reload({ waitUntil: 'domcontentloaded' });
    await silent.waitFor();
    await page.waitForFunction(() => document.activeElement?.matches('.entry-silent:enabled'));
    await silent.tap();
    const afterReload = await started(page);
    assert.equal(afterReload.audio.tracks, 0);
    assert.equal(afterReload.audio.state, 'locked');
    assert.equal(requests.length, 0);
    return { requests: requests.length, buttons: boxes, audioAfterReload: afterReload.audio.state };
  });
  await visit('audible', { viewport: { width: 1600, height: 900 } }, async (page, requests) => {
    assert.equal(requests.length, 0);
    await page.evaluate(() => {
      const start = AudioBufferSourceNode.prototype.start;
      window.loopStarts = [];
      AudioBufferSourceNode.prototype.start = function(...args) {
        if (this.loop) window.loopStarts.push(args);
        return start.apply(this, args);
      };
    });
    if (artifacts) {
      await page.evaluate(() => document.fonts.ready.then(() => true));
      await page.screenshot({ path: join(artifacts.gallery, 'entry-audio-v21.jpg'), type: 'jpeg', quality: 84 });
    }
    await page.getByRole('button', { name: '有声进入' }).click();
    const state = await started(page);
    assert.equal(state.mode, 'boot');
    assert.equal(state.audio.state, 'running');
    assert.equal(state.audio.tracks, 3);
    assert.deepEqual([...requests].sort(), stems);
    const loopStarts = await page.evaluate(() => window.loopStarts);
    assert.equal(loopStarts.length, stems.length);
    assert.deepEqual(loopStarts, Array(stems.length).fill(loopStarts[0]), 'Music stems must start at the same audio clock time and loop offset');
    return { requests, encodedBodyBytes: await encodedBytes(page), tracks: state.audio.tracks, synchronized: true };
  });
  await visit('retry', {}, async (page, requests) => {
    await page.route('**/rhine/audio/*.ogg', route => route.fulfill({ status: 503, body: '' }));
    await page.getByRole('button', { name: '有声进入' }).click();
    const retry = page.getByRole('button', { name: '重试声音并进入' });
    await retry.waitFor();
    await page.unroute('**/rhine/audio/*.ogg');
    await retry.click();
    const state = await started(page);
    assert.equal(state.audio.tracks, 3);
    assert.equal(state.audio.error, '');
    return { requests: requests.length, tracks: state.audio.tracks };
  });
  await visit('cancelPending', {}, async (page, requests) => {
    // Keep the responses open until switching to silent aborts the fetches.
    const held = [];
    await page.evaluate(() => {
      const fetch = window.fetch.bind(window);
      window.cancelledStems = [];
      window.fetch = (input, init) => {
        if (String(input).endsWith('.ogg')) init.signal.addEventListener('abort', () => window.cancelledStems.push(String(input)), { once: true });
        return fetch(input, init);
      };
    });
    await page.route('**/rhine/audio/*.ogg', route => { held.push(route); });
    const pending = Promise.all(stems.map(stem => page.waitForRequest(request => request.url().endsWith(stem))));
    await page.getByRole('button', { name: '有声进入' }).click();
    await pending;
    await page.getByRole('button', { name: '静音进入' }).click();
    const state = await started(page);
    await Promise.all(held.map(route => route.abort().catch(() => {})));
    const aborted = await page.evaluate(() => window.cancelledStems.length);
    assert.equal(aborted, 3);
    assert.equal(state.audio.tracks, 0);
    assert.equal(state.audio.preferences.music || state.audio.preferences.sound, false);
    return { initiated: requests.length, aborted, tracks: state.audio.tracks };
  });
  return results;
}
