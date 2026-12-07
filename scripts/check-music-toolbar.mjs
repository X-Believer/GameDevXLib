import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { parseArgs } from 'node:util';

const { values } = parseArgs({ options: {
  site: {type:'string'}, playwright: {type:'string'}, edge: {type:'string'},
  tracks: {type:'string'}, width: {type:'string'}, bilingual: {type:'boolean'}, live: {type:'boolean'}, 'archive-only': {type:'boolean'},
} });
if (!values.site) throw Error('Pass --site http://localhost:<port>/GameDevXLib/');
const base = new URL(values.site.endsWith('/') ? values.site : values.site + '/');
const { chromium } = createRequire(import.meta.url)(values.playwright || 'playwright-core');
const browser = await chromium.launch({
  ...(values.edge ? {executablePath:values.edge} : {channel:'msedge'}),
  args:['--enable-webgl','--enable-unsafe-swiftshader'],
});
const report = {};
const article = 'notes/gdc-2015-foddy-physics/';
const genshin = [
  ['2BaGvcAlSSQE8zNLXM4VGv','轻涟',/La vaguelette/i],
  ['57vJE3lavClY5slCzNCP9K','神女劈观·唤情',/Devastation and Redemption|神女劈/],
  ['5hedsofvnAQ45IE5BE295a','寒光裂涛',/Combat Beneath the Waves|寒光裂|波を裂く寒光/],
];
const repeatModes = ['sequence','all','one','favorites'];
const repeatMode = button => button.evaluate(element=>element.parentElement.dataset.repeat);
async function setRepeat(button, mode) {
  const current = await repeatMode(button);
  const clicks = (repeatModes.indexOf(mode) - repeatModes.indexOf(current) + repeatModes.length) % repeatModes.length;
  for (let step = 0; step < clicks; step++) await button.click();
  assert.equal(await repeatMode(button), mode);
}

// A controllable implementation of the documented events and commands lets the
// assertions exercise precise positions, pause requests and delayed readiness.
function installTestProvider() {
  const sessions = [];
  const state = {sessions, holdReady:false, blockPlay:false, resetOnResume:false};
  window.spotifyProbe = state;
  window.onSpotifyIframeApiReady({
    createController(node, options, done) {
      const frame = document.createElement('iframe');
      frame.title = 'QA Spotify';
      frame.src = 'about:blank';
      node.replaceWith(frame);
      const handlers = new Map();
      const session = {uri:options.uri, frame, commands:[], position:0, paused:true, destroyed:false};
      sessions.push(session);
      session.emit = (name, data={}) => handlers.get(name)?.({data});
      session.update = (isPaused, position=session.position, isBuffering=false, playingURI=session.uri) => {
        session.paused = isPaused;
        session.position = position;
        session.emit('playback_update', {playingURI, isPaused, position, duration:142000, isBuffering});
      };
      const playable=()=>!state.blockPlay && frame.getBoundingClientRect().width>0;
      const controller = {
        addListener: (name, fn) => handlers.set(name, fn),
        loadEntity(uri) {
          if (uri===session.uri) return;
          session.commands.push('load:'+uri);
          session.uri=uri;
          session.position=0;
          session.paused=true;
          if (!state.holdReady) session.emit('ready');
        },
        play() {
          session.commands.push('play');
          if (playable()) session.update(false,17000);
        },
        resume() {
          session.commands.push('resume');
          if (playable()) session.update(false,state.resetOnResume?0:session.position);
        },
        restart() {
          session.commands.push('restart');
          if (playable()) session.update(false,0);
        },
        pause() {session.commands.push('pause'); session.update(true);},
        togglePlay() {session.commands.push('toggle'); session.update(!session.paused);},
        seek(seconds) {session.commands.push('seek:'+seconds); session.update(session.paused,seconds*1000);},
        destroy() {session.destroyed=true; frame.remove();},
      };
      done(controller);
      if (!state.holdReady) session.emit('ready');
    },
  });
}

async function openToolbar(page, collection = 'sp') {
  await page.goto(new URL(article,base).href, {waitUntil:'domcontentloaded'});
  await page.locator('[data-launch-url] [data-act="library"]').click();
  await page.locator('#reading').waitFor();
  await page.locator('[data-collection="'+collection+'"]').click();
  await page.locator('.queue-track[data-kind="'+collection+'"]').first().waitFor();
  return page.frameLocator('#reading');
}

async function checkReadingPosition() {
  const viewport = {width:Number(values.width || 390), height:800};
  const context = await browser.newContext({viewport});
  const page = await context.newPage();
  try {
    // Capture the real click handler's destination without replacing a
    // developer's OS clipboard when the regression runs against localhost.
    await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', {
      configurable:true, value:{async writeText(value){window.lastParagraphLink = value;}},
    }));
    await page.route('https://open.spotify.com/embed/iframe-api/v1', route => route.fulfill({
      contentType:'text/javascript', body:'('+installTestProvider.toString()+')()',
    }));
    await page.goto(new URL(article, base).href);
    const folio = page.locator('.folio-scroll');
    const paragraphs = folio.locator('.prose p[id]');
    const firstLink = paragraphs.first().locator('a.permalink');
    const firstUrl = await firstLink.evaluate(link => link.href);
    await firstLink.click();
    await page.waitForFunction(expected => window.lastParagraphLink === expected, firstUrl);

    // Wheel the reading surface to its end as a reader would. An oversized
    // clipped body used to leave this footer unreachable on some viewports.
    await page.mouse.move(viewport.width / 2, viewport.height / 2);
    await page.mouse.wheel(0, await folio.evaluate(el => el.scrollHeight * 2));
    await page.waitForFunction(() => {
      const el = document.querySelector('.folio-scroll');
      return el.scrollTop > 0 && el.scrollHeight - el.clientHeight - el.scrollTop <= 2;
    });
    const footerBottom = await folio.locator('footer').evaluate(el => el.getBoundingClientRect().bottom);
    const dockTop = await page.locator('.music-launcher').evaluate(el => el.getBoundingClientRect().top);
    assert(footerBottom <= dockTop + 2, 'music launcher covers the end of the article');

    // Start the player from the middle of the article, with the library
    // closed so the before/after reader viewports are comparable.
    const count = await paragraphs.count();
    assert(count >= 3, 'reading-position fixture needs several real paragraphs');
    const paragraph = paragraphs.nth(Math.floor(count / 2));
    await paragraph.evaluate(el => el.scrollIntoView({block:'center', behavior:'instant'}));
    const id = await paragraph.getAttribute('id');
    const originalY = await folio.evaluate(el => el.scrollTop);
    assert(originalY > 100, 'reading-position fixture did not scroll');
    await page.locator('.music-launcher #music-volume').fill('37');
    await page.locator('.music-launcher [data-act="start"]').click();
    await page.waitForFunction(expected => {
      const reader = document.querySelector('#reading');
      const doc = reader?.contentDocument;
      return doc?.getElementById(expected.id) &&
        Math.abs(reader.contentWindow.scrollY - expected.y) <= 4 &&
        document.querySelector('#dock')?.hasAttribute('data-playing');
    }, {id, y:originalY});
    assert.equal(await page.locator('#medium audio').evaluate(audio=>audio.volume),.37);
    const target = await page.locator('#reading').evaluate((reader, key) => {
      const rect = reader.contentDocument.getElementById(key).getBoundingClientRect();
      return {top:rect.top,bottom:rect.bottom,height:reader.clientHeight};
    }, id);
    assert(target.top < target.height && target.bottom > 0, 'selected paragraph lost after starting music');
    assert.equal(new URL(page.url()).pathname, new URL(article, base).pathname);
    report.article={width:viewport.width,permalink:true,footerReachable:true,scrollRestored:true};
  } finally {await context.close();}
}

