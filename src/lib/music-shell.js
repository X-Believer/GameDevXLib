const base = document.body.dataset.base;
const rootBase = base.replace(/en\/$/,'');
let english = base !== rootBase;
const gameNames = {'原神':'Genshin Impact','绝区零':'Zenless Zone Zero','崩坏：星穹铁道':'Honkai: Star Rail'};
const lang = (zh,en) => english ? en : zh;
let hintState = 'idle';
const messages = {
  idle:['选择一首原声后将连接 Spotify，可播时长由平台和地区决定。','Choose a track to connect to Spotify. Playback availability varies by region.'],
  connecting:['正在连接 Spotify…','Connecting to Spotify…'],
  ready:['如浏览器限制自动播放，可点播放键或使用 Spotify 播放器。','Press play or use the Spotify player if your browser blocks autoplay.'],
  failed:['未能连接 Spotify。请重试或打开曲目原页。','Spotify could not connect. Try again or open the track on Spotify.'],
  paused:['讲演已打开，阅读配乐已暂停。','The talk is open. Reading music has been paused.']
};
function message(key) {hintState=key;hint.textContent=lang(...messages[key]);}
function label(button,text){button.title=text;button.setAttribute('aria-label',text);}
function applyLocale(value) {
  english=value;
  document.documentElement.lang=english?'en':'zh-CN';
  dock.setAttribute('aria-label',lang('阅读配乐 · Spotify','Reading music · Spotify'));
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
  document.querySelector('#source').textContent=lang('去 Spotify 听完整版 ↗','Listen on Spotify ↗');
  document.querySelector('#empty').textContent=lang('没有匹配的曲目。','No matching tracks.');
  for (const [key,zh,en] of [['previous','上一首','Previous track'],['next','下一首','Next track'],['hide','隐藏音乐栏','Hide music bar'],['restore','显示音乐栏','Show music bar']])label(dock.querySelector('[data-act="'+key+'"]'),lang(zh,en));
  const restore=dock.querySelector('[data-act=restore]');
  restore.lastChild.textContent=lang('音乐','Music');
  expand.querySelector('span').textContent=lang('曲库','Library');
  openPanel(!panel.hidden);
  label(seek,lang('播放进度','Playback position'));
  document.querySelector('#time').setAttribute('aria-label',lang('播放时间','Elapsed time'));
  document.querySelector('#duration').setAttribute('aria-label',lang('曲目时长','Track duration'));
  dock.querySelector('.queue-tracks').setAttribute('aria-label',lang('Spotify 游戏原声','Game soundtracks on Spotify'));
  for(const row of tracks)row.querySelector('em').textContent=(english?(gameNames[row.dataset.game]||row.dataset.game):row.dataset.game)+' · '+row.dataset.credit;
  filter.dispatchEvent(new Event('input'));
  setPlaying(dock.hasAttribute('data-playing'));
  displayTrack();message(hintState);
}
const reader = document.querySelector('#reading');
const dock = document.querySelector('#dock');
const panel = document.querySelector('#panel');
const expand = document.querySelector('#expand');
const play = document.querySelector('#pause');
const seek = document.querySelector('#seek');
const medium = document.querySelector('#medium');
const hint = document.querySelector('#hint');
document.querySelector('#source').addEventListener('click', () => pauseMusic());
const tracks = [...document.querySelectorAll('.queue-track')];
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
let current = readable(initial.get('read')) || new URL(base+'browse/', location.origin);
history.replaceState({reader:current.href}, '', current.href);
let firstLoad = true;
let pendingUrl;

function showDock(visible) {
  dock.classList.toggle('is-hidden', !visible);
  if (!visible) openPanel(false);
  try { localStorage.setItem('gdx-dock-hidden', visible ? '0' : '1'); } catch {}
}
function openPanel(open) {
  if (open && dock.classList.contains('is-hidden')) showDock(true);
  panel.hidden = !open;
  expand.setAttribute('aria-expanded', String(open));
  expand.setAttribute('aria-controls','panel');
  expand.setAttribute('aria-label', open ? lang('收起曲库','Close track library') : lang('展开曲库','Open track library'));
  expand.title = expand.getAttribute('aria-label');
}
function navigate(url, push) {
  current = url;
  pendingUrl = url.href;
  if (push) history.pushState({reader:url.href}, '', url.href);
  reader.contentWindow.location.replace(url.href);
}
window.addEventListener('popstate', () => {
  const url = readable(location.href);
  if (url && (pendingUrl || reader.contentWindow.location.href) !== url.href) navigate(url,false);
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
  current = url;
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
  doc.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]');
    if (!link || event.defaultPrevented || event.button!==0 || event.ctrlKey || event.shiftKey || event.metaKey || event.altKey || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const target = new URL(link.href);
    if (target.origin !== location.origin) {link.target='_blank';link.rel='noopener';return;}
    if ([rootBase+'music/',rootBase+'en/music/'].includes(target.pathname)) {event.preventDefault();openPanel(true);return;}
    if (!readable(target) || !target.pathname.endsWith('/')) return;
    if (target.pathname === current.pathname && target.search === current.search && target.hash) return;
    event.preventDefault();
    navigate(target,true);
  });
  function syncAddress() {
    const next = readable(reader.contentWindow.location.href);
    if (!next || pendingUrl || next.href === location.href) return;
    current = next;
    history.replaceState({reader:next.href},'',next.href);
  }
  for (const event of ['hashchange','popstate','gdx:reader-location']) {
    reader.contentWindow.addEventListener(event,syncAddress);
  }
});

