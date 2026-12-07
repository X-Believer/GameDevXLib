import { notifyPortableChange } from './portable-data.js';

const key = "GameDevXLib:reading-list:v1";
const valid = (id) =>
  typeof id === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id);
export function savedEntries() {
  try {
    const raw = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(raw) ? [...new Set(raw.filter(valid))] : [];
  } catch {
    return [];
  }
}
export function toggleSaved(id) {
  if (!valid(id)) throw new Error("Invalid archive identifier");
  const ids = savedEntries();
  const updated = ids.includes(id) ? ids.filter((v) => v !== id) : [id, ...ids];
  localStorage.setItem(key, JSON.stringify(updated));
  notifyPortableChange();
  return updated.includes(id);
}
export function watchList(render) {
  window.addEventListener("pageshow", render);
  window.addEventListener("storage", (event) => {
    if (!event.key || event.key === key) render();
  });
  render();
}