async function checkLive() {
  const page=await browser.newPage();
  try {
    // Observe the actual SDK's ready event without substituting the provider,
    // the network response, or the iframe, irrespective of interface language.
    await page.addInitScript(() => {
      let handler;
      Object.defineProperty(window,'onSpotifyIframeApiReady',{
        configurable:true,
        set(callback){handler=callback;},
        get(){return api => handler?.({
          createController(node,options,onController){
            api.createController(node,options,controller=>{
              controller.addListener('ready',()=>{window.spotifyRealReady=true;});
              onController(controller);
            });
          },
        });},
      });
    });
    await openToolbar(page);
    report.live=[];
    for (const [id,title,name] of genshin) {
      await page.evaluate(()=>{window.spotifyRealReady=false;});
      await page.locator('.queue-track[data-id="'+id+'"]').click();
      const expected='https://open.spotify.com/embed/track/'+id;
      await page.waitForFunction(url => document.querySelector('#medium iframe')?.src.startsWith(url), expected);
      assert.match(await page.locator('#medium iframe').getAttribute('allow'), /(?:^|[; ]+)encrypted-media(?:[; ]|$)/);
      const player=page.frameLocator('#medium iframe');
      await player.getByText(name).first().waitFor({timeout:30000});
      await page.waitForFunction(()=>window.spotifyRealReady===true,null,{timeout:30000});
      const button=player.getByTestId('play-pause-button');
      await button.and(player.locator('button:enabled')).waitFor({timeout:4500}).catch(()=>{});
      const enabled=await button.isEnabled();
      let playback=await page.locator('#dock[data-playing]').count()>0;
      if (enabled && !playback) {
        await button.click();
        playback=await page.locator('#dock[data-playing]').waitFor({timeout:3500}).then(()=>true,()=>false);
      }
      report.live.push({id,title,iframe:expected,ready:true,buttonEnabled:enabled,playback});
    }
  } finally {await page.close();}
}

async function checkRecovery() {
  const page=await browser.newPage();
  let attempts=0;
  await page.route('https://open.spotify.com/embed/iframe-api/v1',route=>{
    if(++attempts===1)return route.abort('failed');
    return route.fulfill({contentType:'text/javascript',body:'('+installTestProvider.toString()+')()'});
  });
  try {
    await openToolbar(page);
    await page.locator('.queue-track[data-kind=sp]').first().click();
    await page.locator('#spotify-retry').waitFor();
    assert((await page.locator('#source').getAttribute('href')).startsWith('https://open.spotify.com/track/'));
    await page.locator('#spotify-retry').click();
    await page.waitForFunction(()=>document.querySelector('#dock').hasAttribute('data-playing'));
    assert.equal(attempts,2);
    await page.evaluate(()=>window.spotifyProbe.sessions.at(-1).emit('error',{code:'playback_error'}));
    assert.match(await page.locator('#hint').textContent(),/播放异常|playback error/);
    await page.locator('#spotify-retry').click();
    await page.locator('#dock[data-playing]').waitFor();
    report.recovery='SDK failure and provider error preserved the track link and could be retried';
  } finally {await page.close();}
}

async function checkLibraryLayout() {
  const checks=[];
  for (const viewport of [{width:1440,height:900},{width:320,height:700},{width:844,height:390}]) {
    const page=await browser.newPage({viewport});
    await page.route('https://open.spotify.com/embed/iframe-api/v1',route=>route.fulfill({
      contentType:'text/javascript',body:'('+installTestProvider.toString()+')()',
    }));
    try {
      await openToolbar(page,'local');
      const mode=name=>page.locator('[data-collection="'+name+'"]');
      const panel=page.locator('#panel');
      const art=page.locator('.music-gramophone');
      await art.waitFor();
      const repeat=page.locator('#music-repeat');
      const repeatStyle=await repeat.evaluate(el=>{
        const style=getComputedStyle(el);
        return {border:style.borderTopWidth,background:style.backgroundColor,
          width:el.getBoundingClientRect().width,text:el.textContent.trim()};
      });
      assert.equal(repeatStyle.border,'0px');
      assert.equal(repeatStyle.background,'rgba(0, 0, 0, 0)');
      assert.equal(repeatStyle.text,'');
      assert.equal(await repeatMode(repeat),'all');
      for (const [value,label] of [['one','单曲循环'],['favorites','收藏循环'],['sequence','顺序播放'],['all','列表循环']]) {
        await repeat.click();
        assert.equal(await repeatMode(repeat),value);
        assert.equal(await repeat.getAttribute('aria-label'),'循环模式 · '+label);
        assert.match(await repeat.getAttribute('title'),new RegExp(label));
        assert.equal(await repeat.locator('svg:visible').count(),1);
        const size=await repeat.locator('svg:visible').evaluate(icon=>{
          const {width,height}=icon.getBoundingClientRect();
          const glyph=icon.getBBox();
          return {value:icon.dataset.repeatIcon,width,height,
            glyph:[glyph.x,glyph.y,glyph.width,glyph.height],
            buttonWidth:icon.parentElement.getBoundingClientRect().width};
        });
        assert.deepEqual(size,{value,width:20,height:20,glyph:[3,3,18,18],buttonWidth:repeatStyle.width});
      }
      await repeat.press('Enter');
      assert.equal(await repeatMode(repeat),'one');
      await repeat.press('Space');
      assert.equal(await repeatMode(repeat),'favorites');
      await setRepeat(repeat,'all');
      const artSize=()=>art.evaluate(el=>[el.clientWidth,el.clientHeight]);
      const expectedArtSize=await artSize();
      assert(await page.locator('.provider #license-details').isVisible());
      const height=async()=>Math.round((await panel.boundingBox()).height);
      const expected=await height();
      const artwork=await art.evaluate(el=>{
        const column=el.parentElement;
        const outline=getComputedStyle(el,'::before');
        return {
          width:el.clientWidth, height:el.clientHeight,
          mask:outline.maskImage, mode:outline.maskMode, color:outline.backgroundImage,
          background:getComputedStyle(column).backgroundImage, border:getComputedStyle(column).borderTopWidth,
          columnHeight:column.clientHeight, listHeight:column.previousElementSibling.clientHeight,
        };
      });
      assert(viewport.height<450 ? artwork.width>=115 && artwork.height>=100 : artwork.width>=250 && artwork.height>=135);
      assert.match(artwork.mask,/music-still-life\.webp/);
      assert.deepEqual(await art.locator('.music-cover-mark path').evaluateAll(paths=>paths.map(path=>path.getAttribute('stroke-width'))),['10','6']);
      assert.equal(artwork.mode,'luminance');
      assert.match(artwork.color,/linear-gradient/);
      assert.equal(artwork.background,'none');
      assert.equal(artwork.border,'0px');
      if (viewport.width>650) assert.equal(artwork.columnHeight,artwork.listHeight);
      assert.equal(await page.locator('#track-story').isVisible(),false);
      await mode('sp').click();
      await page.locator('.queue-track[data-id="'+genshin[0][0]+'"]').click();
      await page.locator('#dock[data-playing]').waitFor();
      assert.equal(await height(),expected);
      assert.equal(await art.isVisible(),false);
      assert.match(await page.locator('#track-story-text').textContent(),/枫丹/);
      const iframe=page.locator('#medium iframe');
      assert(await iframe.evaluate(frame=>frame.clientWidth>=280));
      assert(await page.locator('#track-story').evaluate(el=>
        el.getBoundingClientRect().top >= document.querySelector('#medium').getBoundingClientRect().bottom));
      if (viewport.width===844) {
        const detailsScroll=await page.locator('.provider').evaluate(el=>{
          el.scrollTop=el.scrollHeight;
          return {details:el.scrollTop,panel:el.closest('#panel').scrollTop};
        });
        assert(detailsScroll.details>0 && detailsScroll.panel===0,'The right details column should scroll independently');
      }
      await mode('local').click();
      assert.equal(await height(),expected);
      assert(await art.isVisible());
      assert.deepEqual(await artSize(),expectedArtSize);
      assert.equal(await page.locator('#track-story').isVisible(),false);
      assert(await iframe.evaluate(frame=>frame===window.spotifyProbe.sessions[0].frame && frame.clientWidth>=280));
      assert.equal(await page.locator('#dock[data-playing]').count(),1);
      await mode('favorites').click();
      assert.equal(await height(),expected);
      assert(await art.isVisible());
      assert.deepEqual(await artSize(),expectedArtSize);
      assert.equal(await page.locator('#track-story').isVisible(),false);
      assert(await iframe.evaluate(frame=>frame===window.spotifyProbe.sessions[0].frame));
      await mode('ambient').click();
      assert.equal(await height(),expected);
      assert(await art.isVisible());
      assert(await page.locator('#ambient-note').isVisible());
      assert.match(await page.locator('.provider #license-details').textContent(),/LBEILC.*RhineLabUI.*MIT/);
      assert.equal(await page.locator('.queue #license-details').count(),0);
      assert.deepEqual(await artSize(),expectedArtSize);
      const sizeWithWrappedText=await art.evaluate(el=>{
        const extra=document.createElement('p');
        extra.textContent='Additional soundtrack information. '.repeat(20);
        el.previousElementSibling.append(extra);
        const size=[el.clientWidth,el.clientHeight];
        extra.remove();
        return size;
      });
      assert.deepEqual(sizeWithWrappedText,expectedArtSize);
      assert.equal(await page.locator('#track-story').isVisible(),false);
      assert.equal(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth),true);
      checks.push({viewport,panelHeight:expected});
    } finally {await page.close();}
  }
  report.libraryLayout=checks;
}

