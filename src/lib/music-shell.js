import { musicAlbum, musicGame } from './music-labels.js';
import { createPresetVolume } from './music-volume.js';

const base = document.body.dataset.base;
const rootBase = base.replace(/en\/$/,'');
let english = base !== rootBase;
const lang = (zh,en) => english ? en : zh;
let hintState = 'idle';
const messages = {
  idle:['选一首曲目，或按播放键开始。','Choose a track or press play to begin.'],
  loadingAudio:['正在加载录音…','Loading audio…'],
  audioReady:['',''],
  blockedAudio:['点击播放键继续。','Press play to continue.'],
  failedAudio:['录音加载失败，请重试或打开曲目来源。','Audio could not load. Try again or open the track source.'],
  connecting:['正在连接 Spotify…','Connecting to Spotify…'],
  ready:['如浏览器限制自动播放，可点播放键或使用 Spotify 播放器。','Press play or use the Spotify player if your browser blocks autoplay.'],
  failed:['未能连接 Spotify。请重试或打开曲目原页。','Spotify could not connect. Try again or open the track on Spotify.'],
  paused:['讲演已打开，阅读配乐已暂停。','The talk is open. Reading music has been paused.']
};
function message(key) {
  hintState=key;
  hint.textContent=lang(...messages[key]);
  hint.hidden=!hint.textContent;
}
function label(button,text){button.title=text;button.setAttribute('aria-label',text);}
function applyLocale(value) {
  english=value;
  document.documentElement.lang=english?'en':'zh-CN';
  dock.setAttribute('aria-label',lang('阅读配乐','Reading music'));
  reader.title=lang('档案正文','Archive reader');
  panel.querySelector('h2').textContent=lang('阅读配乐','Reading music');
  const filter=document.querySelector('#filter');
  const shuffle=document.querySelector('#shuffle');
  shuffle.title=shuffle.textContent=lang('随机选曲','Shuffle pick');
  filter.placeholder=lang('查找曲目、游戏或音乐人','Find a track, game or artist');filter.setAttribute('aria-label',filter.placeholder);
  document.querySelector('#spotify-availability').textContent = lang(
    '如站内只显示试听，请在 Spotify 打开曲目。完整播放取决于 Spotify 的曲目、地区与账号条件。',
    'If the embed offers a preview, open the track on Spotify. Full playback depends on track availability, region and account.'
  );
  const collections=dock.querySelector('.collections');
  collections.setAttribute('aria-label',lang('配乐来源','Music sources'));
  collectionButtons[0].textContent=lang('预设音乐','Preset music');
  spotifySignIn.textContent=lang('登录 Spotify','Log in to Spotify');
  spotifySignIn.title=lang('在新标签页打开 Spotify 登录','Open Spotify login in a new tab');
  spotifySignInHelp.textContent=lang('登录后回到这里，重新选一次曲目。站内可播放的时长由 Spotify 决定。',
    'After signing in, return here and select a track again. Spotify determines how much plays in the embed.');
  const optionsLabel=lang('播放设置','Playback settings');
  label(optionsButton,optionsLabel);
  optionsPanel.setAttribute('aria-label',optionsLabel);
  document.querySelector('#repeat-label').textContent=lang('循环模式','Repeat mode');
  document.querySelector('#volume-label').textContent=lang('音量','Volume');
  for (const [value,zh,en] of [['sequence','顺序播放','Play in order'],['all','列表循环','Repeat list'],['one','单曲循环','Repeat track']]) {
    repeat.querySelector('option[value="'+value+'"]').textContent=lang(zh,en);
  }
  providerOptions.textContent=lang('循环和音量适用于预设音乐。Spotify 的播放选项由 Spotify 提供。',
    'Repeat and volume controls apply to preset music. Spotify manages its own playback options.');
  document.querySelector('#empty').textContent=lang('没有匹配的曲目。','No matching tracks.');
  for (const [key,zh,en] of [['previous','上一首','Previous track'],['next','下一首','Next track'],['hide','隐藏音乐栏','Hide music bar'],['restore','显示音乐栏','Show music bar']])label(dock.querySelector('[data-act="'+key+'"]'),lang(zh,en));
  const restore=dock.querySelector('[data-act=restore]');
  restore.lastChild.textContent=lang('音乐','Music');
  expand.querySelector('span').textContent=lang('曲库','Library');
  openPanel(!panel.hidden);
  label(seek,lang('播放进度','Playback position'));
  document.querySelector('#time').setAttribute('aria-label',lang('播放时间','Elapsed time'));
  document.querySelector('#duration').setAttribute('aria-label',lang('曲目时长','Track duration'));
  dock.querySelector('.queue-tracks').setAttribute('aria-label',lang('配乐曲目','Music tracks'));
  for(const row of tracks)row.querySelector('em').textContent=musicGame(row.dataset.game,english)+' · '+row.dataset.credit;
  filterTracks();
  setPlaying(dock.hasAttribute('data-playing'));
  displayTrack();message(hintState);
}
const reader = document.querySelector('#reading');
const dock = document.querySelector('#dock');
const panel = document.querySelector('#panel');
const expand = document.querySelector('#expand');
const play = document.querySelector('#pause');
const seek = document.querySelector('#seek');
const optionsPanel = document.querySelector('#playback-options');
const optionsButton = dock.querySelector('[data-act=options]');
const presetOptions = document.querySelector('#preset-options');
const providerOptions = document.querySelector('#spotify-options');
const repeat = document.querySelector('#music-repeat');
const volume = document.querySelector('#music-volume');
const level = document.querySelector('#music-level');
const presetVolume = createPresetVolume();

