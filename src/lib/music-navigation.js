export function clickedLink(event, owner) {
  const link = event.target.closest?.('a[href]');
  if (!link || link.ownerDocument !== owner || event.defaultPrevented || event.button !== 0 ||
      event.ctrlKey || event.shiftKey || event.altKey || event.metaKey || link.hasAttribute('download') ||
      (link.target && link.target !== '_self')) return null;
  return link;
}

export function isMusicPage(url, rootBase) {
  return url.origin === location.origin &&
    /^(?:en\/)?music(?:\/index\.html|\/)?$/.test(url.pathname.slice(rootBase.length)) &&
    url.pathname.startsWith(rootBase);
}

export function readableUrl(value, rootBase) {
  if (!value) return null;
  try {
    const url = new URL(value, location.origin);
    return url.origin === location.origin && url.pathname.startsWith(rootBase) && !isMusicPage(url, rootBase) ? url : null;
  } catch {
    return null;
  }
}