async function checkDrawerMotion() {
  for (const reducedMotion of ['no-preference','reduce']) {
    const page=await browser.newPage({viewport:{width:1520,height:800},reducedMotion});
    try {
      await openToolbar(page,'local');
      const finish=selector=>page.locator(selector).evaluate(el=>
        Promise.all(el.getAnimations().map(animation=>animation.finished.catch(()=>{}))));
      await finish('#panel');
      async function toggle(action,selector) {
        const result=await page.evaluate(({action,selector})=>{
          const surface=document.querySelector(selector);
          getComputedStyle(surface).transform;
          document.querySelector('#dock [data-act="'+action+'"]').click();
          const style=getComputedStyle(surface);
          const {left,width}=surface.getBoundingClientRect();
          return {curve:style.transitionTimingFunction,background:style.backgroundColor,
            fullWidth:left===0&&width===innerWidth,moving:surface.getAnimations().some(animation=>animation.transitionProperty==='transform'),inert:surface.inert};
        },{action,selector});
        await finish(selector);
        return result;
      }
      for (const [surface,close,open] of [['#panel','library','library'],['#dock .transport-surface','hide','restore']]) {
        const shutting=await toggle(close,surface);
        if(close==='hide') {
          const {dockHeight,readerBottom,viewportHeight}=await page.evaluate(()=>({
            dockHeight:document.querySelector('#dock').getBoundingClientRect().height,
            readerBottom:document.querySelector('#reading').getBoundingClientRect().bottom,
            viewportHeight:innerHeight,
          }));
          assert.equal(dockHeight,0);
          assert.equal(readerBottom,viewportHeight,'The reading surface should reach the bottom of the page');
        }
        const opening=await toggle(open,surface);
        assert(shutting.fullWidth && opening.fullWidth);
        assert.notEqual(shutting.background,'rgba(0, 0, 0, 0)');
        assert.equal(shutting.background,opening.background);
        assert.equal(shutting.inert,true);
        assert.equal(opening.inert,false);
        assert.equal(shutting.moving,reducedMotion!=='reduce',surface);
        assert.equal(opening.moving,reducedMotion!=='reduce',surface);
        if (reducedMotion!=='reduce') {
          assert.match(shutting.curve,/cubic-bezier\(0.42, 0, 0.82, 0.54\)/);
          assert.match(opening.curve,/cubic-bezier\(0.2, 0.82, 0.26, 1\)/);
        }
      }
      assert(await page.locator('#dock [data-act=start]').isVisible());
      assert(await page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight));
    } finally {await page.close();}
  }
  report.drawerMotion='Music bar and library slide with distinct open/close curves and honor reduced motion';
}