try {
  const saved = JSON.parse(localStorage.getItem('gdx-preset-playback'));
  if ([...repeat.options].some(option=>option.value===saved?.repeat)) repeat.value=saved.repeat;
  if (Number.isInteger(saved?.volume) && saved.volume>=0 && saved.volume<=100) volume.value=String(saved.volume);
} catch {}
function showVolume() {
  level.value=volume.value+'%';
  volume.setAttribute('aria-valuetext',level.value);
}
function savePresetOptions() {
  try { localStorage.setItem('gdx-preset-playback',JSON.stringify({repeat:repeat.value,volume:Number(volume.value)})); } catch {}
}
showVolume();
const medium = document.querySelector('#medium');
const hint = document.querySelector('#hint');
const source = document.querySelector('#source');
const filter = document.querySelector('#filter');
const collectionButtons = [...document.querySelectorAll('[data-collection]')];
const spotifySignIn = document.querySelector('#spotify-signin');
const spotifySignInHelp = document.querySelector('#spotify-signin-help');
const tracks = [...document.querySelectorAll('.queue-track')];
const trackKey = row => row.dataset.kind+':'+row.dataset.id;
source.addEventListener('click', () => {
  if (tracks[index].dataset.kind==='sp') pauseMusic();
});
const initial = new URLSearchParams(location.search);
const action = initial.get('transport') || 'library';

function readable(value) {
  if (!value) return null;
  try {
    const url = new URL(value, location.origin);
    const path = url.pathname;
    if (url.origin === location.origin && path.startsWith(rootBase) && !/^(?:en\/)?music(?:\/index\.html|\/)?$/.test(path.slice(rootBase.length))) return url;
  } catch {}
  return null;
}
const initialReader = readable(initial.get('read')) || new URL(base+'browse/', location.origin);
history.replaceState({reader:initialReader.href}, '', initialReader.href);
let firstLoad = true;
let pendingUrl;

