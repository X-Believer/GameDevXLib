import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { parseArgs } from 'node:util';

const { values } = parseArgs({options:{site:{type:'string'},playwright:{type:'string'}}});
const site = new URL(values.site);
const { chromium } = createRequire(import.meta.url)(values.playwright || 'playwright-core');
const browser = await chromium.launch({channel:'msedge',args:['--enable-webgl','--enable-unsafe-swiftshader']});
const control = page => page.locator('[data-fullscreen-ui] button');
const whenFullscreen = (page, active) =>
  page.waitForFunction(expected => (document.fullscreenElement === document.documentElement) === expected,active);
async function verifyIconOnly(button) {
  const appearance = await button.evaluate(node => {
    const style = getComputedStyle(node);
    return [style.backgroundColor, style.backgroundImage, style.borderWidth];
  });
  assert.deepEqual(appearance, ['rgba(0, 0, 0, 0)', 'none', '0px']);
}
async function verifyFooter(page) {
  const group=page.locator('.system-footer-actions:has(.home-fullscreen)');
  await group.waitFor();
  const measurements=await group.evaluate(el=>{
    const replay=el.querySelector('[data-action=replay]').getBoundingClientRect();
    const control=el.querySelector('[data-fullscreen-toggle]');
    const button=control.getBoundingClientRect();
    const home=el.querySelector('.archive-home').getBoundingClientRect();
    const style=getComputedStyle(control);
    const shelves=document.querySelector('.spine-index').getBoundingClientRect();
    return { replayFirst:replay.right<=button.left, homeLast:button.right<=home.left,
      inside:home.right<=innerWidth+1 && home.left>=0, homeTouchSize:innerWidth>600 || (home.width>=44 && home.height>=44),
      aligned:Math.abs(replay.top+replay.height/2-(button.top+button.height/2))<=1,
      clearsShelves:!shelves.height||shelves.bottom<=button.top+1,
      iconOnly:style.backgroundColor==='rgba(0, 0, 0, 0)' && style.borderTopWidth==='0px',
      touchSize:innerWidth>600 || (button.width>=44 && button.height>=44) };
  });
  assert(Object.values(measurements).every(Boolean),JSON.stringify(measurements));
}
const chapter = 'notes/gdc-2015-foddy-physics/';
try {
  const desktop = await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  await desktop.goto(new URL('?mode=3d',site).href);
  const entryUrl=desktop.url();
  const homeSettings = desktop.locator('.home-settings .settings-open');
  const homeSettingsIcon = homeSettings.locator('svg');
  assert(await homeSettingsIcon.isVisible());
  assert.equal((await homeSettings.textContent()).trim(), '');
  assert.equal(await homeSettingsIcon.evaluate(el => getComputedStyle(el).width), '20px');
  await homeSettings.click();
  await desktop.locator('#page-settings[open]').waitFor();
  await desktop.locator('#page-settings form button').click();
  const entryLinks = desktop.locator('.entry-shortcuts');
  assert.equal(await entryLinks.locator('[data-language-switch]').textContent(), 'EN-US');
  const entryMusic = entryLinks.getByRole('link', {name:'阅读配乐'});
  assert.equal((await entryMusic.textContent()).trim(), '');
  assert(await entryMusic.locator('svg').isVisible());
  await verifyIconOnly(control(desktop));
  await control(desktop).click();
  await whenFullscreen(desktop,true);
  assert.equal(desktop.url(),entryUrl);
  assert.equal(await control(desktop).getAttribute('aria-label'),'退出全屏');
  await control(desktop).click();
  await whenFullscreen(desktop,false);
  await desktop.locator('.entry-silent').click();
  await verifyFooter(desktop);
  await control(desktop).click();
  await whenFullscreen(desktop,true);
  await verifyFooter(desktop);
  await control(desktop).click();
  await whenFullscreen(desktop,false);
  const settingsEntry=desktop.locator('.system-nav .settings-button');
  assert.equal((await settingsEntry.innerText()).trim(), '');
  assert.equal(await settingsEntry.getAttribute('aria-label'), '系统设置');
  const tapeSettingsPath = await settingsEntry.locator('svg path').getAttribute('d');
  const styles = await desktop.locator('.system-nav').evaluate(nav => {
    const search = getComputedStyle(nav.querySelector('.nav-glyph'));
    const settings = getComputedStyle(nav.querySelector('.settings-button svg'));
    return { search: [search.color, search.width, search.height], settings: [settings.stroke, settings.width, settings.height] };
  });
  assert.deepEqual(styles.settings, styles.search);
  await settingsEntry.click();
  const advanced = desktop.locator('.settings-modal .motion-advanced');
  await advanced.locator('summary').click();
  const animation = advanced.locator('input[data-motion=boot]');
  const checked = await animation.isChecked();
  await animation.focus();
  await desktop.keyboard.press('Space');
  assert.notEqual(await animation.isChecked(), checked);
  assert(await animation.evaluate(input => document.activeElement === input && input.closest('details').open));
  const settings = desktop.locator('.settings-bottom [data-fullscreen-toggle]');
  await settings.click();
  await whenFullscreen(desktop,true);
  assert.equal(await settings.getAttribute('aria-label'),'退出全屏');
  await desktop.evaluate(()=>document.exitFullscreen());
  await desktop.waitForFunction(()=>document.querySelector('.home-fullscreen button').getAttribute('aria-label')==='进入全屏');
  await desktop.close();

  const mobile = await browser.newPage({
    viewport:{width:320,height:740},isMobile:true,hasTouch:true,
  });
  await mobile.addInitScript(() => {
    Object.defineProperty(document,'fullscreenEnabled',{value:false});
    Object.defineProperty(document,'webkitFullscreenEnabled',{value:false});
  });
  await mobile.goto(new URL(chapter,site).href);
  await verifyIconOnly(control(mobile));
  const readerSettings = mobile.locator('.settings-open svg');
  assert(await readerSettings.isVisible());
  assert.equal(await readerSettings.locator('path').getAttribute('d'), tapeSettingsPath);
  const brandMark=mobile.locator('.global-header .brand-mark');
  assert.equal(await brandMark.evaluate(node => getComputedStyle(node).stroke), 'rgb(255, 255, 255)');
  assert.equal(await brandMark.locator('path').count(), 2);
  await control(mobile).tap();
  await mobile.getByText('当前手机浏览器无法进入网页全屏。',{exact:true}).waitFor();
  const header=await mobile.locator('.global-header').evaluate(el=>{
    const button=el.querySelector('[data-fullscreen-toggle]').getBoundingClientRect();
    const brand=el.querySelector('.brand').getBoundingClientRect();
    const language=el.querySelector('.language-switch').getBoundingClientRect();
    return { buttonWidth:button.width, inside:button.right<=innerWidth,
      sameRow:Math.abs(brand.top-language.top)<=15, overlap:brand.right>language.left };
  });
  assert(header.buttonWidth>=44&&header.inside&&header.sameRow&&!header.overlap,JSON.stringify(header));
  assert.equal(await mobile.evaluate(()=>document.fullscreenElement),null);
  await mobile.goto(new URL('en/?mode=3d&scene=archive',site).href);
  await verifyFooter(mobile);
  const terminalLinks = mobile.locator('#stage [data-language-switch]');
  assert.deepEqual(await terminalLinks.allTextContents(), ['ZH-CN', 'ZH-CN']);
  await control(mobile).tap();
  await mobile.getByText('Fullscreen is unavailable in this mobile browser.',{exact:true}).waitFor();
  await mobile.getByRole('link',{name:'Return to start screen'}).tap();
  await mobile.waitForURL(new URL('en/?mode=3d',site).href);
  await mobile.locator('#loading[data-entry=waiting] .entry-start').waitFor();
  const mobileEntryMusic = mobile.locator('.entry-shortcuts').getByRole('link',{name:'Reading music'});
  assert(await mobileEntryMusic.locator('svg').isVisible());
  await mobile.close();

  const landscape = await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  for (const route of ['?mode=3d','library/','en/'+chapter,'sync/']) {
    await landscape.goto(new URL(route,site).href);
    const opener = landscape.locator('.settings-open');
    assert(await opener.locator('svg').isVisible());
    assert(!await opener.locator('span').isVisible());
    assert.equal(await opener.locator('svg path').getAttribute('d'), tapeSettingsPath);
    await opener.tap();
    assert(await landscape.locator('#page-settings[open]').isVisible());
  }
  await landscape.close();

  for (const [width,height] of [[844,390],[667,375]]) {
    const landscape = await browser.newPage({
      viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:'reduce',
    });
    try {
      await landscape.goto(new URL('?mode=3d&scene=detail&record=gdc-2015-foddy-physics',site).href);
      await landscape.locator('#detail-content .preview-full').waitFor();
      await landscape.waitForFunction(()=>Number(document.querySelector('#detail-content').style.opacity)>.99);
      await verifyFooter(landscape);
      for (const dockState of ['open','hidden']) {
        await landscape.waitForFunction(expected => document.documentElement.dataset.dockFoot===expected, dockState);
        const layout = await landscape.evaluate(() => {
          const stage=document.querySelector('#stage').getBoundingClientRect();
          const footer=document.querySelector('.system-footer').getBoundingClientRect();
          const preview=document.querySelector('#detail-content').getBoundingClientRect();
          const dock=document.querySelector('.music-launcher').getBoundingClientRect();
          return {inset:stage.bottom-footer.bottom, previewGap:footer.top-preview.bottom, dockGap:dock.top-footer.bottom};
        });
        assert(Math.abs(layout.inset-6)<1 && layout.previewGap>=3 && layout.dockGap>=0,
          JSON.stringify({width,height,dockState,...layout}));
        if(dockState==='open') await landscape.locator('.music-launcher [data-act=hide]').tap();
      }
    } finally { await landscape.close(); }
  }

  const reader = await browser.newPage({viewport:{width:900,height:740}});
  const shell = new URL('music/',site);
  shell.searchParams.set('read',new URL(chapter,site).pathname);
  shell.searchParams.set('transport','library');
  await reader.goto(shell.href);
  const content=reader.frameLocator('#reading');
  await reader.locator('.queue-track[data-kind=local]').first().click();
  await reader.locator('#dock[data-playing]').waitFor();
  await reader.locator('#dock [data-act=library]').click();
  await reader.evaluate(()=>{ window.currentMusic=document.querySelector('#medium audio'); });
  await control(content).click();
  await whenFullscreen(reader,true);
  assert(await reader.locator('#dock').isVisible());
  assert.equal(await control(content).getAttribute('aria-label'),'退出全屏');
  await content.locator('[data-language-switch]').click();
  await reader.waitForURL(url=>url.pathname.includes('/en/notes/'));
  await content.getByRole('button',{name:'Exit fullscreen'}).waitFor();
  assert(await reader.evaluate(()=>document.fullscreenElement===document.documentElement &&
    window.currentMusic===document.querySelector('#medium audio') && !window.currentMusic.paused));
  await content.getByRole('button',{name:'Exit fullscreen'}).click();
  await whenFullscreen(reader,false);
  assert(await reader.locator('#dock[data-playing]').isVisible());
  console.log('Verified native fullscreen on Edge, archive settings and footer placement, mobile fallback and sizing, bilingual fullscreen reading, and uninterrupted audio.');
} finally { await browser.close(); }
