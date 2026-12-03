function pageDocument() {
  // A reading frame stays in the same origin as its music bar. Fullscreen its
  // outer document from the same click so both stay on screen.
  const frame = window.frameElement;
  return frame?.id === 'reading' ? frame.ownerDocument : document;
}

export function pageIsFullscreen(doc = pageDocument()) {
  return Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);
}

export function fullscreenLabel(english, active) {
  return active ? (english ? 'Exit fullscreen' : '退出全屏') :
    (english ? 'Enter fullscreen' : '进入全屏');
}

function requestPageFullscreen(doc) {
  const page = doc.documentElement;
  if (doc.fullscreenElement) return doc.exitFullscreen();
  if (doc.webkitFullscreenElement) return doc.webkitExitFullscreen();
  if (doc.fullscreenEnabled && page.requestFullscreen)
    return page.requestFullscreen({navigationUI:'hide'});
  if (doc.webkitFullscreenEnabled && page.webkitRequestFullscreen)
    return page.webkitRequestFullscreen();
  throw new Error('Fullscreen unavailable');
}

function fallbackText(english) {
  if (matchMedia('(hover: none) and (pointer: coarse)').matches) {
    return english
      ? 'Fullscreen is unavailable in this mobile browser.'
      : '当前手机浏览器无法进入网页全屏。';
  }
  const mac = /Mac/i.test(navigator.userAgentData?.platform ?? navigator.platform);
  const shortcut = mac ? 'Control + Command + F' : 'F11';
  return english
    ? 'Page fullscreen is unavailable. Try ' + shortcut + ' or your browser’s fullscreen menu.'
    : '网页全屏暂不可用。可尝试 ' + shortcut + ' 或使用浏览器菜单中的全屏选项。';
}

export function bindPageFullscreen(controls) {
  const doc = pageDocument();
  const status = controls.querySelector('[role=status]');
  const english = controls.lang === 'en';
  let statusTimer;
  let pending = false;

  function sync() {
    const active = pageIsFullscreen(doc);
    const label = fullscreenLabel(english, active);
    controls.toggleAttribute('data-active', active);
    for (const button of document.querySelectorAll('[data-fullscreen-toggle]')) {
      button.setAttribute('aria-label', label);
      button.title = label;
      const text = button.querySelector('[data-fullscreen-label]');
      if (text) text.textContent = label;
    }
  }

  function reportFailure() {
    status.hidden = false;
    status.textContent = fallbackText(english);
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => { status.hidden = true; }, 6500);
  }

  document.addEventListener('click', async event => {
    if (!event.target.closest?.('[data-fullscreen-toggle]') || pending) return;
    status.hidden = true;
    pending = true;
    try {
      await requestPageFullscreen(doc);
    } catch {
      reportFailure();
    } finally {
      pending = false;
      sync();
    }
  });

  function observe() {
    doc.addEventListener('fullscreenchange', sync);
    doc.addEventListener('webkitfullscreenchange', sync);
    doc.addEventListener('webkitfullscreenerror', reportFailure);
    sync();
  }
  window.addEventListener('pageshow', observe);
  window.addEventListener('pagehide', () => {
    doc.removeEventListener('fullscreenchange', sync);
    doc.removeEventListener('webkitfullscreenchange', sync);
    doc.removeEventListener('webkitfullscreenerror', reportFailure);
  });

  controls.hidden = false;
  observe();
}
