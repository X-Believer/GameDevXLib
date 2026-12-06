import { musicAlbum } from './music-labels.js';
import { bindMusicPreferences } from './music-preferences.js';
import { clickedLink, isMusicPage, readableUrl } from './music-navigation.js';

const launcher = document.querySelector('.music-launcher');
if (launcher && window === window.top) {
  const root = document.documentElement;
  const preferences = bindMusicPreferences(launcher);
  const restore = launcher.querySelector('[data-act=restore]');
  const transport = launcher.querySelector('.transport-surface');
  function show(visible, focus = false) {
    root.dataset.dockFoot = visible ? 'open' : 'hidden';
    launcher.classList.toggle('is-hidden', !visible);
    transport.inert = !visible;
    if (focus) (visible ? launcher.querySelector('[data-act=hide]') : restore).focus();
    window.dispatchEvent(new Event('resize'));
  }
  let hidden = false;
  try {
    hidden = localStorage.getItem('gdx-dock-hidden') === '1';
    const saved=localStorage.getItem('gdx-music-choice');
    preferences.setProvider(saved?.startsWith('sp:')?'spotify':saved?.startsWith('ambient:')?'ambient':'preset');
    const track = JSON.parse(localStorage.getItem('gdx-music-label') ?? localStorage.getItem('gdx-spotify-label'));
    if (track && track.value === localStorage.getItem('gdx-music-choice')) {
      const now = launcher.querySelector('#now');
      const english = document.documentElement.lang === 'en';
      now.textContent = now.title = track.kind === 'ambient' ?
        (english?'Default background music':'默认背景音乐') : track.title;
      const game = track.kind ? track.game : track.game.replace(/ · Spotify$/, '');
      launcher.querySelector('#album').textContent = track.kind === 'ambient' ?
        (english?'Archive soundtrack':'档案馆原声') : musicAlbum(game, track.kind || 'sp', english);
    }
  } catch {}
  launcher.hidden = false;
  show(!hidden);
  const launchUrl = launcher.dataset.launchUrl;
  const rootBase = launchUrl.replace(/(?:en\/)?music\/$/, '');
  let prepared;
  let opening;
  let destination;

  function prepareInline() {
    prepared ??= Promise.all([fetch(launchUrl), import('./music-shell.js'), import('../rhine/entry-audio')])
      .then(async ([result, player, terminal]) => {
        if (!result.ok) throw new Error('Music panel unavailable');
        const template = new DOMParser().parseFromString(await result.text(), 'text/html');
        if (!template.querySelector('#dock') || !template.querySelector('#reading')) throw new Error('Music panel unavailable');
        return { template, player, terminal };
      }).catch(error => {
        prepared = undefined;
        throw error;
      });
    return prepared;
  }
  async function openHere(action) {
    const { template, player, terminal } = await prepareInline();
    const dock=document.adoptNode(template.querySelector('#dock'));
    const reader=document.adoptNode(template.querySelector('#reading'));
    reader.hidden=true;
    reader.classList.add('inline-reader');
    dock.classList.add('inline-music');
    dock.classList.toggle('is-hidden', root.dataset.dockFoot === 'hidden');
    launcher.replaceWith(reader,dock);
    player.mountMusicShell({base:template.body.dataset.base, inline:true, action, destination, archiveAudio:terminal.audio});
    if (destination || action === 'passive') return;
    const control=dock.querySelector(action==='library'?'#expand':'[data-act="'+action+'"]');
    control?.focus({preventScroll:true});
  }

  function launch(action) {
    if (document.querySelector('#viewport[data-catalog-url]')) {
      opening ??= openHere(action).catch(() => {
        if (destination) location.assign(destination.href);
        else openSeparate(action);
      });
      return;
    }
    openSeparate(action);
  }

  function openSeparate(action) {
    const reader = new URL(location.href);
    const scene = window.rhine?.stats?.();
    if (scene && ['archive', 'detail'].includes(scene.mode)) {
      reader.searchParams.set('scene', scene.mode);
      reader.searchParams.set('record', scene.selected);
    }
    const url = new URL(launchUrl, location.origin);
    url.searchParams.set('read', reader.pathname + reader.search + reader.hash);
    url.searchParams.set('transport', action);
    const y = document.querySelector('.folio-scroll')?.scrollTop ?? window.scrollY;
    if (y > 0) url.searchParams.set('y', String(Math.round(y)));
    const demo = document.querySelector('.study-navigator select');
    if (demo) url.searchParams.set('demo', demo.value);
    try { localStorage.removeItem('gdx-dock-hidden'); } catch {}
    location.assign(url);
  }
  launcher.addEventListener('click', event => {
    const action = event.target.closest('[data-act]')?.dataset.act;
    if (!action) return;
    if (action === 'hide' || action === 'restore') {
      const hidden = action === 'hide';
      show(!hidden, true);
      try { localStorage.setItem('gdx-dock-hidden', hidden ? '1' : '0'); } catch {}
    } else launch(action);
  });
  document.addEventListener('click', event => {
    const link = launcher.isConnected && clickedLink(event, document);
    if (!link) return;
    if (isMusicPage(new URL(link.href), rootBase)) {
      event.preventDefault();
      launch('library');
      return;
    }
    if (!link.closest('#stage[data-mode="archive"], #stage[data-mode="detail"]')) return;
    const target = readableUrl(link.href, rootBase);
    if (!target?.pathname.endsWith('/') || target.pathname === location.pathname) return;
    event.preventDefault();
    destination = target;
    launch('passive');
  });
  // Warm the reader only when the pointer or keyboard reaches a link out of the tape scene.
  if (document.querySelector('#viewport[data-catalog-url]') && !navigator.connection?.saveData) {
    const warm = event => {
      const link = event.target.closest?.('#stage[data-mode="archive"] a[href], #stage[data-mode="detail"] a[href]');
      if (!launcher.isConnected || !link || link.href === location.href || link.origin !== location.origin ||
          !link.pathname.startsWith(rootBase) || link.pathname === location.pathname) return;
      void prepareInline().catch(() => {});
    };
    document.addEventListener('pointerover', warm);
    document.addEventListener('focusin', warm);
  }
}
