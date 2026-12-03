const base = document.body.dataset.base;
const reader = document.querySelector('#reading');
const pick = document.querySelector('#pick');
const panel = document.querySelector('#panel');
const expand = document.querySelector('#expand');
const medium = document.querySelector('#medium');
const pause = document.querySelector('#pause');
const source = document.querySelector('#source');
const hint = document.querySelector('#hint');
function readable(input) {
  if (!input) return null;
  try {
    const url = new URL(input, location.origin);
    const isMusicPage = [base + 'music', base + 'music/', base + 'music/index.html'].includes(url.pathname);
    return url.origin === location.origin && url.pathname.startsWith(base) && !isMusicPage ? url : null;
  } catch {
    return null;
  }
}
let current=readable(new URLSearchParams(location.search).get('read')) || new URL(base+'browse/',location.origin);
history.replaceState({reader:current.href},'',current.href);
reader.src=current.href;
function navigate(u,push) {
  current=u;
  if(push) history.pushState({reader:u.href},'',u.href);
  reader.contentWindow.location.replace(u.href);
}
window.addEventListener('popstate',()=>{const u=readable(location.href);if(u && reader.contentWindow.location.href!==u.href) navigate(u,false)});
reader.addEventListener('load',()=>{
  let doc,u;
  try{doc=reader.contentDocument;u=readable(reader.contentWindow.location.href);}catch{return}
  if(!doc || !u)return;
  current=u; history.replaceState({reader:u.href},'',u.href);document.title=doc.title;
  doc.addEventListener('click',ev=>{
    const a=ev.target.closest?.('a[href]');
    if(!a || ev.defaultPrevented || ev.button!==0 || ev.ctrlKey || ev.shiftKey || ev.altKey || ev.metaKey || a.hasAttribute('download') || (a.target && a.target!=='_self'))return;
    const url=new URL(a.href);
    if(url.origin===location.origin && url.pathname===base+'music/'){ev.preventDefault();openPanel(true);return;}
    if(url.origin!==location.origin){a.target='_blank';a.rel='noopener';return;}
    if(!readable(url) || !url.pathname.endsWith('/'))return;
    if(url.pathname===u.pathname && url.search===u.search && url.hash)return;
    ev.preventDefault();navigate(url,true);
  });
  reader.contentWindow.addEventListener('hashchange',()=>{history.replaceState({reader:reader.contentWindow.location.href},'',reader.contentWindow.location.href)});
});
function openPanel(open) {
  if (!open && activeType === 'yt') stopMusic();
  panel.hidden = !open;
  expand.textContent = open ? '收起曲库' : '展开曲库';
  expand.setAttribute('aria-expanded', String(open));
}

let audio, spotify, youtube;
let spotifySDK, youtubeSDK;
let activeType = '';
let version = 0;
let guardVisibility;

function sdk(callback, url) {
  return new Promise((resolve, reject) => {
    window[callback] = resolve;
    const script = document.createElement('script');
    script.src = url;
    script.onerror = () => {
      script.remove();
      reject(new Error('无法连接播放器'));
    };
    document.head.append(script);
  });
}

function stopMusic() {
  audio?.pause();
  spotify?.pause();
  youtube?.pauseVideo?.();
}

function resetPlayer() {
  version++;
  guardVisibility?.disconnect();
  stopMusic();
  spotify?.destroy();
  youtube?.destroy?.();
  if (audio) {
    audio.removeAttribute('src');
    audio.load();
  }
  audio = spotify = youtube = guardVisibility = undefined;
  activeType = '';
  medium.replaceChildren();
  pause.disabled = true;
  pause.textContent = '暂停';
}

const now = document.querySelector('#now');
const credit = document.querySelector('#credit');
function showSelection() {
  const selected = pick.selectedOptions[0];
  source.href = selected.dataset.source;
  credit.textContent = selected.dataset.credit;
}

try {
  const saved = localStorage.getItem('gdx-music-choice');
  if ([...pick.options].some(option => option.value === saved)) pick.value = saved;
} catch {}
showSelection();

