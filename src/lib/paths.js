export const projectBase = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const sitePath = path => projectBase + path.replace(/^\/+/, '');
export const notePath = id => sitePath('notes/' + encodeURIComponent(id) + '/');
