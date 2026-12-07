export const projectBase = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const rootBase = projectBase.replace(/en\/$/, '');
export const isEnglish = rootBase !== projectBase;
export const alternateLocale = isEnglish
  ? { language: 'zh-CN', code: 'ZH-CN', label: '切换为简体中文' }
  : { language: 'en', code: 'EN-US', label: 'Switch to English' };
export function sitePath(path) {
  const clean = path.replace(/^\/+/, '');
  const shared = /^(?:rhine|social)\/|\.(?:svg|zip|png|jpe?g|webp|py|wasm)(?:[?#]|$)/i.test(clean);
  return (shared ? rootBase : projectBase) + clean;
}
export const tapeArchivePath = id => sitePath('?' + new URLSearchParams({mode: '3d', scene: 'archive', record: id}));
export const notePath = id => sitePath('notes/' + encodeURIComponent(id) + '/');
