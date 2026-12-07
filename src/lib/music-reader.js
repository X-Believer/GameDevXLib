import { clickedLink, isMusicPage, readableUrl } from './music-navigation.js';

// The outer document owns history and the player. The iframe can replace its
// reading document without replacing either the audio source or the archive.
export function mountMusicReader({ reader, dock, base, inline, initial, destination,
  ownsArchiveAudio, onLocale, onOpenLibrary, onReadingSurface }) {
  const rootBase = base.replace(/en\/$/, '');
  const initialTitle = document.title;
  const readable = value => readableUrl(value, rootBase);
  const initialReader = readable(initial.get('read')) || new URL(base + 'browse/', location.origin);
  const entryPaths = [rootBase, rootBase + 'en/'];
  const entryDestinations = [...entryPaths, rootBase + 'browse/', rootBase + 'en/browse/'];
  let firstLoad = !inline;
  let hiddenElements = [];
  let previousFocus;
  let pendingUrl;
  let archiveUrl = location.href;

  if (ownsArchiveAudio) reader.setAttribute('data-dock-owns-audio', '');
  if (inline) history.replaceState({ ...history.state, gdxInlineHome: true }, '');
  else history.replaceState({ reader: initialReader.href }, '', initialReader.href);

  function setReaderVisible(show) {
    if (!inline || show === !reader.hidden) return;
    reader.hidden = !show;
    document.documentElement.toggleAttribute('data-music-reading', show);
    if (show) {
      previousFocus = document.activeElement;
      hiddenElements = [...document.body.children].filter(node => !node.inert && node !== reader && node !== dock);
      for (const node of hiddenElements) node.inert = true;
      reader.focus();
    } else {
      for (const node of hiddenElements) node.inert = false;
      hiddenElements = [];
      document.title = initialTitle;
      onLocale(base !== rootBase);
      previousFocus?.focus({ preventScroll: true });
    }
  }

  function navigate(url, push) {
    if (inline && !reader.hidden && url.href === archiveUrl) {
      if (push) history.pushState({ gdxInlineHome: true }, '', url.href);
      pendingUrl = undefined;
      setReaderVisible(false);
      return;
    }
    if (inline && reader.hidden && push) archiveUrl = location.href;
    pendingUrl = url.href;
    if (push) history.pushState({ reader: url.href }, '', url.href);
    reader.contentWindow.location.replace(url.href);
    setReaderVisible(true);
  }

  function handleClick(event, owner) {
    const link = clickedLink(event, owner);
    if (!link) return;
    const target = new URL(link.href);
    if (target.origin !== location.origin) {
      if (owner !== document) {
        link.target = '_blank';
        link.rel = 'noopener';
      }
      return;
    }
    if (isMusicPage(target, rootBase)) {
      event.preventDefault();
      onOpenLibrary();
      return;
    }
    if (!readable(target) || !target.pathname.endsWith('/')) return;
    const current = readable(owner.location.href);
    if (target.pathname === current?.pathname && target.search === current.search && target.hash) return;
    event.preventDefault();
    navigate(target, true);
  }

  window.addEventListener('popstate', () => {
    if (inline && history.state?.gdxInlineHome) {
      pendingUrl = undefined;
      setReaderVisible(false);
      return;
    }
    const url = readable(location.href);
    if (url && ((inline && reader.hidden) || (pendingUrl || reader.contentWindow.location.href) !== url.href)) {
      navigate(url, false);
    }
  });
  reader.addEventListener('gdx:reader-surface-click', onReadingSurface);
  reader.addEventListener('gdx:reader-click', ({ detail }) => handleClick(detail, reader.contentDocument));
  if (inline) document.addEventListener('click', event => {
    if (reader.hidden && !dock.contains(event.target)) handleClick(event, document);
  });

  reader.addEventListener('load', () => {
    let url;
    try { url = readable(reader.contentWindow.location.href); } catch { return; }
    const doc = reader.contentDocument;
    if (!doc || !url || (inline && reader.hidden)) return;
    if (pendingUrl && pendingUrl !== url.href) {
      const expected = new URL(pendingUrl);
      const initiated = reader.contentWindow.performance.getEntriesByType('navigation')[0]?.name;
      // A stale iframe load must not replace the outer URL. A normalized search
      // URL and a saved locale or lightweight-mode redirect are valid loads.
      const entryRedirect = entryPaths.includes(expected.pathname) && entryDestinations.includes(url.pathname);
      expected.hash = '';
      if (initiated !== expected.href && !entryRedirect) return;
    }
    pendingUrl = undefined;
    history.replaceState({ reader: url.href }, '', url.href);
    document.title = doc.title;
    if (ownsArchiveAudio) reader.contentWindow.postMessage({ type: 'gdx:music-override' }, location.origin);
    onLocale(url.pathname.startsWith(rootBase + 'en/'));
    if (firstLoad) {
      firstLoad = false;
      const y = Number(initial.get('y'));
      if (y > 0 && Number.isFinite(y)) reader.contentWindow.scrollTo(0, y);
      const demo = doc.querySelector('.study-navigator select');
      const savedDemo = initial.get('demo');
      if (demo && [...demo.options].some(option => option.value === savedDemo)) {
        demo.value = savedDemo;
        demo.dispatchEvent(new Event('change'));
      }
    }
    function syncAddress() {
      const next = readable(reader.contentWindow.location.href);
      if (!next || pendingUrl || next.href === location.href || (inline && reader.hidden)) return;
      history.replaceState({ reader: next.href }, '', next.href);
    }
    for (const event of ['hashchange', 'popstate', 'gdx:reader-location']) {
      reader.contentWindow.addEventListener(event, syncAddress);
    }
  });

  if (destination) navigate(destination, true);
  else if (!inline) reader.src = initialReader.href;
}
