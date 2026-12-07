import { musicAlbum, musicGame } from './music-labels.js';
import { createPresetVolume } from './music-volume.js';
import { bindMusicPreferences } from './music-preferences.js';
import { notifyPortableChange } from './portable-data.js';
import { writeSiteSettings } from './site-settings';
import { readSpotifyLink, spotifySearchUrl } from './spotify-links.js';
import { clickedLink, isMusicPage, readableUrl } from './music-navigation.js';

import { createSpotifyPlayer } from './spotify-player.js';
import { listeningNote, recordingNotes } from './soundtrack-notes.js';
import { TerminalAudio } from '../rhine/audio';
import './music-panel.css';

export function mountMusicShell({base, inline = false, action:requestedAction, destination, archiveAudio}) {
  const rootBase = base.replace(/en\/$/,'');
  let english = base !== rootBase;
  const lang = (zh,en) => english ? en : zh;
  let hintState = 'idle';
  let panelDismissed = false;
  let panelOpen = false;
  const messages = {
    idle:['选一首曲目，或按播放键开始。','Choose a track or press play to begin.'],
    loadingAudio:['正在加载录音…','Loading audio…'],
    audioReady:['',''],
    blockedAudio:['点击播放键继续。','Press play to continue.'],
    loadingAmbient:['正在读取档案馆原声…','Loading the archive soundtrack…'],
    failedAudio:['录音加载失败，请重试或打开曲目来源。','Audio could not load. Try again or open the track source.'],
    connecting:['正在连接 Spotify…','Connecting to Spotify…'],
    ready:['Spotify 尚未确认播放。可以点卡片内的播放键。若卡片报错，试着重新加载或打开曲目原页。','Spotify has not confirmed playback. Try the play button on the card. If the card shows an error, reload it or open the original track.'],
    failed:['Spotify 卡片未能载入。可重新加载卡片或打开曲目原页。','The Spotify card did not load. Reload the card or open the original track.'],
    embedError:['Spotify 卡片报告播放异常。可以重新加载，或在 Spotify 打开曲目。','Spotify reported a playback error. Reload the card or open the track in Spotify.'],
    emptyFavorites:['还没有收藏曲目。点击曲目右侧的心形添加收藏。','No favorites yet. Use the heart next to a track to save it.'],
    paused:['讲演已打开，阅读配乐已暂停。','The talk is open. Reading music has been paused.']
  };
  function message(key) {
    hintState=key;
    paintHint();
    syncPanelControl();
    if (!panelDismissed && provider.dataset.view==='sp' && needsSpotifyAttention()) {
      openPanel(true);
      if (matchMedia('(max-width:650px)').matches) {
        panel.scrollTop += hint.getBoundingClientRect().top-panel.getBoundingClientRect().top-8;
      } else {
        provider.scrollTop = 0;
      }
    }
  }
  function needsSpotifyAttention() {
    return ['ready','failed','embedError'].includes(hintState);
  }
  function paintHint() {
    const kind=tracks[index].dataset.kind;
    hint.textContent=lang(...messages[hintState]);
    hint.hidden=provider.dataset.view!==kind || !hint.textContent;
    retry.hidden=provider.dataset.view!=='sp' || kind!=='sp' || !needsSpotifyAttention();
  }
  function label(button,text){button.title=text;button.setAttribute('aria-label',text);}
  function applyLocale(value) {
    english=value;
    (inline ? dock : document.documentElement).lang=english?'en':'zh-CN';
    dock.setAttribute('aria-label',lang('阅读配乐','Reading music'));
    reader.title=lang('档案正文','Archive reader');
    panel.querySelector('h2').textContent=lang('阅读配乐','Reading music');
    const shuffle=document.querySelector('#shuffle');
    shuffle.title=shuffle.textContent=lang('随机选曲','Shuffle pick');
    document.querySelector('#spotify-availability').textContent = lang(
      '站内 Spotify 选曲可顺序播放或循环。分享歌单由 Spotify 接播。遇到试听或无法播放时可打开 Spotify，完整播放取决于曲目、地区和账号。',
      'Site Spotify picks support sequential play and repeat. Spotify advances shared playlists. If the embed is limited, open the track on Spotify. Full playback depends on the track, region and account.'
    );
    const collections=dock.querySelector('.collections');
    collections.setAttribute('aria-label',lang('配乐来源','Music sources'));
    collectionButtons.find(button=>button.dataset.collection==='local').textContent=lang('预设音乐','Preset music');
    collectionButtons.find(button=>button.dataset.collection==='favorites').textContent=lang('我的收藏','Favorites');
    defaultMusic.textContent=defaultMusic.dataset.title=lang('默认背景音乐','Default background music');
    defaultMusic.dataset.game=lang('档案馆原声','Archive soundtrack');
    ambientNote.textContent=lang('档案馆原声会在浏览档案时连续循环。','The archive soundtrack loops while you browse.');
    provider.setAttribute('aria-label',lang('曲目详情','Track details'));
    retry.textContent=lang('重新加载卡片','Reload Spotify card');
    spotifySignIn.textContent=lang('登录 Spotify','Log in to Spotify');
    spotifySignIn.title=lang('在新标签页打开 Spotify 登录','Open Spotify login in a new tab');
    spotifySignInHelp.textContent=lang('登录后回到这里，重新选一次曲目。站内可播放的时长由 Spotify 决定。',
      'After signing in, return here and select a track again. Spotify determines how much plays in the embed.');
    spotifySearch.textContent=lang('搜索 Spotify 全库','Search all Spotify');
    discovery.querySelector('summary').textContent=lang('播放我的歌单或链接','Play my playlist or link');
    document.querySelector('#spotify-link-label').textContent=lang('Spotify 歌单、专辑或曲目链接','Spotify playlist, album or track link');
    document.querySelector('#spotify-load').textContent=lang('播放链接','Play link');
    document.querySelector('#spotify-link-help').textContent=lang(
      '在 Spotify 的「分享」里复制链接。可访问的歌单会用 Spotify 播放器打开。',
      'Copy the link from Spotify’s Share menu. Accessible playlists play in the Spotify embed.');
    if (!linkStatus.hidden) showLinkError();
    refreshLinkedRow();
    preferences.localize(english);
    for (const [key,zh,en] of [['previous','上一首','Previous track'],['next','下一首','Next track'],['hide','隐藏音乐栏','Hide music bar'],['restore','显示音乐栏','Show music bar']])label(dock.querySelector('[data-act="'+key+'"]'),lang(zh,en));
    const restore=dock.querySelector('[data-act=restore]');
    restore.lastChild.textContent=lang('音乐','Music');
    expand.querySelector('span').textContent=lang('曲库','Library');
    openPanel(panelOpen);
    label(seek,lang('播放进度','Playback position'));
    elapsed.setAttribute('aria-label',lang('播放时间','Elapsed time'));
    total.setAttribute('aria-label',lang('曲目时长','Track duration'));
    dock.querySelector('.queue-tracks').setAttribute('aria-label',lang('配乐曲目','Music tracks'));
    for(const row of tracks)updateTrackCredit(row);
    paintFavorites();
    filterTracks();
    setPlaying(dock.hasAttribute('data-playing'));
    displayTrack();message(hintState);
  }
  const reader = document.querySelector('#reading');
  const dock = document.querySelector('#dock');
  const transport = dock.querySelector('.transport-surface');
  transport.inert = dock.classList.contains('is-hidden');
  const panel = document.querySelector('#panel');
  const expand = document.querySelector('#expand');
  const play = document.querySelector('#pause');
  const seek = document.querySelector('#seek');
  const elapsed = document.querySelector('#time');
  const total = document.querySelector('#duration');
  const presetVolume = createPresetVolume();
  const preferences = bindMusicPreferences(dock,changed=>{
    if (changed==='repeat' && localAudio) localAudio.loop=preferences.repeat==='one';
    if (changed==='repeat') {
      syncTransportNavigation();
      if (preferences.repeat==='favorites' && !favoriteKeys.size) message('emptyFavorites');
      else if(hintState==='emptyFavorites') message('idle');
    }
    if (changed==='volume') {
      presetVolume.apply(localAudio,preferences.volume,true);
      if (ambient && tracks[index]===defaultMusic) configureAmbient(wantPlayback);
    }
    if (changed==='ambient' && ambient && tracks[index]===defaultMusic && wantPlayback) {
      configureAmbient(true);
      if (preferences.ambientEnabled) {
        void ambient.unlock().then(ready=>{
          if (tracks[index]===defaultMusic && wantPlayback && preferences.ambientEnabled) setPlaying(ready);
        });
      } else setPlaying(false);
    }
  });
  const medium = document.querySelector('#medium');
  const hint = document.querySelector('#hint');
  const source = document.querySelector('#source');
  const filter = document.querySelector('#filter');
  const collectionButtons = [...document.querySelectorAll('[data-collection]')];
  const spotifySignIn = document.querySelector('#spotify-signin');
  const spotifySignInHelp = document.querySelector('#spotify-signin-help');
  const discovery = document.querySelector('#spotify-discovery');
  const spotifySearch = document.querySelector('#spotify-search');
  const spotifyForm = document.querySelector('#spotify-import');
  const linkField = document.querySelector('#spotify-link');
  const linkStatus = document.querySelector('#spotify-link-status');
  const linkedRow = document.querySelector('#spotify-imported');
  const defaultMusic = dock.querySelector('#default-music');
  const provider = medium.closest('.provider');
  const retry = dock.querySelector('#spotify-retry');
  const ambientNote = dock.querySelector('#ambient-note');
  const licenseDetails = dock.querySelector('#license-details');
  const story = dock.querySelector('#track-story');
  const storyText = dock.querySelector('#track-story-text');
  const storyHeading = dock.querySelector('#track-story-heading');
  const storyMeta = dock.querySelector('#track-story-meta');
  const albumFallback = dock.querySelector('#spotify-album-fallback');
  const albumLink = dock.querySelector('#spotify-album');
  const officialVideo = dock.querySelector('#spotify-story-video');
  albumLink.addEventListener('click', () => pauseMusic());
  officialVideo.addEventListener('click', () => pauseMusic());
  const catalogTracks = [...dock.querySelectorAll('.queue-entry .queue-track')];
  const tracks = [...catalogTracks, defaultMusic];
  const trackKey = row => row.dataset.kind+':'+row.dataset.id;
  const favoriteStorage = 'gdx-music-favorites';
  const trackKeys = new Set(catalogTracks.map(trackKey));
  const favoriteKeys = new Set();
  readFavorites();
  source.addEventListener('click', () => {
    if (tracks[index].dataset.kind==='sp') pauseMusic();
  });
  const initial = new URLSearchParams(location.search);
  const action = requestedAction || initial.get('transport') || 'library';
  const readable = value => readableUrl(value, rootBase);
  const initialReader = readable(initial.get('read')) || new URL(base+'browse/', location.origin);
  if (archiveAudio) reader.setAttribute('data-dock-owns-audio','');
  if (inline) history.replaceState({...history.state, gdxInlineHome:true}, '');
  else history.replaceState({reader:initialReader.href}, '', initialReader.href);
  let firstLoad = !inline;
  let activeDocument;
  let previousFocus;
  let pendingUrl;
  let archiveUrl = location.href;

  function showDock(visible) {
    dock.classList.toggle('is-hidden', !visible);
    transport.inert = !visible;
    if (!visible) dismissPanel();
    if (inline) {
      document.documentElement.dataset.dockFoot=visible ? 'open' : 'hidden';
      window.dispatchEvent(new Event('resize'));
    }
    try { localStorage.setItem('gdx-dock-hidden', visible ? '0' : '1'); } catch {}
  }
  function dismissPanel() {
    panelDismissed = true;
    openPanel(false);
  }
  function openPanel(open) {
    if (open) panelDismissed = false;
    if (open && dock.classList.contains('is-hidden')) showDock(true);
    panelOpen = open;
    panel.inert = !open;
    panel.toggleAttribute('data-collapsed', !open);
    panel.hidden = false;
    syncPanelControl();
  }
  function syncPanelControl() {
    const needsSpotify = !panelOpen && needsSpotifyAttention();
    expand.toggleAttribute('data-spotify-attention', needsSpotify);
    expand.setAttribute('aria-expanded', String(panelOpen));
    expand.setAttribute('aria-controls','panel');
    expand.setAttribute('aria-label', panelOpen ? lang('收起曲库','Close track library') :
      needsSpotify ? lang('打开 Spotify 卡片继续播放','Open the Spotify card to continue') : lang('展开曲库','Open track library'));
    expand.title = expand.getAttribute('aria-label');
  }
  function setReaderVisible(show) {
    if (!inline || show === !reader.hidden) return;
    reader.hidden = !show;
    document.documentElement.toggleAttribute('data-music-reading', show);
    if (show) {
      previousFocus = document.activeElement;
      activeDocument = Array.from(document.body.children).filter(node =>
        node !== reader && node !== dock && !node.inert);
      for (const node of activeDocument) node.inert = true;
      reader.focus();
    } else {
      for (const node of activeDocument) node.inert = false;
      activeDocument = undefined;
      document.title = initialTitle;
      applyLocale(base !== rootBase);
      previousFocus?.focus({preventScroll:true});
    }
  }

  function navigate(url, push) {
    if (inline && !reader.hidden && url.href === archiveUrl) {
      if (push) history.pushState({gdxInlineHome:true}, '', url.href);
      pendingUrl = undefined;
      setReaderVisible(false);
      return;
    }
    if (inline && reader.hidden && push) archiveUrl = location.href;
    pendingUrl = url.href;
    if (push) history.pushState({reader:url.href}, '', url.href);
    // The outer document owns history. Reusing the hidden reader must not add
    // a second history entry for its previous document.
    reader.contentWindow.location.replace(url.href);
    setReaderVisible(true);
  }
  const initialTitle = document.title;
  window.addEventListener('popstate', () => {
    if (inline && history.state?.gdxInlineHome) {
      pendingUrl = undefined;
      setReaderVisible(false);
      return;
    }
    const url = readable(location.href);
    if (url && ((inline && reader.hidden) || (pendingUrl || reader.contentWindow.location.href) !== url.href))
      navigate(url,false);
  });

  function handleReaderClick(event, owner) {
    const link = clickedLink(event, owner);
    if (!link) return;
    const target = new URL(link.href);
    if (target.origin !== location.origin) {
      if (owner !== document) {link.target='_blank';link.rel='noopener';}
      return;
    }
    if (isMusicPage(target, rootBase)) {
      event.preventDefault();
      openPanel(true);
      return;
    }
    if (!readable(target) || !target.pathname.endsWith('/')) return;
    const page = readable(owner.location.href);
    if (target.pathname === page?.pathname && target.search === page.search && target.hash) return;
    event.preventDefault();
    navigate(target,true);
  }
  reader.addEventListener('gdx:reader-surface-click', () => {
    if (panelOpen) dismissPanel();
  });
  reader.addEventListener('gdx:reader-click', ({detail:event}) => handleReaderClick(event, reader.contentDocument));
  document.addEventListener('click', event => {
    if (panelOpen && !dock.contains(event.target)) dismissPanel();
  }, true);
  if (inline) document.addEventListener('click', event => {
    if (reader.hidden && !dock.contains(event.target)) handleReaderClick(event, document);
  });

  reader.addEventListener('load', () => {
    let doc, url;
    try { doc = reader.contentDocument; url = readable(reader.contentWindow.location.href); } catch { return; }
    if (!doc || !url || (inline && reader.hidden)) return;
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
    if (reader.hasAttribute('data-dock-owns-audio'))
      reader.contentWindow.postMessage({type:'gdx:music-override'}, location.origin);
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
      if (!next || pendingUrl || next.href === location.href || (inline && reader.hidden)) return;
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
  const inheritArchiveMusic = archiveAudio?.wantsMusic();
  if (inheritArchiveMusic) index = tracks.indexOf(defaultMusic);
  let collection=initial.get('collection')==='spotify' ? 'sp' : tracks[index].dataset.kind;
  try {
    const savedLink=readSpotifyLink(sessionStorage.getItem('gdx-spotify-link') || '');
    if (savedLink) setLinkedRow(savedLink);
  } catch {}
  let localAudio, ambient=archiveAudio, revision=0;
  const spotify = createSpotifyPlayer({
    host:medium,
    progress:updateProgress,
    playing:setPlaying,
    hint:message,
    ended() {
      if (preferences.repeat==='one') spotify.repeat();
      else {
        const next=nextAfterEnd();
        if (next===index) spotify.repeat();
        else if (next>=0) loadTrack(next);
        else { wantPlayback=false; message(preferences.repeat==='favorites'?'emptyFavorites':'audioReady'); }
      }
    },
  });
  let wantPlayback=Boolean(inheritArchiveMusic);
  let seeking=false;
  function setPlaying(playing) {
    dock.toggleAttribute('data-playing',playing);
    play.setAttribute('aria-label',playing?lang('暂停','Pause'):lang('播放','Play'));
    play.title=play.getAttribute('aria-label');
  }
  function trackTitle(row) {
    const {id,title}=row.dataset;
    return (!english && recordingNotes[id]?.titleZh) || title;
  }

  function updateTrackCredit(row) {
    const {game,credit}=row.dataset;
    const heading=row.querySelector('strong');
    if (heading) heading.textContent=trackTitle(row);
    const detail=row.querySelector('em');
    if (detail) detail.textContent=[musicGame(game,english),credit].filter(Boolean).join(' · ');
  }

  function readFavorites() {
    try {
      const saved=JSON.parse(localStorage.getItem(favoriteStorage));
      favoriteKeys.clear();
      if (Array.isArray(saved)) for (const key of saved) if (trackKeys.has(key)) favoriteKeys.add(key);
    } catch {}
  }

  function paintFavorite(row) {
    const button=row.nextElementSibling;
    const saved=favoriteKeys.has(trackKey(row));
    const action=saved?lang('取消收藏','Remove from favorites'):lang('收藏','Add to favorites');
    button.setAttribute('aria-pressed',String(saved));
    button.setAttribute('aria-label',action+' · '+trackTitle(row));
    button.title=action;
  }

  function paintFavorites() {
    for (const row of catalogTracks) paintFavorite(row);
  }

  function syncTransportNavigation() {
    const row=tracks[index];
    const favorites=preferences.repeat==='favorites';
    for (const [action,zh,en] of [['previous','上一首','Previous track'],['next','下一首','Next track']]) {
      const control=dock.querySelector('[data-act="'+action+'"]');
      control.disabled=row===linkedRow || (favorites ? !favoriteKeys.size : row===defaultMusic);
      control.title=row===linkedRow ? lang('在 Spotify 播放器里切换曲目','Use Spotify’s player to change tracks') : lang(zh,en);
    }
  }

  function refreshLinkedRow() {
    const {entity,linkTitle}=linkedRow.dataset;
    if (!entity) return;
    const names={
      playlist:lang('Spotify 歌单','Spotify playlist'),
      album:lang('Spotify 专辑','Spotify album'),
      track:lang('Spotify 曲目','Spotify track'),
    };
    linkedRow.dataset.title=linkedRow.querySelector('strong').textContent=linkTitle || names[entity];
    updateTrackCredit(linkedRow);
  }

  function setLinkedRow(item) {
    if (!tracks.includes(linkedRow)) tracks.push(linkedRow);
    if (linkedRow.dataset.source!==item.url) linkedRow.dataset.linkTitle='';
    Object.assign(linkedRow.dataset,{kind:'sp',id:item.id,entity:item.kind,source:item.url,game:'通过链接播放',credit:''});
    refreshLinkedRow();
    return tracks.indexOf(linkedRow);
  }

  function showLinkError() {
    linkStatus.hidden=false;
    linkField.setAttribute('aria-invalid','true');
    linkStatus.textContent=lang(
      '请粘贴 Spotify 歌单、专辑或曲目的完整分享链接。若是短链接，请先在 Spotify 打开并复制地址栏里的链接。',
      'Paste a full Spotify playlist, album or track link. If you have a short link, open it first and copy the URL from the address bar.');
  }

  async function readLinkedTitle(item) {
    const endpoint=new URL('https://open.spotify.com/oembed');
    endpoint.searchParams.set('url',item.url);
    try {
      const result=await fetch(endpoint,{credentials:'omit'});
      if(!result.ok) return;
      const {title}=await result.json();
      if (typeof title!=='string' || !title.trim() || linkedRow.dataset.source!==item.url) return;
      linkedRow.dataset.linkTitle=title.trim().slice(0,180);
      refreshLinkedRow();
      if (tracks[index]===linkedRow) displayTrack();
    } catch { /* The official player can still load even when metadata is unavailable. */ }
  }

  function displayProvider() {
    const selected = tracks[index];
    const view = collection==='favorites' && favoriteKeys.has(trackKey(selected)) ? selected.dataset.kind : collection;
    const row = selected.dataset.kind===view ? selected : view==='ambient' ? defaultMusic : null;
    const {id, game, source:href, credit='', license='', licenseUrl} = row?.dataset || {};
    const recording = recordingNotes[id];
    const isSpotify = view==='sp';
    const note = isSpotify && row!==linkedRow && listeningNote(id,game);
    provider.dataset.view = view;
    provider.toggleAttribute('data-gramophone', !isSpotify);
    // Leave the active iframe laid out even while another collection is open.
    medium.inert = !isSpotify;
    story.hidden = !isSpotify || !row;
    storyHeading.textContent = lang('曲目介绍','About the music');
    storyMeta.textContent = [row && trackTitle(row), row!==linkedRow && musicGame(game || '', english), credit].filter(Boolean).join(' · ');
    storyText.hidden = !note;
    storyText.textContent = note ? lang(...note) : '';
    albumFallback.hidden = !isSpotify || !(recording?.album || recording?.video);
    albumLink.hidden = !recording?.album;
    if (recording?.album) albumLink.href = 'https://open.spotify.com/album/'+recording.album;
    albumLink.textContent = lang('在 Spotify 专辑中打开 ↗','Open the album on Spotify ↗');
    officialVideo.hidden = !recording?.video;
    if (recording?.video) officialVideo.href = recording.video;
    officialVideo.textContent = lang('观看官方演出 ↗','Watch the official performance ↗');
    const providerNames = {
      sp: 'Spotify',
      ambient: lang('档案馆原声','Archive soundtrack'),
      favorites: lang('我的收藏','Favorites'),
      local: lang('预设音乐','Preset music'),
    };
    document.querySelector('#provider-name').textContent = providerNames[view];
    document.querySelector('#spotify-availability').hidden = !isSpotify;
    licenseDetails.hidden = isSpotify || !row;
    document.querySelector('#credit').textContent = credit;
    const licenseLink = document.querySelector('#track-license');
    licenseLink.textContent = license;
    if (licenseUrl) licenseLink.href = licenseUrl;
    else licenseLink.removeAttribute('href');
    source.hidden = !href;
    if (href) source.href = href;
    source.textContent = isSpotify ? lang('用 Spotify 打开 ↗','Open in Spotify ↗') : lang('曲目来源 ↗','Track source ↗');
    paintHint();
  }

  function displayTrack() {
    const row = tracks[index];
    const {game,kind} = row.dataset;
    const title=trackTitle(row);
    const isSpotify = kind === 'sp';
    const isAmbient = row === defaultMusic;
    const now=document.querySelector('#now');
    now.textContent=now.title=title;
    document.querySelector('#album').textContent=musicAlbum(game,kind,english);
    preferences.setProvider(isSpotify ? (row===linkedRow?'spotify-link':'spotify') : isAmbient?'ambient':'preset');
    syncTransportNavigation();
    displayProvider();
    for (const [i,track] of tracks.entries()) track.setAttribute('aria-current',String(i===index));
    if (row===linkedRow) return;
    try {
      const value=trackKey(row);
      localStorage.setItem('gdx-music-choice',value);
      localStorage.setItem('gdx-music-label',JSON.stringify({title,game,kind,value}));
    } catch {}
  }

  function filterTracks() {
    const isSpotify=collection==='sp';
    const favorites=collection==='favorites';
    const isAmbient=collection==='ambient';
    filter.placeholder=isSpotify?lang('筛选本站 Spotify 选曲','Filter site picks'):
      lang('查找曲目、游戏或音乐人','Find a track, game or artist');
    filter.setAttribute('aria-label',filter.placeholder);
    spotifySearch.href=spotifySearchUrl(filter.value);
    const terms=filter.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    for (const row of catalogTracks) {
      const {id,game,credit,title,kind} = row.dataset;
      const text = [game,musicGame(game,true),musicGame(game,false),credit,title,recordingNotes[id]?.titleZh].join(' ').toLocaleLowerCase();
      const inCollection=favorites?favoriteKeys.has(trackKey(row)):kind===collection;
      row.parentElement.hidden=!inCollection || !terms.every(term=>text.includes(term));
    }
    for (const button of collectionButtons) button.setAttribute('aria-pressed',String(button.dataset.collection===collection));
    spotifySignIn.hidden=spotifySignInHelp.hidden=discovery.hidden=!isSpotify;
    ambientNote.hidden=!isAmbient;
    filter.hidden=isAmbient;
    linkedRow.hidden=!isSpotify||!linkedRow.dataset.entity;
    const hasMatches=catalogTracks.some(row=>!row.parentElement.hidden);
    const empty=document.querySelector('#empty');
    empty.textContent=favorites && !favoriteKeys.size ? lang(...messages.emptyFavorites) : lang('没有匹配的曲目。','No matching tracks.');
    empty.hidden=hasMatches||isAmbient;
    document.querySelector('#shuffle').disabled=!hasMatches;
    displayProvider();
  }

  function adjacentTrack(offset, wrap = true) {
    if (preferences.repeat==='favorites') {
      const favorites=catalogTracks.filter(row=>favoriteKeys.has(trackKey(row)));
      if (!favorites.length) return -1;
      const candidates=offset>0?favorites:[...favorites].reverse();
      const next=candidates.find(row=>offset*(tracks.indexOf(row)-index)>0) || candidates[0];
      return tracks.indexOf(next);
    }
    const kind=tracks[index].dataset.kind;
    const siblings=tracks.filter(row=>row!==linkedRow&&row.dataset.kind===kind);
    const position=siblings.indexOf(tracks[index]);
    if (position<0 || (!wrap && (position+offset<0 || position+offset>=siblings.length))) return -1;
    return tracks.indexOf(siblings[(position+offset+siblings.length)%siblings.length]);
  }

  function nextAfterEnd() {
    return adjacentTrack(1,preferences.repeat==='all' || preferences.repeat==='favorites');
  }

  function startFavoriteQueue() {
    if (preferences.repeat!=='favorites' || wantPlayback || tracks[index]===linkedRow ||
      favoriteKeys.has(trackKey(tracks[index]))) return false;
    const next=adjacentTrack(1);
    if (next>=0) loadTrack(next);
    else {
      collection='favorites';
      filter.value='';
      filterTracks();
      openPanel(true);
      message('emptyFavorites');
    }
    return true;
  }

  function clock(seconds) {
    const n=Math.floor(Math.max(0,seconds));
    return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
  }
  function updateProgress(position,duration) {
    if (!Number.isFinite(duration)||duration<=0||!Number.isFinite(position)) return;
    seek.max=String(duration);
    seek.disabled=false;
    if (!seeking) seek.value=String(position);
    elapsed.textContent=clock(seeking?Number(seek.value):position);
    total.textContent=clock(duration);
  }

  function pauseMusic() {
    wantPlayback=false;
    localAudio?.pause();
    if (ambient) configureAmbient(false);
    spotify.pause();
    setPlaying(false);
  }

  async function playAudio(audio) {
    wantPlayback=true;
    presetVolume.apply(audio,preferences.volume,true);
    try {
      await audio.play();
    } catch (error) {
      if (audio!==localAudio || !wantPlayback) return;
      wantPlayback=false;
      setPlaying(false);
      message(error.name==='NotAllowedError'?'blockedAudio':'failedAudio');
      if (!panelDismissed) openPanel(true);
    }
  }

  function loadAudio(url) {
    const audio=document.createElement('audio');
    localAudio=audio;
    audio.preload='metadata';
    audio.loop=preferences.repeat==='one';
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
      const next=nextAfterEnd();
      if(wantPlayback && next===index) {
        audio.currentTime=0;
        void playAudio(audio);
      } else if(wantPlayback && next>=0) loadTrack(next);
      else {
        pauseMusic();
        if (preferences.repeat==='favorites' && !favoriteKeys.size) message('emptyFavorites');
      }
    }));
    audio.addEventListener('error',ifCurrent(()=>{
      wantPlayback=false;
      setPlaying(false);
      message('failedAudio');
      if (!panelDismissed) openPanel(true);
    }));
    message('loadingAudio');
    medium.append(audio);
    audio.src=url;
    void playAudio(audio);
  }

  function configureAmbient(play) {
    ambient.setPlaybackMusic(play && preferences.ambientEnabled, preferences.volume/100);
  }
  async function playAmbient() {
    const run=++revision;
    if (!ambient) {
      ambient = new TerminalAudio({gesture:false});
      ambient.setScene('archive');
    }
    if (!preferences.ambientEnabled) writeSiteSettings({music:true});
    wantPlayback=true;
    configureAmbient(true);
    message('loadingAmbient');
    const available=await ambient.unlock();
    if (run!==revision || !wantPlayback) return;
    if (available) { setPlaying(true); message('audioReady'); }
    else { wantPlayback=false; configureAmbient(false); message('blockedAudio'); }
  }

  function loadTrack(nextIndex) {
    if (nextIndex<0) return;
    const track=tracks[nextIndex].dataset;
    if (nextIndex===index && track.kind==='sp' && spotify.start(track)) return;
    if (nextIndex===index && track.kind==='ambient' && wantPlayback && preferences.ambientEnabled) return;
    revision++;
    if (!archiveAudio) window.dispatchEvent(new Event('gdx:music-override'));
    reader.setAttribute('data-dock-owns-audio','');
    reader.contentWindow.postMessage({type:'gdx:music-override'},location.origin);
    if (localAudio) {
      const previous=localAudio;
      localAudio=undefined;
      previous.pause();
      presetVolume.release();
      previous.removeAttribute('src');
      previous.load();
    }
    if (ambient && track.kind!=='ambient') configureAmbient(false);
    if (track.kind!=='sp') spotify.dispose();
    wantPlayback=true;
    index=nextIndex;
    displayTrack();
    setPlaying(false);
    seeking=false;
    seek.disabled=true;
    seek.max='1';
    seek.value='0';
    elapsed.textContent='0:00';
    total.textContent='—';
    // Remove the old native audio without detaching a running Spotify iframe.
    for (const audio of medium.querySelectorAll('audio')) audio.remove();
    if (track.kind==='local') loadAudio(track.audio);
    else if (track.kind==='ambient') void playAmbient();
    else void spotify.load({id:track.id, entity:track.entity, managed:tracks[index]!==linkedRow});
  }
  document.querySelector('#shuffle').addEventListener('click',()=>{
    const visible=catalogTracks.filter(row=>!row.parentElement.hidden);
    const choices=visible.filter(row=>row!==tracks[index]);
    const next=choices[Math.floor(Math.random()*choices.length)] || visible[0];
    if(next) loadTrack(tracks.indexOf(next));
  });
  panel.addEventListener('click',event=>{
    const favorite=event.target.closest('.track-favorite');
    if (favorite) {
      const row=favorite.previousElementSibling;
      const key=trackKey(row);
      if (favoriteKeys.has(key)) favoriteKeys.delete(key);
      else favoriteKeys.add(key);
      try {
        localStorage.setItem(favoriteStorage,JSON.stringify([...favoriteKeys]));
        notifyPortableChange();
      } catch {}
      paintFavorite(row);
      filterTracks();
      syncTransportNavigation();
      if (favorite.parentElement.hidden) collectionButtons.find(item=>item.dataset.collection==='favorites').focus({preventScroll:true});
      if (hintState==='emptyFavorites' && favoriteKeys.size) message('idle');
      return;
    }
    const row=event.target.closest('.queue-track, #default-music');
    const position=tracks.indexOf(row);
    if(position>=0) loadTrack(position);
  });
  window.addEventListener('storage',event=>{
    if (event.key!==favoriteStorage && event.key!==null) return;
    readFavorites();
    paintFavorites();
    filterTracks();
    syncTransportNavigation();
  });
  spotifyForm.addEventListener('submit',event=>{
    event.preventDefault();
    const item=readSpotifyLink(linkField.value);
    if (!item) {
      showLinkError();
      linkField.focus();
      return;
    }
    linkStatus.hidden=true;
    linkField.removeAttribute('aria-invalid');
    linkField.value=item.url;
    try { sessionStorage.setItem('gdx-spotify-link',item.uri); } catch {}
    const position=setLinkedRow(item);
    spotifyForm.closest('details').open=false;
    filterTracks();
    loadTrack(position);
    linkedRow.focus({preventScroll:true});
    if (matchMedia('(max-width:650px)').matches) {
      panel.scrollTop += source.getBoundingClientRect().top-panel.getBoundingClientRect().top-8;
    }
    void readLinkedTitle(item);
  });
  retry.addEventListener('click',()=>{
    if (tracks[index].dataset.kind!=='sp') return;
    spotify.dispose();
    loadTrack(index);
  });
  for (const button of collectionButtons) button.addEventListener('click',()=>{
    collection=button.dataset.collection;
    filterTracks();
    provider.scrollTop=0;
  });
  filter.addEventListener('input',filterTracks);
  seek.addEventListener('input',()=>{
    seeking=true;
    elapsed.textContent=clock(Number(seek.value));
  });
  seek.addEventListener('change',()=>{
    const seconds=Number(seek.value);
    if(localAudio && Number.isFinite(localAudio.duration))localAudio.currentTime=seconds;
    else spotify.seek(seconds);
    seeking=false;
  });
  seek.addEventListener('blur',()=>{seeking=false;});
  dock.addEventListener('click',event=>{
    const command=event.target.closest('[data-act]')?.dataset.act;
    switch(command) {
      case 'start':
        if (dock.hasAttribute('data-playing') || (localAudio && wantPlayback)) pauseMusic();
        else if (localAudio && !localAudio.error) void playAudio(localAudio);
        else if (tracks[index].dataset.kind==='sp' && spotify.start(tracks[index].dataset)) break;
        else if (startFavoriteQueue()) break;
        else if (tracks[index]===defaultMusic && ambient) void playAmbient();
        else loadTrack(index);
        break;
      case 'previous': if(tracks[index]!==linkedRow) loadTrack(adjacentTrack(-1));break;
      case 'next': if(tracks[index]!==linkedRow) loadTrack(adjacentTrack(1));break;
      case 'library':
        if (!panelOpen) openPanel(true);
        else dismissPanel();
        break;
      case 'hide': showDock(false);dock.querySelector('[data-act=restore]').focus();break;
      case 'restore': showDock(true);dock.querySelector('[data-act=hide]').focus();break;
    }
  });
  window.addEventListener('message',event=>{
    if(event.origin!==location.origin || (event.source!==reader.contentWindow &&
        !(inline && event.source===window))) return;
    if(event.data?.type==='gdx:open-music')openPanel(true);
    if(event.data?.type==='gdx:video-playing'){
      pauseMusic();
      message('paused');
    }
  });
  document.addEventListener('keydown',event=>{
    if (event.key==='Escape'&&panelOpen){dismissPanel();expand.focus();}
  });
  applyLocale(english);
  openPanel(action==='library');
  if (inheritArchiveMusic) {
    if (archiveAudio.stats().tracks) setPlaying(true);
    else {
      const run = revision;
      void archiveAudio.unlock().then(available => {
        if (run === revision && wantPlayback) setPlaying(available);
      });
    }
  }
  if (action==='options') preferences.focus();
  if (action==='start') {
    if (inheritArchiveMusic) pauseMusic();
    else if (!startFavoriteQueue()) loadTrack(index);
  }
  if(action==='previous'||action==='next') loadTrack(adjacentTrack(action==='previous'?-1:1));
  if (destination) navigate(destination,true);
  else if (!inline) reader.src=initialReader.href;
}