async function checkControls() {
  const page=await browser.newPage({viewport:{width:Number(values.width || 390),height:800}});
  let connections=0;
  const sdkPath='https://open.spotify.com/embed/iframe-api/v1';
  await page.route(sdkPath, route => {
    connections++;
    return route.fulfill({contentType:'text/javascript',body:'('+installTestProvider.toString()+')()'});
  });
  // The lecture launch is a real interaction. Its audio focus hand-off does
  // not need an external video download or an active Google account.
  await page.route('https://www.youtube-nocookie.com/embed/**',route=>route.fulfill({contentType:'text/html',body:''}));
  await page.route('https://www.youtube.com/iframe_api',route=>route.fulfill({contentType:'text/javascript',body:''}));
  const command=name=>page.locator('#dock [data-act="'+name+'"]');
  const panel=page.locator('#panel:not([data-collapsed])');
  const rows=page.locator('.queue-track[data-kind=sp]');
  const filter=page.locator('#filter');
  try {
    const reader=await openToolbar(page);
    const seek=page.locator('#seek');
    const filterLayout=()=>page.locator('.track-discovery').evaluate(row=>{
      const input=row.querySelector('#filter').getBoundingClientRect();
      const login=row.querySelector('#spotify-signin');
      const button=login.getBoundingClientRect();
      return { aligned:Math.abs(input.right-row.getBoundingClientRect().right)<=1,
        nextToLogin:login.hidden || (Math.abs(input.top-button.top)<=1 && input.left>=button.right) };
    });
    assert.deepEqual(await filterLayout(),{aligned:true,nextToLogin:true});
    await page.locator('[data-collection=local]').click();
    assert.deepEqual(await filterLayout(),{aligned:true,nextToLogin:true});
    assert.equal(await page.locator('#spotify-signin').isVisible(),false);
    await page.locator('[data-collection=sp]').click();
    await reader.locator('#reader-start').click();
    assert.equal(await panel.isVisible(),false);
    assert.equal(await command('library').getAttribute('aria-expanded'),'false');
    assert(await seek.isVisible() && await seek.isDisabled());
    await command('library').click();
    assert.equal(connections,0,'Spotify contacted before a track was requested');
    const login=page.locator('#spotify-signin');
    const loginURL='https://accounts.spotify.com/login';
    assert.equal(await login.getAttribute('href'),loginURL);
    assert.equal(await login.getAttribute('target'),'_blank');
    assert.match(await login.getAttribute('rel'),/\bnoreferrer\b/);
    await page.context().route(loginURL,route=>route.fulfill({body:'<title>Spotify Login</title>',contentType:'text/html'}));
    const readerURL=page.url();
    const [loginTab]=await Promise.all([page.waitForEvent('popup'),login.click()]);
    await loginTab.waitForURL(loginURL);
    await loginTab.close();
    assert.equal(page.url(),readerURL,'Spotify login replaced the reading page');
    assert.equal(connections,0,'opening Spotify login started the embedded player');
    const count=await rows.count();
    if (values.tracks) assert.equal(count,Number(values.tracks),'unexpected track count');
    assert.equal(await rows.first().locator('small').innerText(),'01','Spotify should have its own numbering');
    assert.equal(Number(await rows.last().locator('small').innerText()),count);
    const selected=rows.filter({hasText:'Dirtmouth'});
    await filter.fill('Dirtmouth');
    assert.equal(await page.locator('.queue-track:visible').count(),1);
    await filter.fill('no-such-game-for-this-test');
    assert.equal(await page.locator('.queue-track:visible').count(),0);
    assert(await page.locator('#empty').isVisible());
    await filter.fill('Christopher Larkin');
    assert(await selected.isVisible());
    await selected.click();
    await page.waitForFunction(()=>document.querySelector('#dock').hasAttribute('data-playing'));
    assert.equal(connections,1);
    const id=await selected.getAttribute('data-id');
    assert.equal(await page.locator('#source').getAttribute('href'),'https://open.spotify.com/track/'+id);
    assert.equal(await page.locator('#now').innerText(),'Dirtmouth');
    assert(await page.locator('#dock #music-volume').isVisible());
    assert(await page.locator('#dock #music-repeat').isVisible());
    assert.match(await page.locator('#dock #music-volume').getAttribute('aria-label'),/预设和背景音乐/);
    assert.equal(await page.locator('#music-preferences-scope').count(),0);
    await page.locator('#dock #music-volume').fill('28');
    await setRepeat(page.locator('#dock #music-repeat'),'one');
    assert(await panel.isVisible(),'Controls within the music bar closed the track library');
    assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('GameDevXLib:rhine-settings:v1')).musicVolume),.28);
    assert.match(await page.locator('#spotify-availability').textContent(),/可顺序播放或循环/);
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#time').innerText(),'0:17');
    assert.equal(await page.locator('#duration').innerText(),'2:22');
    await page.locator('#seek').focus();
    await page.keyboard.press('End');
    assert(await page.evaluate(()=>window.spotifyProbe.sessions.at(-1).commands.includes('seek:142')),'visible progress control must support keyboard seeking');
    await page.evaluate(()=>window.spotifyProbe.sessions.at(-1).update(false,43000));
    const spotifyFrame=page.locator('#medium iframe');
    await spotifyFrame.evaluate(frame=>{frame.dataset.identity='original';});
    await command('start').click();
    assert.equal(await page.locator('#dock[data-playing]').count(),0);
    await command('start').click();
    assert.equal(await page.locator('#dock[data-playing]').count(),1);
    assert.equal(await page.locator('#time').innerText(),'0:43','resume must keep the position');
    assert.equal(await page.evaluate(()=>window.spotifyProbe.sessions[0].commands.at(-1)),'resume');
    await command('start').click();
    await page.evaluate(()=>{window.spotifyProbe.resetOnResume=true;});
    await command('start').click();
    assert.equal(await page.locator('#time').innerText(),'0:43','a provider reset should restore the last position');
    assert.equal(await page.evaluate(()=>window.spotifyProbe.sessions[0].commands.at(-1)),'seek:43');
    await page.evaluate(()=>{window.spotifyProbe.resetOnResume=false;});
    await command('next').click();
    const otherUri=await page.evaluate(()=>window.spotifyProbe.sessions[0].uri);
    await command('previous').click();
    assert.equal(await page.locator('#now').innerText(),'Dirtmouth');
    assert.equal(await page.evaluate(()=>window.spotifyProbe.sessions.length),1);
    assert.equal(await spotifyFrame.getAttribute('data-identity'),'original');
    await page.evaluate(uri=>window.spotifyProbe.sessions[0].update(true,40000,false,uri),otherUri);
    assert.equal(await page.locator('#time').innerText(),'0:17','stale track changed current time');
    assert.equal(await panel.isVisible(),false);
    assert(await page.locator('#panel').evaluate(el=>el.inert&&getComputedStyle(el).display!=='none'));
    await command('hide').click();
    assert(await command('restore').isVisible());
    assert.equal(await page.locator('#dock[data-playing]').count(),1);
    await command('restore').click();
    assert(await command('start').isVisible());
    await reader.locator('.global-header nav a[href$="/library/"]').click();
    const libraryUrl=new URL('library/',base).href;
    await page.waitForURL(libraryUrl);
    await page.waitForFunction(url=>document.querySelector('#reading').contentWindow.location.href===url,libraryUrl);
    await reader.locator('main').first().waitFor();
    assert.equal(await page.locator('#medium iframe').getAttribute('data-identity'),'original');
    if (values.bilingual) {
      for (const [language,path] of [['en','en/library/'],['zh-CN','library/']]) {
        await reader.locator('a[data-language-switch][hreflang="'+language+'"]').click();
        await page.waitForURL(new URL(path,base).href);
        await reader.locator('html[lang="'+language+'"]').waitFor({state:'attached'});
        await page.waitForFunction(lang=>document.documentElement.lang===lang,language);
        await page.waitForFunction(lang=>{
          const next=document.querySelector('#dock [data-act="next"]').getAttribute('aria-label');
          const search=document.querySelector('#filter').getAttribute('placeholder');
          const isEnglish=lang==='en';
          return [next,search].every(value=>value && /[\u3400-\u9fff]/u.test(value)!==isEnglish);
        },language);
        assert.equal(await page.locator('#medium iframe').getAttribute('data-identity'),'original');
        assert.equal(await page.locator('#dock[data-playing]').count(),1);
      }
      report.language='zh-CN → en → zh-CN; same playing iframe';
    }
    // Navigate using an article link in page content so the shell intercepts
    // it as it does on real reading pages.
    await reader.locator('.global-header nav a[href$="/gdc/"]').click();
    await page.waitForURL(new URL('gdc/',base).href);
    await reader.locator('a[href$="/'+article+'"]').first().click();
    await page.waitForURL(new URL(article,base).href);
    await reader.locator('.screening summary').waitFor();
    assert.equal(await page.locator('#medium iframe').getAttribute('data-identity'),'original');
    await page.evaluate(()=>history.back());
    await page.waitForURL(new URL('gdc/',base).href);
    await page.waitForFunction(expected => {
      const frame = document.querySelector('#reading');
      return frame.contentWindow.location.href === expected && frame.contentDocument.readyState === 'complete';
    }, new URL('gdc/',base).href);
    await page.evaluate(()=>history.forward());
    await page.waitForURL(new URL(article,base).href);
    assert.equal(await page.locator('#medium iframe').getAttribute('data-identity'),'original');
    await reader.locator('.screening summary').waitFor();
    // Reverse a history navigation before its document arrives. The URL bar,
    // reader and existing music iframe must agree after the outstanding load.
    const archiveUrl = new URL('gdc/',base).href;
    let holdRequest;
    const pendingRequest = new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('history navigation never requested the archive')), 10000);
      holdRequest = route => { clearTimeout(timer); resolve(route); };
    });
    await page.route(archiveUrl, route => holdRequest(route), {times:1});
    await page.evaluate(() => {
      const frame = document.querySelector('#reading');
      window.rapidReaderLoads = [];
      frame.addEventListener('load', () => window.rapidReaderLoads.push(frame.contentWindow.location.href));
      history.back();
    });
    await page.waitForURL(archiveUrl);
    const blockedArchive = await pendingRequest;
    await page.evaluate(() => history.forward());
    const articleUrl = new URL(article,base).href;
    await page.waitForURL(articleUrl);
    await blockedArchive.continue().catch(() => {}); // Expected if the browser cancelled the outdated request.
    await page.waitForFunction(expected => window.rapidReaderLoads.includes(expected) &&
      document.querySelector('#reading').contentWindow.location.href === expected && location.href === expected, articleUrl);
    assert.equal(await page.locator('#medium iframe').getAttribute('data-identity'),'original');
    await reader.locator('.screening summary').click();
    await reader.locator('.screening button[data-video]').click();
    await page.waitForFunction(()=>window.spotifyProbe.sessions.at(-1).commands.includes('pause'));
    assert.equal(await page.locator('#dock[data-playing]').count(),0);
    assert.equal(await page.evaluate(()=>window.spotifyProbe.sessions.length),1);
    // Release a late ready event after a lecture takes focus.
    await reader.locator('.screening summary').click();
    await page.evaluate(()=>{window.spotifyProbe.holdReady=true;});
    const priorPlays=await page.evaluate(()=>window.spotifyProbe.sessions[0].commands.filter(value=>value==='play').length);
    await command('next').click();
    assert.equal(await spotifyFrame.getAttribute('data-identity'),'original');
    assert(await seek.isVisible() && await seek.isDisabled());
    assert.equal(await seek.inputValue(),'0');
    assert.equal(await page.locator('#time').textContent(),'0:00');
    assert.equal(await page.locator('#duration').textContent(),'—');
    await reader.locator('.screening summary').click();
    await reader.locator('.screening button[data-video]').click();
    await page.waitForFunction(()=>window.spotifyProbe.sessions.at(-1).commands.at(-1)==='pause');
    await page.evaluate(()=>window.spotifyProbe.sessions.at(-1).emit('ready'));
    assert.equal(await page.evaluate(()=>window.spotifyProbe.sessions[0].commands.filter(value=>value==='play').length),
      priorPlays,'late ready resumed music after lecture launch');
    assert.equal(connections,1);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    report.controls={count,search:true,seek:true,previousNext:true,hideRestore:true,samePlayerAcrossPages:true,rapidHistory:true,lecturePaused:true};
  } finally {await page.close();}
}

