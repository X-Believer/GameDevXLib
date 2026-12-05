export const terminalSettingsKey = 'GameDevXLib:rhine-settings:v1';

function readSettings() {
  try {
    const value = JSON.parse(localStorage.getItem(terminalSettingsKey));
    if (value && typeof value === 'object' && !Array.isArray(value)) return value;
  } catch { /* Older preferences or blocked storage can use the current default. */ }
  return {};
}

export function readSiteTheme() {
  return readSettings().colorTheme === 'light' ? 'light' : 'dark';
}

export function applySiteTheme(theme) {
  const root = document.documentElement;
  if ((root.dataset.siteTheme || 'dark') === theme) return;
  root.dataset.siteTheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f4f1ea' : '#11181b');
  document.dispatchEvent(new CustomEvent('gdx:site-theme', {detail:theme}));
}

export function selectSiteTheme(theme) {
  try {
    const preferences = readSettings();
    localStorage.setItem(terminalSettingsKey, JSON.stringify({...preferences, colorTheme:theme}));
  } catch { /* Keep the choice for this document when persistence is unavailable. */ }
  applySiteTheme(theme);
}
