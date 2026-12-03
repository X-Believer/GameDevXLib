const launcher = document.querySelector('.music-launcher');
if (launcher && window === window.top) {
  const root = document.documentElement;
  const restore = launcher.querySelector('[data-act=restore]');
  function show(visible, focus = false) {
    root.dataset.dockFoot = visible ? 'open' : 'hidden';
    launcher.classList.toggle('is-hidden', !visible);
    if (focus) (visible ? launcher.querySelector('[data-act=hide]') : restore).focus();
    window.dispatchEvent(new Event('resize'));
  }
  let hidden = false;
  try {
    hidden = localStorage.getItem('gdx-dock-hidden') === '1';
    const track = JSON.parse(localStorage.getItem('gdx-spotify-label'));
    if (track && track.value === localStorage.getItem('gdx-music-choice')) {
      launcher.querySelector('#now').textContent = track.title;
      const english = document.documentElement.lang === 'en';
      const games = {'原神':'Genshin Impact','绝区零':'Zenless Zone Zero','崩坏：星穹铁道':'Honkai: Star Rail'};
      const labels = english ? games : Object.fromEntries(Object.entries(games).map(([zh,en]) => [en,zh]));
      const [game, platform] = track.game.split(' · ');
      launcher.querySelector('#album').textContent = [labels[game] || game,platform].filter(Boolean).join(' · ');
    }
  } catch {}
  launcher.hidden = false;
  show(!hidden);
  function launch(action) {
    const reader = new URL(location.href);
    const scene = window.rhine?.stats?.();
    if (scene && ['archive', 'detail'].includes(scene.mode)) {
      reader.searchParams.set('scene', scene.mode);
      reader.searchParams.set('record', scene.selected);
    }
    const url = new URL(launcher.dataset.launchUrl, location.origin);
    url.searchParams.set('read', reader.pathname + reader.search + reader.hash);
    url.searchParams.set('transport', action);
    const y = document.body.classList.contains('archive-folio') ? document.body.scrollTop : window.scrollY;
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
    const link = event.target.closest?.('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || link.target === '_blank') return;
    if (link.origin === location.origin && link.pathname === launcher.dataset.launchUrl) {
      event.preventDefault();
      launch('library');
    }
  });
}