let index = 0;
try {
  const saved = localStorage.getItem('gdx-music-choice');
  index = Math.max(0,tracks.findIndex(el => 'sp:'+el.dataset.id === saved));
} catch {}
let spotify, sdk, revision=0;
let wantPlayback=false;
let seeking=false;
function setPlaying(playing) {
  dock.toggleAttribute('data-playing',playing);
  play.setAttribute('aria-label',playing?lang('暂停','Pause'):lang('播放','Play'));
  play.title=play.getAttribute('aria-label');
}
function displayTrack() {
  const {title,game,id,source} = tracks[index].dataset;
  document.querySelector('#now').textContent=title;
  document.querySelector('#album').textContent=(english?(gameNames[game]||game):game)+' · Spotify';
  document.querySelector('#source').href=source;
  for (const [i,row] of tracks.entries()) row.setAttribute('aria-current',String(i===index));
  try {
    localStorage.setItem('gdx-music-choice','sp:'+id);
    localStorage.setItem('gdx-spotify-label',JSON.stringify({title,game:(english?(gameNames[game]||game):game)+' · Spotify',value:'sp:'+id}));
  } catch {}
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
function pauseMusic() {
  wantPlayback=false;
  spotify?.pause();
}
async function loadTrack(nextIndex) {
  const run=++revision;
  spotify?.destroy();
  spotify=undefined;
  wantPlayback=true;
  index=(nextIndex+tracks.length)%tracks.length;
  displayTrack();
  setPlaying(false);
  seek.parentElement.hidden=true;
  seeking=false;
  const node=document.createElement('div');
  medium.replaceChildren(node);
  message('connecting');
  try {
    const api=await getSdk();
    if (run!==revision) return;
    api.createController(node,{uri:'spotify:track:'+tracks[index].dataset.id,height:152,width:'100%'}, controller=>{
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
        const duration=data.duration/1000, position=data.position/1000;
        if(Number.isFinite(duration)&&duration>0&&Number.isFinite(position)){
          seek.parentElement.hidden=false;
          seek.max=String(duration);
          if(!seeking)seek.value=String(position);
          document.querySelector('#time').textContent=clock(seeking?Number(seek.value):position);
          document.querySelector('#duration').textContent=clock(duration);
        }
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
document.querySelector('#filter').addEventListener('input',event=>{
  const q=event.target.value.toLocaleLowerCase().trim();
  for (const row of tracks) row.hidden=!row.textContent.toLocaleLowerCase().includes(q);
  const hasMatches=tracks.some(row=>!row.hidden);
  document.querySelector('#empty').hidden=hasMatches;
  document.querySelector('#shuffle').disabled=!hasMatches;
});
seek.addEventListener('input',()=>{
  seeking=true;
  document.querySelector('#time').textContent=clock(Number(seek.value));
});
seek.addEventListener('change',()=>{spotify?.seek(Number(seek.value));seeking=false;});
seek.addEventListener('blur',()=>{seeking=false;});
dock.addEventListener('click',event=>{
  const command=event.target.closest('[data-act]')?.dataset.act;
  switch(command) {
    case 'start':
      if(spotify){wantPlayback=!dock.hasAttribute('data-playing');spotify.togglePlay();}
      else loadTrack(index);
      break;
    case 'previous': loadTrack(index-1);break;
    case 'next': loadTrack(index+1);break;
    case 'library': openPanel(panel.hidden);break;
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
  if(event.key==='Escape'&&!panel.hidden){openPanel(false);expand.focus();}
});
applyLocale(english);
openPanel(action==='library');
if(['start','previous','next'].includes(action))loadTrack(index+(action==='previous'?-1:action==='next'?1:0));
reader.src=current.href;
