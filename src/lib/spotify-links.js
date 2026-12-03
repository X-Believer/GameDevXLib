const webRoot = 'https://open.spotify.com';
const supportedEntity = /^(track|album|playlist)$/;
const spotifyId = /^[a-zA-Z0-9]{22}$/;

export function readSpotifyLink(value) {
  const text = value.trim();
  let parts;
  if (text.startsWith('spotify:')) {
    parts = text.split(':').slice(1);
  } else {
    try {
      const url = new URL(text);
      if (url.origin !== webRoot || url.username || url.password) return;
      parts = url.pathname.split('/').filter(Boolean);
      if (/^intl-[a-z-]+$/i.test(parts[0])) parts.shift();
      if (parts[0] === 'embed') parts.shift();
    } catch { return; }
  }
  const [kind,id] = parts;
  if (parts.length!==2 || !supportedEntity.test(kind) || !spotifyId.test(id)) return;
  return {kind,id,uri:`spotify:${kind}:${id}`,url:`${webRoot}/${kind}/${id}`};
}

export function spotifySearchUrl(value) {
  const terms = value.trim();
  return terms ? webRoot+'/search/'+encodeURIComponent(terms) : webRoot+'/search';
}