pick.addEventListener('change', () => {
  showSelection();
  try { localStorage.setItem('gdx-music-choice', pick.value); } catch {}
});
expand.onclick = () => openPanel(panel.hidden);
pause.onclick = async () => {
  if (spotify) {
    spotify.togglePlay();
    return;
  }
  if (youtube && youtube.getPlayerState?.() !== 1) {
    openPanel(true);
    const frame = youtube.getIframe();
    frame.scrollIntoView({block: 'nearest'});
    frame.focus();
    return;
  }
  if (audio?.paused) {
    const run = version;
    try { await audio.play(); }
    catch { if (run === version) hint.textContent = '当前浏览器未能继续播放，可重新加载或打开所选音源。'; }
  } else {
    stopMusic();
  }
};

window.addEventListener('message', event => {
  if (event.origin !== location.origin || event.source !== reader.contentWindow) return;
  if (event.data?.type === 'gdx:open-music') openPanel(true);
  if (event.data?.type === 'gdx:video-playing') {
    stopMusic();
    hint.textContent = '讲演已打开，阅读配乐已暂停。';
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden && activeType === 'yt') stopMusic();
});

document.querySelector('#load').onclick = async () => {
  resetPlayer();
  const run = version;
  const option = pick.selectedOptions[0];
  const [type, id] = option.value.split(':');
  const node = document.createElement('div');
  medium.append(node);
  activeType = type;
  now.textContent = option.text;
  hint.textContent = '正在连接音源…';
  const failure = () => {
    if (run === version) hint.textContent = '这项音源暂时无法播放。可重新加载，或使用下方的原站入口。';
  };

  try {
    if (type === 'ogg') {
      const player = document.createElement('audio');
      audio = player;
      player.controls = true;
      player.loop = true;
      player.src = option.dataset.audio;
      player.setAttribute('aria-label', option.text);
      player.addEventListener('play', () => {
        if (run !== version) return;
        pause.textContent = '暂停';
        hint.textContent = '可收起曲库继续阅读，当前曲目将循环播放。';
      });
      player.addEventListener('pause', () => {
        if (run === version) pause.textContent = '继续';
      });
      player.addEventListener('error', failure);
      node.replaceWith(player);
      pause.disabled = false;
      pause.textContent = '继续';
      await player.play();
    } else if (type === 'sp') {
      spotifySDK ??= sdk('onSpotifyIframeApiReady', 'https://open.spotify.com/embed/iframe-api/v1')
        .catch(error => { spotifySDK = undefined; throw error; });
      const api = await spotifySDK;
      if (run !== version) return;
      api.createController(node, {uri: 'spotify:track:' + id, height: 152}, controller => {
        if (run !== version) { controller.destroy(); return; }
        spotify = controller;
        pause.textContent = '播放';
        controller.addListener('playback_update', ({data}) => {
          if (run === version) pause.textContent = data.isPaused ? '播放' : '暂停';
        });
        pause.disabled = false;
        hint.textContent = '通过 Spotify 控件播放，实际可听时长取决于账号和地区。';
      });
    } else {
      youtubeSDK ??= window.YT?.Player ? Promise.resolve() :
        sdk('onYouTubeIframeAPIReady', 'https://www.youtube.com/iframe_api')
          .catch(error => { youtubeSDK = undefined; throw error; });
      await youtubeSDK;
      if (run !== version) return;
      youtube = new window.YT.Player(node, {
        host: 'https://www.youtube-nocookie.com', videoId: id,
        playerVars: {playsinline: 1, origin: location.origin},
        events: {
          onReady(event) {
            if (run !== version) return;
            pause.disabled = false;
            pause.textContent = '打开视频';
            hint.textContent = '在官方视频中点播放。收起曲库或离开标签页会暂停视频。';
            if (panel.hidden || document.hidden) event.target.pauseVideo();
            guardVisibility = new IntersectionObserver(entries => {
              if (run === version && !entries.at(-1).isIntersecting) event.target.pauseVideo();
            });
            guardVisibility.observe(event.target.getIframe());
          },
          onStateChange(event) {
            if (run !== version) return;
            pause.textContent = event.data === 1 ? '暂停' : '打开视频';
            if (event.data === 1 && (panel.hidden || document.hidden)) event.target.pauseVideo();
          },
          onError: failure,
        },
      });
    }
  } catch (error) {
    if (error.name !== 'AbortError') failure();
  }
};
