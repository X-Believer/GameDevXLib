import { notifyPortableChange } from './portable-data.js';

const prefix = 'GameDevXLib:interview:v1:';
export const practiceLabels = { review: '待复习', ready: '能独立讲清' };

export function getPracticeState(id) {
  try {
    const value = localStorage.getItem(prefix + id);
    return Object.hasOwn(practiceLabels, value) ? value : '';
  } catch { return ''; }
}

export function setPracticeState(id, state) {
  if (state) localStorage.setItem(prefix + id, state);
  else localStorage.removeItem(prefix + id);
  notifyPortableChange();
}

export function watchPractice(render) {
  window.addEventListener('pageshow', render);
  window.addEventListener('storage', event => {
    if (event.key === null || event.key.startsWith(prefix)) render();
  });
  render();
}
