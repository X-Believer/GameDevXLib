const base = document.body.dataset.base;
const reader = document.querySelector('#reading');
const pick = document.querySelector('#pick');
const panel = document.querySelector('#panel');
const expand = document.querySelector('#expand');
const medium = document.querySelector('#medium');
const pause = document.querySelector('#pause');
const source = document.querySelector('#source');
const hint = document.querySelector('#hint');
source.target='_blank'; source.rel='noopener';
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
  if(!open && activeType==='yt')stopMusic();
  panel.hidden=!open;expand.textContent=open?'收起曲库':'展开曲库';expand.setAttribute('aria-expanded',String(open));
}
let audio, spotify, yt, activeType='', generation=0;
let spotifySDK,youtubeSDK;
function sdk(name,url) {
  return new Promise((resolve,reject)=>{
    window[name]=resolve;
    const script=document.createElement('script');script.src=url;script.onerror=()=>{script.remove();reject(new Error('无法连接播放器'))};document.head.append(script);
  });
}
function stopMusic() {audio?.pause();spotify?.pause();yt?.pauseVideo?.();}
function discard() {
  ++generation; stopMusic();spotify?.destroy?.();yt?.destroy?.();audio=spotify=yt=null;
  medium.replaceChildren();activeType='';pause.disabled=true;
}
function selection() {
  const [type,id]=pick.value.split(':');
  const href=type==='ogg'?'https://play0ad.com/media/music/':type==='yt'?'https://www.youtube.com/watch?v='+id:'https://open.spotify.com/track/'+id;
  source.href=href;
}
try{const saved=localStorage.getItem('gdx-music-choice');if([...pick.options].some(o=>o.value===saved))pick.value=saved;}catch{}
selection();
pick.addEventListener('change',()=>{selection();try{localStorage.setItem('gdx-music-choice',pick.value)}catch{}});
expand.onclick=()=>openPanel(panel.hidden);
pause.onclick=()=>{stopMusic();hint.textContent='已暂停，可在曲库中继续播放。'};
window.addEventListener('message',e=>{
  if(e.origin!==location.origin || e.source!==reader.contentWindow)return;
  if(e.data?.type==='gdx:open-music')openPanel(true);
  if(e.data?.type==='gdx:video-playing'){stopMusic();hint.textContent='讲演开始播放，阅读配乐已暂停。';}
});
document.querySelector('#load').onclick=async()=>{
  discard();
  const run=generation;
  const [type,id]=pick.value.split(':');
  const node=document.createElement('div');medium.append(node);activeType=type;
  document.querySelector('#now').textContent=pick.selectedOptions[0].text;
  try{
    if(type==='ogg'){
      audio=document.createElement('audio');audio.controls=true;audio.loop=true;audio.src='https://raw.githubusercontent.com/0ad/0ad/master/binaries/data/mods/public/audio/music/'+id+'.ogg';
      node.replaceWith(audio);hint.textContent='0 A.D. 原声 · CC BY-SA 3.0。可收起曲库继续阅读。';await audio.play();
    }else if(type==='sp'){
      spotifySDK??=sdk('onSpotifyIframeApiReady','https://open.spotify.com/embed/iframe-api/v1').catch(e=>{spotifySDK=null;throw e});
      const api=await spotifySDK;if(run!==generation)return;
      api.createController(node,{uri:'spotify:track:'+id,height:152},c=>{if(run!==generation){c.destroy();return;}spotify=c;pause.disabled=false;});
      hint.textContent='通过 Spotify 控件播放，账号和地区可能限制时长。';
    }else{
      youtubeSDK??=window.YT?.Player?Promise.resolve():sdk('onYouTubeIframeAPIReady','https://www.youtube.com/iframe_api').catch(e=>{youtubeSDK=null;throw e});
      await youtubeSDK;if(run!==generation)return;
      yt=new window.YT.Player(node,{host:'https://www.youtube-nocookie.com',videoId:id,playerVars:{playsinline:1,origin:location.origin}});
      hint.textContent='官方公开视频。收起曲库会暂停视频；免会员音频可在收起后续播。';
    }
    if(run===generation)pause.disabled=false;
  }catch{if(run===generation)hint.textContent='当前音源未能开始播放，可重试或打开原始音源。';}
};
