import assert from 'node:assert/strict';
import { join } from 'node:path';

const cassette = '**/rhine/assets/archive-cassette.glb';
const isHeavy = url => /\/_astro\/main\.[^/]+\.(?:js|css)$|\.glb$|\.ogg$/.test(url);
const heavyKinds = url => {
  if (/main\..+\.js$/.test(url)) return 'terminalJS';
  if (/main\..+\.css$/.test(url)) return 'terminalCSS';
  return url.split('/').at(-1);
};
async function waitForGate(page) {
  await page.locator('#loading .entry-silent:enabled').waitFor({timeout:90000});
}
async function waitForSkip(page) {
  await page.waitForFunction(() => {
    if (window.rhine?.stats().startup !== 'started' || document.querySelector('#loading')) return false;
    const button = [...document.querySelectorAll('#skip, .mobile-entry')].find(el => el.getClientRects().length);
    if (!button) return false;
    const b = button.getBoundingClientRect();
    return button.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2));
  }, undefined, {timeout:90000});
}
async function openArchive(page) {
  await page.locator('#skip:visible, .mobile-entry:visible').first().click();
  await page.waitForFunction(() => window.rhine.stats().mode === 'archive' && window.rhine.stats().drawCalls > 0, undefined, {timeout:90000});
}

export async function checkDeferredEntry(browser, site, work) {
  const ctx = await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:'block'});
  try {
    const page = await ctx.newPage(), requests = [];
    page.on('request', request => requests.push(request.url()));
    let resolveModel;
    const held = new Promise(resolve => { resolveModel = resolve; });
    await page.route(cassette, route => resolveModel(route));
    await page.goto(site);
    await waitForGate(page);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForLoadState('networkidle');
    assert.deepEqual(requests.filter(isHeavy), [], 'Waiting or reading must not start the terminal, models or music');
    await page.getByRole('button', {name:'静音进入'}).tap();
    const model = await held;
    await page.getByRole('button', {name:'正在载入…'}).focus();
    await page.keyboard.press('Space');
    await page.keyboard.press('Enter');
    assert.equal(requests.filter(url => url.endsWith('archive-cassette.glb')).length, 1);
    assert.equal(await page.locator('#loading').getAttribute('data-entry'), 'starting');
    assert.ok((await page.getByRole('status').filter({hasText:'正在载入三维档案'}).count()) > 0);
    await page.getByRole('button', {name:'重新载入页面'}).waitFor({timeout:12000});
    assert.ok(await page.getByRole('status').filter({hasText:'继续等待'}).isVisible());
    await page.screenshot({path:join(work,'model-pending.jpg'),type:'jpeg',quality:84});
    await model.fulfill({status:503,body:'Temporary archive unavailability'});
    await page.unroute(cassette);
    const retry = page.getByRole('button', {name:'静音重试'});
    await retry.waitFor();
    assert.ok(await page.getByRole('button', {name:'重新载入页面'}).isVisible());
    assert.ok(await page.locator('#loading a[href*="/browse/"]').last().isVisible());
    await page.screenshot({path:join(work,'model-retry.jpg'),type:'jpeg',quality:84});
    await retry.focus();
    await page.keyboard.press('Enter');
    await waitForSkip(page);
    await openArchive(page);
    assert.equal(requests.filter(url => url.endsWith('archive-cassette.glb')).length,2);
    assert.equal(requests.filter(url => url.endsWith('.ogg')).length,0);
    assert.equal(await page.locator('#three-scene canvas').count(),1);
    return { beforeChoiceHeavy:0, firstRequest:1, afterRetry:2, canvases:1, audioRequests:0 };
  } finally { await ctx.close(); }
}

export async function measureEntry(browser, site, {latency,downloadMbps}, settleNaturally=false) {
  const ctx = await browser.newContext({viewport:{width:1440,height:900},deviceScaleFactor:1,serviceWorkers:'block',colorScheme:'dark'});
  try {
    const page = await ctx.newPage(), cdp = await ctx.newCDPSession(page), requested = [];
    page.on('request', r=>requested.push(r.url()));
    await cdp.send('Network.enable');
    await cdp.send('Network.setCacheDisabled', {cacheDisabled:true});
    if (downloadMbps) await cdp.send('Network.emulateNetworkConditions', {
      offline:false,latency,downloadThroughput:downloadMbps*125000,uploadThroughput:125000,
    });
    await page.addInitScript(() => {
      document.addEventListener('click', event => {
        if (event.target.closest('.entry-silent')) performance.mark('qa-entry-click');
      }, {capture:true});
    });
    await page.goto(site, {waitUntil:'commit'});
    await waitForGate(page);
    const choicesMs = await page.evaluate(() => performance.now());
    await page.evaluate(() => document.fonts.ready);
    await page.waitForLoadState('networkidle');
    const initial = await page.evaluate(() => {
      const resources=[...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')];
      return {
        bodyBytes:resources.reduce((n,r)=>n+r.encodedBodySize,0),
        fonts:resources.filter(r=>r.name.endsWith('.woff2')).length,
        fcpMs:performance.getEntriesByName('first-contentful-paint')[0]?.startTime,
        heavy:resources.filter(r=>/\/_astro\/main\.[^/]+\.(?:js|css)$|\.glb$|\.ogg$/.test(r.name)).map(r=>({name:r.name.split('/').at(-1),bytes:r.encodedBodySize})),
      };
    });
    const heavyBefore=requested.filter(isHeavy).map(heavyKinds);
    await page.locator('#loading .entry-silent').click();
    await waitForSkip(page);
    const elapsed = () => page.evaluate(()=>performance.now()-performance.getEntriesByName('qa-entry-click')[0].startTime);
    const clickToSkipMs=await elapsed();
    if (settleNaturally) {
      await page.waitForFunction(() => {
        const s=window.rhine.stats();
        return ['archive','detail'].includes(s.mode) && s.drawCalls > 0;
      }, undefined, {timeout:90000});
    } else await openArchive(page);
    return { latency, downloadMbps, choicesMs, ...initial, heavyBefore, clickToSkipMs, clickToSceneMs:await elapsed(), settleNaturally };
  } finally { await ctx.close(); }
}