function showDock(visible) {
  dock.classList.toggle('is-hidden', !visible);
  if (!visible) {openPanel(false);openOptions(false);}
  try { localStorage.setItem('gdx-dock-hidden', visible ? '0' : '1'); } catch {}
}
function openPanel(open) {
  if (open) {
    if (dock.classList.contains('is-hidden')) showDock(true);
    openOptions(false);
  }
  panel.hidden = !open;
  expand.setAttribute('aria-expanded', String(open));
  expand.setAttribute('aria-controls','panel');
  expand.setAttribute('aria-label', open ? lang('收起曲库','Close track library') : lang('展开曲库','Open track library'));
  expand.title = expand.getAttribute('aria-label');
}
function openOptions(open, focus = false) {
  if (open) {
    if (dock.classList.contains('is-hidden')) showDock(true);
    openPanel(false);
  }
  optionsPanel.hidden=!open;
  optionsButton.setAttribute('aria-expanded',String(open));
  if (open && focus) (presetOptions.hidden ? providerOptions : repeat).focus();
}
function navigate(url, push) {
  pendingUrl = url.href;
  if (push) history.pushState({reader:url.href}, '', url.href);
  reader.contentWindow.location.replace(url.href);
}
window.addEventListener('popstate', () => {
  const url = readable(location.href);
  if (url && (pendingUrl || reader.contentWindow.location.href) !== url.href) navigate(url,false);
});
reader.addEventListener('gdx:reader-click', ({detail:event}) => {
  const link = event.target.closest?.('a[href]');
  if (!link || link.ownerDocument!==reader.contentDocument || event.defaultPrevented || event.button!==0 || event.ctrlKey || event.shiftKey || event.metaKey || event.altKey || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
  const target = new URL(link.href);
  if (target.origin !== location.origin) {link.target='_blank';link.rel='noopener';return;}
  if ([rootBase+'music/',rootBase+'en/music/'].includes(target.pathname)) {event.preventDefault();openPanel(true);return;}
  if (!readable(target) || !target.pathname.endsWith('/')) return;
  const page = readable(reader.contentWindow.location.href);
  if (target.pathname === page?.pathname && target.search === page.search && target.hash) return;
  event.preventDefault();
  navigate(target,true);
});

reader.addEventListener('load', () => {
  let doc, url;
  try { doc = reader.contentDocument; url = readable(reader.contentWindow.location.href); } catch { return; }
  if (!doc || !url) return;
  if (pendingUrl && pendingUrl !== url.href) {
    const expected = new URL(pendingUrl);
    const initiated = reader.contentWindow.performance.getEntriesByType('navigation')[0]?.name;
    // Search can normalize its URL before load. The entry screen may honour a saved locale or lightweight mode.
    const entryRedirect = [rootBase,rootBase+'en/'].includes(expected.pathname) &&
      [rootBase,rootBase+'en/',rootBase+'browse/',rootBase+'en/browse/'].includes(url.pathname);
    expected.hash = '';
    if (initiated !== expected.href && !entryRedirect) return;
  }
  pendingUrl = undefined;
  history.replaceState({reader:url.href}, '', url.href);
  document.title = doc.title;
  applyLocale(url.pathname.startsWith(rootBase+'en/'));
  if (firstLoad) {
    firstLoad = false;
    const y = Number(initial.get('y'));
    if (y > 0 && Number.isFinite(y)) reader.contentWindow.scrollTo(0,y);
    const demo = doc.querySelector('.study-navigator select');
    if (demo && [...demo.options].some(o=>o.value===initial.get('demo'))) {
      demo.value = initial.get('demo');
      demo.dispatchEvent(new Event('change'));
    }
  }
  function syncAddress() {
    const next = readable(reader.contentWindow.location.href);
    if (!next || pendingUrl || next.href === location.href) return;
    history.replaceState({reader:next.href},'',next.href);
  }
  for (const event of ['hashchange','popstate','gdx:reader-location']) {
    reader.contentWindow.addEventListener(event,syncAddress);
  }
});

let index = 0;
try {
  const saved = localStorage.getItem('gdx-music-choice');
  index = Math.max(0,tracks.findIndex(el => trackKey(el) === saved));
} catch {}
let collection=initial.get('collection')==='spotify'?'sp':tracks[index].dataset.kind;
let spotify, sdk, localAudio, revision=0;
let wantPlayback=false;
let seeking=false;
function setPlaying(playing) {
  dock.toggleAttribute('data-playing',playing);
  play.setAttribute('aria-label',playing?lang('暂停','Pause'):lang('播放','Play'));
  play.title=play.getAttribute('aria-label');
}
function displayTrack() {
  const row = tracks[index];
  const {title,game,source:href,kind,license,licenseUrl,credit} = row.dataset;
  const isSpotify = kind === 'sp';
  document.querySelector('#now').textContent=title;
  document.querySelector('#album').textContent=musicAlbum(game,kind,english);
  document.querySelector('#provider-name').textContent=isSpotify?'Spotify':lang('完整播放 · 免登录','Full track · No sign-in');
  document.querySelector('#spotify-availability').hidden=!isSpotify;
  presetOptions.hidden=isSpotify;
  providerOptions.hidden=!isSpotify;
  document.querySelector('#license-details').hidden=isSpotify;
  document.querySelector('#credit').textContent=credit;
  const licenseLink=document.querySelector('#track-license');
  licenseLink.textContent=license || '';
  if (licenseUrl) licenseLink.href=licenseUrl;
  else licenseLink.removeAttribute('href');
  source.href=href;
  source.textContent=isSpotify?lang('去 Spotify 听完整版 ↗','Listen on Spotify ↗'):lang('曲目来源 ↗','Track source ↗');
  for (const [i,track] of tracks.entries()) track.setAttribute('aria-current',String(i===index));
  try {
    const value=trackKey(row);
    localStorage.setItem('gdx-music-choice',value);
    localStorage.setItem('gdx-music-label',JSON.stringify({title,game,kind,value}));
  } catch {}
}

function filterTracks() {
  const q=filter.value.toLocaleLowerCase().trim();
  for (const row of tracks) {
    const {game,credit,title,kind} = row.dataset;
    const text = [game,musicGame(game,true),credit,title].join(' ').toLocaleLowerCase();
    row.hidden=kind!==collection || !text.includes(q);
  }
  for (const button of collectionButtons) button.setAttribute('aria-pressed',String(button.dataset.collection===collection));
  spotifySignIn.hidden=spotifySignInHelp.hidden=collection!=='sp';
  const hasMatches=tracks.some(row=>!row.hidden);
  document.querySelector('#empty').hidden=hasMatches;
  document.querySelector('#shuffle').disabled=!hasMatches;
}

function adjacentTrack(offset, wrap = true) {
  const kind=tracks[index].dataset.kind;
  const siblings=tracks.filter(row=>row.dataset.kind===kind);
  const position=siblings.indexOf(tracks[index]);
  if (!wrap && position+offset >= siblings.length) return -1;
  return tracks.indexOf(siblings[(position+offset+siblings.length)%siblings.length]);
}

function getSdk() {
  if (sdk) return sdk;
  sdk = new Promise((resolve,reject) => {
    const script=document.createElement('script');
    window.onSpotifyIframeApiReady=resolve;
    script.src='https://open.spotify.com/embed/iframe-api/v1';
    script.onerror=()=>{script.remove();reject(new Error('Spotify SDK'));};
    document.head.append(script);
  }).catch(error=>{sdk=undefined;throw error;});
  return sdk;
}
function clock(seconds) {
  const n=Math.floor(Math.max(0,seconds));
  return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
}
function updateProgress(position,duration) {
  if (!Number.isFinite(duration)||duration<=0||!Number.isFinite(position)) return;
  seek.parentElement.hidden=false;
  seek.max=String(duration);
  if(!seeking)seek.value=String(position);
  document.querySelector('#time').textContent=clock(seeking?Number(seek.value):position);
  document.querySelector('#duration').textContent=clock(duration);
}

function pauseMusic() {
  wantPlayback=false;
  localAudio?.pause();
  spotify?.pause();
  setPlaying(false);
}

async function playAudio(audio) {
  wantPlayback=true;
  presetVolume.apply(audio,Number(volume.value),true);
  try {
    await audio.play();
  } catch (error) {
    if (audio!==localAudio || !wantPlayback) return;
    wantPlayback=false;
    setPlaying(false);
    message(error.name==='NotAllowedError'?'blockedAudio':'failedAudio');
    openPanel(true);
  }
}

function loadAudio(url) {
  const audio=document.createElement('audio');
  localAudio=audio;
  audio.preload='metadata';
  audio.loop=repeat.value==='one';
  const ifCurrent=callback=>()=>{if(localAudio===audio)callback();};
  const progress=ifCurrent(()=>updateProgress(audio.currentTime,audio.duration));
  for (const event of ['durationchange','timeupdate']) audio.addEventListener(event,progress);
  audio.addEventListener('playing',ifCurrent(()=>{
    if(!wantPlayback){audio.pause();return;}
    setPlaying(true);
    message('audioReady');
  }));
  audio.addEventListener('pause',ifCurrent(()=>{
    if(audio.paused && !audio.ended)wantPlayback=false;
    setPlaying(false);
  }));
  audio.addEventListener('ended',ifCurrent(()=>{
    const next=adjacentTrack(1,repeat.value==='all');
    if(wantPlayback && next>=0) loadTrack(next);
    else pauseMusic();
  }));
  audio.addEventListener('error',ifCurrent(()=>{
    wantPlayback=false;
    setPlaying(false);
    message('failedAudio');
    openPanel(true);
  }));
  message('loadingAudio');
  medium.append(audio);
  audio.src=url;
  void playAudio(audio);
}

async function loadTrack(nextIndex) {
  const run=++revision;
  if (localAudio) {
    const previous=localAudio;
    localAudio=undefined;
    previous.pause();
    presetVolume.release();
    previous.removeAttribute('src');
    previous.load();
  }
  spotify?.destroy();
  spotify=undefined;
  wantPlayback=true;
  index=nextIndex;
  displayTrack();
  setPlaying(false);
  seek.parentElement.hidden=true;
  seeking=false;
  medium.replaceChildren();
  const track=tracks[index].dataset;
  if(track.kind==='local'){
    loadAudio(track.audio);
    return;
  }
  const node=document.createElement('div');
  medium.append(node);
  message('connecting');
  try {
    const api=await getSdk();
    if (run!==revision) return;
    api.createController(node,{uri:'spotify:track:'+track.id,height:152,width:'100%'}, controller=>{
      if(run!==revision) {controller.destroy();return;}
      spotify=controller;
      controller.addListener('ready',()=>{
        if(run!==revision)return;
        message('ready');
        if(wantPlayback)controller.play();
      });
      controller.addListener('playback_update',({data})=>{
        if(run!==revision)return;
        setPlaying(!data.isPaused);
        if (!data.isPaused && !wantPlayback) {
          // The provider's own controls can start playback after a user gesture.
          wantPlayback=true;
        }
        updateProgress(data.position/1000,data.duration/1000);
      });
    });
  } catch {
    if(run===revision){
      message('failed');
      openPanel(true);
    }
  }
}
document.querySelector('#shuffle').addEventListener('click',()=>{
  const available=tracks.map((track,i)=>!track.hidden && i!==index ? i : -1).filter(i=>i>=0);
  if(available.length)loadTrack(available[Math.floor(Math.random()*available.length)]);
  else if(!tracks[index].hidden)loadTrack(index);
});
for (const [i,row] of tracks.entries()) row.addEventListener('click',()=>loadTrack(i));
for (const button of collectionButtons) button.addEventListener('click',()=>{
  collection=button.dataset.collection;
  filterTracks();
});
filter.addEventListener('input',filterTracks);
repeat.addEventListener('change',()=>{
  if(localAudio) localAudio.loop=repeat.value==='one';
  savePresetOptions();
});
volume.addEventListener('input',()=>{
  showVolume();
  presetVolume.apply(localAudio,Number(volume.value),true);
  savePresetOptions();
});
seek.addEventListener('input',()=>{
  seeking=true;
  document.querySelector('#time').textContent=clock(Number(seek.value));
});
seek.addEventListener('change',()=>{
  const seconds=Number(seek.value);
  if(localAudio && Number.isFinite(localAudio.duration))localAudio.currentTime=seconds;
  else spotify?.seek(seconds);
  seeking=false;
});
seek.addEventListener('blur',()=>{seeking=false;});
dock.addEventListener('click',event=>{
  const command=event.target.closest('[data-act]')?.dataset.act;
  switch(command) {
    case 'start':
      if(localAudio && !localAudio.error){
        if(wantPlayback)pauseMusic();
        else void playAudio(localAudio);
      } else if(spotify){
        wantPlayback=!dock.hasAttribute('data-playing');
        spotify.togglePlay();
      } else loadTrack(index);
      break;
    case 'previous': loadTrack(adjacentTrack(-1));break;
    case 'next': loadTrack(adjacentTrack(1));break;
    case 'library': openPanel(panel.hidden);break;
    case 'options': openOptions(optionsPanel.hidden, true);break;
    case 'hide': showDock(false);dock.querySelector('[data-act=restore]').focus();break;
    case 'restore': showDock(true);dock.querySelector('[data-act=hide]').focus();break;
  }
});
window.addEventListener('message',event=>{
  if(event.origin!==location.origin||event.source!==reader.contentWindow)return;
  if(event.data?.type==='gdx:open-music')openPanel(true);
  if(event.data?.type==='gdx:video-playing'){
    pauseMusic();
    message('paused');
  }
});
document.addEventListener('keydown',event=>{
  if (event.key!=='Escape') return;
  if (!optionsPanel.hidden) {openOptions(false);optionsButton.focus();}
  else if (!panel.hidden) {openPanel(false);expand.focus();}
});
applyLocale(english);
openPanel(action==='library');
openOptions(action==='options',true);
if(['start','previous','next'].includes(action))loadTrack(adjacentTrack(action==='previous'?-1:action==='next'?1:0));
reader.src=initialReader.href;