async function checkOpenTracks() {
  const page=await browser.newPage({viewport:{width:Number(values.width || 390),height:800}});
  const mediaRequests=[];
  page.on('request',request=>{
    const url=new URL(request.url());
    if(url.pathname.includes('/soundtracks/'))mediaRequests.push(url);
  });
  let spotifyRequests=0;
  await page.route('https://open.spotify.com/**',route=>{spotifyRequests++;return route.abort();});
  await page.route('https://www.youtube-nocookie.com/embed/**',route=>route.fulfill({contentType:'text/html',body:''}));
  await page.route('https://www.youtube.com/iframe_api',route=>route.fulfill({contentType:'text/javascript',body:''}));
  try {
    const reader=await openToolbar(page,'local');
    const rows=page.locator('.queue-track[data-kind=local]');
    assert(await rows.count()>=60,'The preset library should have at least 60 full recordings');
    assert.equal(await rows.first().locator('small').innerText(),'01');
    assert.equal(await page.locator('[data-collection=local]').innerText(),'预设音乐');
    assert(!await page.locator('#spotify-signin').isVisible());
    assert.equal(mediaRequests.length,0,'media must wait for a track selection');
    const library=await rows.evaluateAll(items=>items.map(row=>({
      url:row.dataset.audio,license:row.dataset.license,source:row.dataset.source,
    })));
    await Promise.all(library.map(async track=>{
      assert.match(track.license,/^CC(?:0 1\.0| BY 4\.0| BY-SA [34]\.0)$/);
      assert.match(track.source,/^https:\/\//);
      assert(new URL(track.url,base).pathname.startsWith(base.pathname+'soundtracks/'));
      const response=await page.request.head(new URL(track.url,base).href);
      assert.equal(response.status(),200,track.url);
      assert.match(response.headers()['content-type'],/^audio\/(?:mpeg|mp3)\b/);
    }));
    await page.locator('#filter').fill('Highland Mist');
    const selected=page.locator('.queue-track:visible');
    assert.equal(await selected.count(),1);
    await selected.click();
    await page.waitForFunction(()=>{
      const audio=document.querySelector('#medium audio');
      return audio?.duration>45 && !audio.paused && audio.currentTime>0;
    });
    assert.equal(await page.locator('#track-license').innerText(),'CC BY-SA 3.0');
    assert.equal(await page.locator('#credit').innerText(),'Omri Lahav, Shir-Ran Yinon / Wildfire Games');
    const prefs=page.locator('#dock .transport-preferences');
    assert(await prefs.isVisible());
    const controls=await prefs.evaluate(el=>{
      const seek=el.querySelector('#music-volume').getBoundingClientRect();
      const repeat=el.querySelector('#music-repeat').getBoundingClientRect();
      const play=el.closest('.transport').querySelector('[data-act=start]').getBoundingClientRect();
      const center=box=>box.top+box.height/2;
      return {
        slider:seek.width,
        alignment:Math.max(Math.abs(center(seek)-center(play)),Math.abs(center(repeat)-center(play))),
        overflow:document.documentElement.scrollWidth>innerWidth,
      };
    });
    assert(controls.slider>=40 && controls.slider<=90);
    assert(controls.alignment<=3 && !controls.overflow,'The controls must share the playback row');
    await page.locator('#music-volume').fill('24');
    assert.equal(await page.locator('#music-level').textContent(),'24%');
    assert.equal(await page.locator('#medium audio').evaluate(audio=>audio.volume),.24);
    await page.locator('#dock [data-act=library]').click();
    await reader.locator('.settings-open').click();
    const readerSettings=reader.locator('#page-settings');
    await readerSettings.locator('[data-volume=musicVolume]').fill('26');
    await page.waitForFunction(()=>document.querySelector('#music-volume').value==='26' &&
      document.querySelector('#medium audio').volume===.26 && !document.querySelector('#medium audio').paused);
    await readerSettings.getByRole('button',{name:'关闭设置',exact:true}).click();
    await page.locator('#music-volume').fill('0');
    assert(await page.locator('#medium audio').evaluate(audio=>audio.muted));
    await page.locator('#music-volume').fill('24');
    assert(!await page.locator('#medium audio').evaluate(audio=>audio.muted));
    const repeat=page.locator('#music-repeat');
    await setRepeat(repeat,'one');
    assert(await page.locator('#medium audio').evaluate(audio=>audio.loop));
    await page.locator('#medium audio').evaluate(audio=>{audio.currentTime=audio.duration-.2;});
    await page.waitForFunction(()=>{
      const audio=document.querySelector('#medium audio');
      return audio.src.endsWith('/0ad-highland-mist.mp3') && audio.currentTime>0 && audio.currentTime<3 && !audio.paused;
    });
    await setRepeat(repeat,'all');
    await page.locator('#seek').evaluate(slider=>{
      slider.value='40';
      slider.dispatchEvent(new Event('input'));
      slider.dispatchEvent(new Event('change'));
    });
    await page.waitForFunction(()=>document.querySelector('#medium audio').currentTime>40.05);
    await page.locator('#medium audio').evaluate(audio=>{audio.dataset.identity='original';});
    await page.locator('#dock [data-act=hide]').click();
    const libraryUrl=new URL('library/',base).href;
    let releaseAsset;
    if (values.bilingual) {
      // Hold an asset so the reader can be used before its load event fires.
      const pendingAsset=new Promise(resolve=>{releaseAsset=resolve;});
      const slowAsset=new URL('hold-reader-load.gif',base).href;
      await page.route(slowAsset,async route=>{
        await pendingAsset;
        await route.fulfill({status:204}).catch(()=>{}); // The language switch may cancel it.
      });
      await page.route(libraryUrl,async route=>{
        const response=await route.fetch();
        const html=(await response.text()).replace('</body>','<img alt="" src="'+slowAsset+'"></body>');
        await route.fulfill({response,body:html});
      },{times:1});
    }
    await reader.locator('.global-header nav a[href$="/library/"]').click();
    await page.waitForURL(libraryUrl);
    await page.waitForFunction(url=>document.querySelector('#reading').contentWindow.location.href===url,libraryUrl);
    await reader.locator('main').first().waitFor();
    if (values.bilingual) {
      assert.notEqual(await page.locator('#reading').evaluate(frame=>frame.contentDocument.readyState),'complete');
      try {
        await reader.locator('a[data-language-switch][hreflang=en]').click();
        await page.waitForURL(new URL('en/library/',base).href,{waitUntil:'commit'});
      } finally {
        releaseAsset();
      }
      await page.waitForFunction(()=>document.documentElement.lang==='en');
      assert.equal(await page.locator('#provider-name').textContent(),'Preset music');
      assert.equal(await page.locator('[data-collection=local]').textContent(),'Preset music');
      await reader.locator('a[data-language-switch][hreflang=zh-CN]').click();
      await page.waitForURL(new URL('library/',base).href);
      await page.waitForFunction(()=>document.documentElement.lang==='zh-CN');
    }
    assert.equal(await page.locator('#medium audio').getAttribute('data-identity'),'original');
    assert(await page.locator('#medium audio').evaluate(audio=>!audio.paused && audio.currentTime>40));
    await page.evaluate(steps=>history.go(steps),values.bilingual?-3:-1);
    await page.waitForURL(new URL(article,base).href);
    await reader.locator('.screening summary').click();
    await reader.locator('.screening button[data-video]').click();
    await page.waitForFunction(()=>document.querySelector('#medium audio').paused);
    assert.equal(await page.locator('#dock[data-playing]').count(),0);
    await page.locator('#dock [data-act=restore]').click();
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.locator('#dock [data-act=start]').click();
    await page.waitForFunction(()=>!document.querySelector('#medium audio').paused);
    await page.locator('#medium audio').evaluate(audio=>{audio.currentTime=audio.duration-.15;});
    await page.waitForFunction(()=>{
      const audio=document.querySelector('#medium audio');
      return audio?.src.endsWith('/tmw-birdsong.mp3') && !audio.paused && audio.currentTime>0;
    });
    assert.equal(await page.locator('#medium audio').evaluate(audio=>audio.volume),.24);
    await page.locator('#dock [data-act=library]').click();
    await page.locator('#filter').fill('Sail Away');
    await page.locator('.queue-track:visible').click();
    await page.waitForFunction(()=>{
      const audio=document.querySelector('#medium audio');
      return audio.src.endsWith('/tmw-sail-away.mp3') && !audio.paused && Number.isFinite(audio.duration);
    });
    await setRepeat(repeat,'sequence');
    await page.locator('#medium audio').evaluate(audio=>{audio.currentTime=audio.duration-.15;});
    await page.waitForFunction(()=>document.querySelector('#medium audio').ended);
    assert.equal(await page.locator('#dock[data-playing]').count(),0);
    assert.match(await page.locator('#medium audio').getAttribute('src'),/tmw-sail-away\.mp3$/);
    const settings=new URL('music/?transport=options',base);
    await page.goto(settings.href);
    assert.equal(await repeatMode(repeat),'sequence');
    assert.equal(await page.locator('#music-volume').inputValue(),'24');
    assert.equal(spotifyRequests,0,'native playback contacted Spotify');
    report.openTracks={count:library.length,seekPastPreview:true,keptAcrossNavigation:true,lecturePaused:true,autoAdvance:true,repeatTrack:true,sequenceEnds:true,volumePersists:true};
  } finally {await page.close();}
}

async function checkVolumeFallback() {
  const page=await browser.newPage();
  try {
    await page.addInitScript(()=>{
      Object.defineProperty(HTMLMediaElement.prototype,'volume',{configurable:true,get(){return 1;},set(){}});
      const create=AudioContext.prototype.createGain;
      AudioContext.prototype.createGain=function(){
        const node=create.call(this);
        window.lastReadingGain=node.gain;
        return node;
      };
    });
    await openToolbar(page,'local');
    await page.locator('.queue-track[data-kind=local]').first().click();
    await page.locator('#music-volume').fill('32');
    await page.waitForFunction(()=>Math.abs((window.lastReadingGain?.value??0)-.32)<.001);
    assert.equal(await page.locator('#music-level').innerText(),'32%');
    report.volumeFallback='Web Audio gain responds when element volume is reserved for the device';
  } finally {await page.close();}
}

async function checkSpotifyDiscovery() {
  const page=await browser.newPage({viewport:{width:Number(values.width||390),height:800}});
  const id='1rsLKbLiV95S7Dl0AFbdgH';
  const heading='Hades OST';
  const canonical='https://open.spotify.com/playlist/'+id;
  const signedLink='https://open.spotify.com/intl-en/playlist/'+id+'?si=ignored';
  const loader='https://open.spotify.com/embed/iframe-api/v1';
  let sdkCalls=0;
  await page.route(loader,route=>{
    sdkCalls++;
    return route.fulfill({body:'('+installTestProvider.toString()+')()',contentType:'text/javascript'});
  });
  await page.route('https://open.spotify.com/oembed?**',route=>{
    const requested=new URL(route.request().url()).searchParams.get('url');
    assert.equal(requested,canonical);
    return route.fulfill({json:{title:heading},headers:{'access-control-allow-origin':'*'}});
  });
  try {
    const reader=await openToolbar(page);
    const filter=page.locator('#filter');
    await filter.fill('Outer Wilds Timber Hearth');
    assert.equal(await page.locator('.queue-tracks .queue-track:visible').count(),1);
    const search=page.locator('#spotify-search');
    assert.equal(decodeURIComponent(new URL(await search.getAttribute('href')).pathname),'/search/Outer Wilds Timber Hearth');
    assert.equal(await search.getAttribute('target'),'_blank');
    assert.equal(sdkCalls,0);
    const tools=page.locator('#spotify-link-tools');
    await tools.locator('summary').click();
    const field=page.locator('#spotify-link');
    await field.fill('https://open.spotify.com.invalid/playlist/'+id);
    await page.locator('#spotify-load').click();
    assert.equal(await field.getAttribute('aria-invalid'),'true');
    assert(await page.locator('#spotify-link-status').isVisible());
    assert.equal(sdkCalls,0);
    await field.fill(signedLink);
    await page.locator('#spotify-load').click();
    await page.waitForFunction(title=>document.querySelector('#now').textContent===title,heading);
    assert.equal(await page.locator('#source').getAttribute('href'),canonical);
    assert.equal(await page.locator('#spotify-imported').getAttribute('aria-current'),'true');
    assert.equal(await page.locator('#spotify-link-tools').getAttribute('open'),null);
    assert(await page.locator('#dock [data-act=previous]').isDisabled());
    assert(await page.locator('#dock #music-repeat').isDisabled());
    assert.equal(await page.evaluate(()=>window.spotifyProbe.sessions.at(-1).uri),'spotify:playlist:'+id);
    assert.equal(await page.evaluate(()=>sessionStorage.getItem('gdx-spotify-link')),'spotify:playlist:'+id);
    const frame=page.locator('#medium iframe');
    assert.equal(await frame.evaluate(el=>getComputedStyle(el).clipPath),'inset(0px round 12px)');
    assert.equal(await frame.evaluate(el=>getComputedStyle(el).borderTopLeftRadius),'12px');
    await frame.evaluate(el=>{el.dataset.testIdentity='spotify-playlist';});
    await reader.locator('.global-header nav a[href$="/library/"]').click();
    await page.waitForURL(new URL('library/',base).href);
    assert.equal(await frame.getAttribute('data-test-identity'),'spotify-playlist');
    assert.equal(await page.locator('#dock[data-playing]').count(),1);
    assert.equal(sdkCalls,1);
    report.spotifyDiscovery={catalogFilter:true,globalSearch:true,playlist:true,safeLinkParsing:true,cornersClipped:true,samePlayerAcrossPages:true};
  } finally {await page.close();}
}

async function checkSpotifyQueue() {
  const page=await browser.newPage({viewport:{width:Number(values.width||390),height:800}});
  await page.route('https://open.spotify.com/embed/iframe-api/v1',route=>route.fulfill({
    contentType:'text/javascript',body:'('+installTestProvider.toString()+')()',
  }));
  try {
    await openToolbar(page);
    const rows=page.locator('.queue-tracks .queue-track[data-kind=sp]');
    const games=await rows.evaluateAll(items=>items.map(row=>row.dataset.game));
    const counts=new Map();
    for (const game of games) counts.set(game,(counts.get(game) || 0)+1);
    assert(games.length>=200 && [...counts.values()].every(count=>count===3));
    const repeat=page.locator('#music-repeat');
    const command=name=>page.locator('#dock [data-act="'+name+'"]');
    const start=async row=>{
      const title=await row.locator('strong').textContent();
      await row.click();
      await expectTitle(title);
    };
    const expectTitle=title=>page.waitForFunction(value=>
      document.querySelector('#now').textContent===value &&
      document.querySelector('#dock').hasAttribute('data-playing'), title);
    const finish=clearPosition=>page.evaluate(reset=>{
      const current=window.spotifyProbe.sessions.at(-1);
      if (reset) current.update(false, 141200);
      current.update(true, reset ? 0 : 142000);
    },clearPosition);

    await start(rows.first());
    await setRepeat(repeat,'sequence');
    await command('library').click();
    assert.equal(await command('library').getAttribute('aria-expanded'),'false');
    await page.locator('#medium iframe').evaluate(frame=>{frame.dataset.identity='queue';});
    const endUpdate=()=>page.evaluate(()=>window.spotifyProbe.sessions.at(-1).update(false,142000));
    await endUpdate();
    assert.equal(await page.locator('#now').textContent(),await rows.first().locator('strong').textContent());
    await endUpdate();
    await expectTitle(await rows.nth(1).locator('strong').textContent());
    assert.equal(await command('library').getAttribute('aria-expanded'),'false');
    assert.equal(await page.locator('#medium iframe').getAttribute('data-identity'),'queue');

    const before=await page.evaluate(()=>window.spotifyProbe.sessions.length);
    await setRepeat(repeat,'one');
    await finish(true);
    await page.waitForFunction(()=>window.spotifyProbe.sessions.at(-1).commands.includes('restart') &&
      document.querySelector('#dock').hasAttribute('data-playing'));
    assert.equal(await page.evaluate(()=>window.spotifyProbe.sessions.length),before);

    await command('library').click();
    await setRepeat(repeat,'all');
    await start(rows.last());
    await finish(true);
    await expectTitle(await rows.first().locator('strong').textContent());

    await start(rows.last());
    await setRepeat(repeat,'sequence');
    await finish(false);
    assert.equal(await page.locator('#dock[data-playing]').count(),0);
    assert.equal(await page.locator('#now').textContent(),await rows.last().getAttribute('data-title'));

    await start(rows.first());
    const count=await page.evaluate(()=>window.spotifyProbe.sessions[0].commands.filter(value=>value.startsWith('load:')).length);
    await command('start').click();
    await finish(false);
    assert.equal(await page.evaluate(()=>window.spotifyProbe.sessions[0].commands.filter(value=>value.startsWith('load:')).length),
      count,'manual pause advanced the queue');
    await page.evaluate(()=>{window.spotifyProbe.blockPlay=true;});
    const [last,title]=genshin[2];
    await page.locator('#filter').fill(title);
    await page.locator('.queue-tracks [data-id="'+last+'"]').click();
    await page.locator('#spotify-retry').waitFor();
    assert(await page.locator('#spotify-album-fallback').isVisible());
    assert.equal(await page.locator('#spotify-album').getAttribute('href'),'https://open.spotify.com/album/6dVnUylpLJtPnJiHqXYyHu');
    assert.equal(await page.locator('#source').getAttribute('href'),'https://open.spotify.com/track/'+last);
    await page.evaluate(()=>{window.spotifyProbe.blockPlay=false;});
    await page.locator('#spotify-retry').click();
    await expectTitle(title);
    report.spotifyQueue={inOrder:true, collapsedAutoplay:true, sameCard:true, endOfList:true, wrap:true, repeatOne:true, manualPause:true, trackRetry:true};
  } finally {await page.close();}
}

async function checkFavorites() {
  const page=await browser.newPage({viewport:{width:Number(values.width||390),height:800}});
  await page.route('https://open.spotify.com/embed/iframe-api/v1',route=>route.fulfill({
    contentType:'text/javascript',body:'('+installTestProvider.toString()+')()',
  }));
  try {
    await openToolbar(page,'local');
    const repeat=page.locator('#music-repeat');
    const play=page.locator('#dock [data-act=start]');
    const collection=name=>page.locator('[data-collection="'+name+'"]');
    const favorite=id=>page.locator('.queue-entry:has([data-id="'+id+'"]) .track-favorite');
    const preset='tsmn-somber-piano', [spotify,spotifyTitle]=genshin[0];
    const expectPlaying=title=>page.waitForFunction(value=>
      document.querySelector('#now').textContent===value && document.querySelector('#dock').hasAttribute('data-playing'),title);
    await setRepeat(repeat,'favorites');
    await play.click();
    assert.match(await page.locator('#empty').innerText(),/还没有收藏曲目/);
    await collection('local').click();
    await favorite(preset).click();
    assert.equal(await favorite(preset).getAttribute('aria-pressed'),'true');
    assert.notEqual(await favorite(preset).locator('svg').evaluate(icon=>getComputedStyle(icon).fill),'none');
    assert.equal(await page.locator('#medium audio').count(),0,'Starring a track must not start it');
    await collection('sp').click();
    await favorite(spotify).press('Space');
    assert.equal(await favorite(spotify).getAttribute('aria-pressed'),'true');
    await collection('favorites').click();
    assert.equal(await page.locator('.queue-track:visible').count(),2);
    await page.locator('.queue-track[data-id="'+preset+'"]').click();
    await expectPlaying('Somber Piano Composition 2');
    assert(await page.locator('.music-gramophone').isVisible());
    assert.equal(await page.locator('#track-story').isVisible(),false);
    await page.waitForFunction(()=>Number.isFinite(document.querySelector('#medium audio')?.duration));
    await page.locator('#medium audio').evaluate(audio=>{audio.currentTime=audio.duration-.15;});
    await expectPlaying(spotifyTitle);
    assert.equal(await page.locator('.music-gramophone').isVisible(),false);
    assert(await page.locator('#medium iframe').isVisible());
    assert.match(await page.locator('#track-story-meta').textContent(),/轻涟/);
    await page.evaluate(()=>window.spotifyProbe.sessions.at(-1).update(true,142000));
    await expectPlaying('Somber Piano Composition 2');
    await page.locator('#dock [data-act=previous]').click();
    await expectPlaying(spotifyTitle);
    await favorite(spotify).click();
    assert.equal(await page.locator('.queue-track:visible').count(),1);
    assert(await page.locator('.music-gramophone').isVisible());
    assert.equal(await page.locator('#track-story').isVisible(),false);
    await page.evaluate(()=>window.spotifyProbe.sessions.at(-1).update(true,142000));
    await expectPlaying('Somber Piano Composition 2');
    await page.waitForFunction(()=>Number.isFinite(document.querySelector('#medium audio')?.duration));
    await page.locator('#medium audio').evaluate(audio=>{
      audio.dataset.singleFavorite='yes';
      audio.currentTime=audio.duration-.15;
    });
    await page.waitForFunction(()=>{
      const audio=document.querySelector('#medium audio');
      return !audio.paused && audio.currentTime>0 && audio.currentTime<3;
    });
    assert.equal(await page.locator('#medium audio').getAttribute('data-single-favorite'),'yes');
    await openToolbar(page,'local');
    assert.equal(await repeatMode(repeat),'favorites');
    assert.equal(await favorite(preset).getAttribute('aria-pressed'),'true');
    await collection('favorites').click();
    assert.equal(await page.locator('.queue-track:visible').count(),1);
    report.favorites={stored:true,keyboard:true,presetToSpotify:true,spotifyToPreset:true,removedTrackSkipped:true,singleTrackLoops:true};
  } finally {await page.close();}
}

async function checkInlineArchive() {
  const page=await browser.newPage({viewport:{width:1280,height:720}});
  await page.route('https://open.spotify.com/embed/iframe-api/v1',route=>route.fulfill({
    contentType:'text/javascript',body:'('+installTestProvider.toString()+')()',
  }));
  const requests=[];
  page.on('request',request=>{
    if (request.resourceType()==='document' && request.frame()===page.mainFrame()) requests.push(request.url());
  });
  await page.addInitScript(()=>{
    window.archiveProbe={prewarm:0, loopStarts:0, loopStops:0};
    const start=AudioBufferSourceNode.prototype.start;
    const stop=AudioBufferSourceNode.prototype.stop;
    AudioBufferSourceNode.prototype.start=function(...args) {
      if (this.loop) window.archiveProbe.loopStarts++;
      return start.apply(this,args);
    };
    AudioBufferSourceNode.prototype.stop=function(...args) {
      if (this.loop) window.archiveProbe.loopStops++;
      return stop.apply(this,args);
    };
    addEventListener('gdx-rhine-prewarmed',()=>{ window.archiveProbe.prewarm=performance.now(); });
  });
  try {
    await page.goto(new URL('?mode=3d',base).href,{waitUntil:'domcontentloaded'});
    await page.locator('.entry-start').hover();
    await page.waitForFunction(()=>document.querySelector('link[data-cassette-preload]'),null,{timeout:15000});
    assert.equal(await page.locator('#three-scene canvas').count(),0);
    await page.locator('.entry-start').click();
    await page.waitForFunction(()=>window.rhine?.stats()?.audio?.tracks===3,null,{timeout:30000});
    await page.locator('[data-action=skip]:visible').first().click();
    await page.waitForFunction(()=>window.rhine.stats().mode==='archive');
    await page.evaluate(()=>{
      window.archiveProbe.canvas=document.querySelector('#three-scene canvas');
    });
    assert(await page.evaluate(()=>window.archiveProbe.prewarm>0),'the renderer was not warmed before the scene became interactive');

    const launcher=page.locator('.music-launcher');
    assert(await launcher.locator('#seek').isVisible() && await launcher.locator('#seek').isDisabled());
    await page.locator('.read-file').click();
    await page.waitForFunction(()=>window.rhine.stats().mode==='detail');
    const quickViewAudio=await page.evaluate(()=>{
      const {scene,tracks}=window.rhine.stats().audio;
      return {scene,tracks,loopStarts:window.archiveProbe.loopStarts};
    });
    assert.deepEqual(quickViewAudio,{scene:'archive',tracks:3,loopStarts:3});
    await page.keyboard.press('Escape');
    await page.waitForFunction(()=>window.rhine.stats().mode==='archive');
    assert.equal(await page.evaluate(()=>window.archiveProbe.loopStarts),3);

    const full=page.locator('#record-full');
    const firstArticle=new URL(await full.getAttribute('href'),base).href;
    let finishArticle;
    const slowArticle=new Promise(resolve=>{finishArticle=resolve;});
    await page.route(firstArticle,async route=>{
      await slowArticle;
      await route.continue();
    });
    try {
      await full.click({noWaitAfter:true});
      await page.locator('#reading.inline-reader').waitFor({timeout:7000});
      await page.waitForURL(firstArticle,{waitUntil:'commit'});
      assert.equal(requests.length,1,'First article should preserve the top-level document');
      assert.equal(await page.evaluate(()=>window.archiveProbe.loopStops),0,'The default stems stopped before the article loaded');
    } finally {finishArticle();}
    const articleFrame=page.frameLocator('#reading');
    await articleFrame.locator('article.reader').waitFor();
    await articleFrame.locator('.annotations-toggle').waitFor();
    assert.equal(await page.evaluate(()=>window.rhine.stats().audio.tracks),3);
    assert.deepEqual(await page.evaluate(()=>[window.archiveProbe.loopStarts,window.archiveProbe.loopStops]),[3,0]);
    assert.equal(await page.locator('#now').textContent(),'默认背景音乐');
    await page.locator('#dock[data-playing]').waitFor();
    await articleFrame.locator('.settings-open').click();
    const theme=articleFrame.locator('#page-settings');
    await theme.getByRole('button',{name:'浅色',exact:true}).click();
    await page.waitForFunction(()=>document.documentElement.dataset.siteTheme==='light');
    assert.equal(await page.locator('#dock .transport-surface').evaluate(node=>getComputedStyle(node).backgroundColor),'rgb(255, 253, 248)');
    await theme.locator('[data-volume=musicVolume]').fill('27');
    await page.waitForFunction(()=>document.querySelector('#music-volume').value === '27' &&
      window.rhine.stats().audio.preferences.musicVolume === .27);
    await theme.locator('[data-volume=soundVolume]').fill('19');
    await page.waitForFunction(()=>window.rhine.stats().audio.preferences.soundVolume === .19);
    await theme.locator('[data-preset=reduced]').click();
    await page.waitForFunction(()=>window.rhine.stats().motion.preset === 'reduced');
    assert.equal(await page.locator('#dock .groove').evaluate(node=>getComputedStyle(node).animationName),'none');
    await theme.locator('[data-preset=full]').click();
    await page.waitForFunction(()=>window.rhine.stats().motion.preset === 'full');
    await theme.getByRole('button',{name:'深色',exact:true}).click();
    await page.waitForFunction(()=>document.documentElement.dataset.siteTheme==='dark');
    await theme.getByRole('button',{name:'关闭设置',exact:true}).click();
    assert.deepEqual(await page.evaluate(()=>[window.archiveProbe.loopStarts,window.archiveProbe.loopStops]),[3,0]);

    // Video launch must pause even the inherited default track. Resume on the same engine.
    const video=articleFrame.locator('.screening summary');
    if (await video.count()) {
      await page.route('https://www.youtube-nocookie.com/**',route=>route.fulfill({body:'<title>QA screening</title>',contentType:'text/html'}));
      await video.click();
      await articleFrame.locator('button[data-video]').click();
      await page.locator('#dock[data-playing]').waitFor({state:'hidden'});
      assert.equal(await page.evaluate(()=>window.rhine.stats().audio.tracks),0);
      await page.locator('#dock [data-act=start]').click();
      await page.locator('#dock[data-playing]').waitFor();
      assert.equal(await page.evaluate(()=>window.rhine.stats().audio.tracks),3);
    }
    await page.goBack({waitUntil:'commit'});
    await page.waitForFunction(()=>document.querySelector('#reading').hidden);
    await page.locator('#dock [data-act=library]').click();
    await page.locator('#dock.inline-music').waitFor();
    assert.equal(await page.evaluate(()=>window.rhine.stats().audio.tracks),3);
    await page.mouse.click(480,24);
    await page.locator('#panel:not([data-collapsed])').waitFor({state:'hidden'});
    const record=await page.evaluate(()=>window.rhine.stats().selected);
    await page.locator('#dock [data-act=library]').click();
    await page.locator('[data-collection=sp]').click();
    await page.locator('.queue-tracks [data-id="'+genshin[0][0]+'"]').click();
    await page.locator('#dock[data-playing]').waitFor();
    assert.equal(requests.length,1,'the first Spotify choice navigated the archive');
    assert.equal(await page.evaluate(()=>window.rhine.stats().selected),record);
    assert(await page.evaluate(()=>window.archiveProbe.canvas===document.querySelector('#three-scene canvas')));
    assert.equal(await page.evaluate(()=>window.rhine.stats().audio.tracks),0);

    await page.locator('#default-music').click();
    await page.locator('#dock[data-playing]').waitFor();
    assert.equal(await page.locator('#now').textContent(),'默认背景音乐');
    assert(await page.locator('#music-repeat').isEnabled());
    assert.equal(await page.locator('#track-license').textContent(),'MIT');
    assert(await page.evaluate(()=>window.spotifyProbe.sessions.at(-1).destroyed));
    await page.locator('#dock [data-act=start]').click();
    assert.equal(await page.locator('#dock[data-playing]').count(),0);
    await page.locator('#dock [data-act=start]').click();
    await page.locator('#dock[data-playing]').waitFor();
    await page.locator('#dock [data-act=library]').click();

    await page.locator('.system-nav a[href$="/library/"]:visible').click();
    const libraryUrl=new URL('library/',base).href;
    await page.waitForURL(libraryUrl);
    await page.frameLocator('#reading').locator('.library').waitFor();
    assert.equal(requests.length,1);
    assert(await page.locator('#dock[data-playing]').count());
    await page.evaluate(()=>history.back());
    await page.waitForFunction(()=>document.querySelector('#reading').hidden);
    assert.equal(await page.evaluate(()=>window.rhine.stats().selected),record);
    assert(await page.locator('#dock[data-playing]').count());
    await page.locator('#dock [data-act=hide]').click();
    await page.waitForFunction(()=>Math.abs(document.querySelector('#viewport').getBoundingClientRect().bottom-innerHeight)<1);
    assert(await page.locator('#dock [data-act=restore]').isVisible());
    assert(await page.locator('#dock[data-playing]').count());
    await page.locator('#dock [data-act=restore]').click();
    await page.waitForFunction(()=>document.querySelector('#viewport').getBoundingClientRect().bottom<innerHeight);
    report.inlineArchive={earlyPreload:true, renderedBeforeCut:true, sameCanvas:true, firstArticleKeepsStems:true, restoredDefault:true, persistentAcrossReading:true};
  } finally {await page.close();}
}

try {
  if (!values['archive-only']) {
    await checkReadingPosition();
    await checkLibraryLayout();
    await checkDrawerMotion();
    await checkControls();
    await checkOpenTracks();
    await checkVolumeFallback();
    await checkSpotifyDiscovery();
    await checkRecovery();
    await checkSpotifyQueue();
    await checkFavorites();
  }
  await checkInlineArchive();
  if(values.live) await checkLive();
  console.log(JSON.stringify(report,null,2));
} finally {await browser.close();}
