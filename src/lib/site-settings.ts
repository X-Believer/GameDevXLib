import {
  createMotionPreferences,
  motionPresetFor,
  sameMotion,
  type MotionPreferences,
  type StoredMotion,
} from '../rhine/motion-preferences';
import { notifyPortableChange } from './portable-data.js';

export const terminalSettingsKey = 'GameDevXLib:rhine-settings:v1';
const settingsEvent = 'gdx:site-settings';
type Stored = {
  colorTheme?: string;
  sound?: boolean;
  music?: boolean;
  soundVolume?: number;
  musicVolume?: number;
  sharedMusicVolume?: boolean;
  motion?: StoredMotion;
  reduced?: boolean;
};
export type SiteSettings = {
  colorTheme: 'light' | 'dark';
  sound: boolean;
  music: boolean;
  soundVolume: number;
  musicVolume: number;
  motion: MotionPreferences;
};

let unsaved: Record<string, unknown> = {};
let applied: SiteSettings | undefined;

function readObject(key: string): Record<string, unknown> {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? 'null');
    if (value && typeof value === 'object' && !Array.isArray(value)) return value;
  } catch { /* Storage can be unavailable in private or embedded browsing. */ }
  return {};
}

export function readSiteSettings(): SiteSettings {
  const stored: Stored = { ...readObject(terminalSettingsKey), ...unsaved };
  const legacyVolume = readObject('gdx-preset-playback').volume;
  const savedDockVolume = typeof legacyVolume === 'number' && Number.isInteger(legacyVolume) &&
    legacyVolume >= 0 && legacyVolume <= 100 ? legacyVolume / 100 : undefined;
  const level = (value: unknown, fallback: number) =>
    typeof value === 'number' && Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : fallback;
  const preferReduced = typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  return {
    colorTheme: stored.colorTheme === 'light' ? 'light' : 'dark',
    sound: typeof stored.sound === 'boolean' ? stored.sound : true,
    music: typeof stored.music === 'boolean' ? stored.music : stored.sound !== false,
    soundVolume: level(stored.soundVolume, .55),
    musicVolume: !stored.sharedMusicVolume && savedDockVolume !== undefined
      ? savedDockVolume : level(stored.musicVolume, .55),
    motion: createMotionPreferences(stored.motion, stored.reduced ?? preferReduced),
  };
}

export function refreshSiteSettings() {
  const next = readSiteSettings();
  const previous = applied;
  const root = document.documentElement;
  const themeChanged = previous?.colorTheme !== next.colorTheme;
  const motionChanged = !previous || !sameMotion(previous.motion, next.motion);
  if (themeChanged) {
    root.dataset.siteTheme = next.colorTheme;
    document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', 'only ' + next.colorTheme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next.colorTheme === 'light' ? '#f4f1ea' : '#11181b');
  }
  if (motionChanged) {
    root.dataset.siteMotion = motionPresetFor(next.motion);
    root.dataset.surfaceMotion = next.motion.surfaceTransitions ? 'on' : 'off';
  }
  applied = next;
  if (themeChanged || motionChanged || previous?.sound !== next.sound || previous?.music !== next.music ||
      previous?.soundVolume !== next.soundVolume || previous?.musicVolume !== next.musicVolume) {
    document.dispatchEvent(new CustomEvent(settingsEvent, {detail:next}));
  }
}

export function writeSiteSettings(patch: Partial<SiteSettings> & Record<string, unknown>) {
  const update = patch.musicVolume === undefined ? patch : { ...patch, sharedMusicVolume:true };
  const persisted = readObject(terminalSettingsKey);
  const stored = { ...persisted, ...unsaved, ...update };
  try {
    localStorage.setItem(terminalSettingsKey, JSON.stringify(stored));
    unsaved = {};
    // Archive rendering controls write the same object. Only portable edits
    // should schedule a sync, including the first explicit selection of a default.
    if (persisted.colorTheme !== stored.colorTheme || persisted.reduced !== stored.reduced ||
        JSON.stringify(persisted.motion) !== JSON.stringify(stored.motion)) notifyPortableChange();
  } catch {
    unsaved = { ...unsaved, ...update };
  }
  refreshSiteSettings();
}

export function watchSiteSettings(listener: (settings: SiteSettings) => void, options?: AddEventListenerOptions) {
  document.addEventListener(settingsEvent, (event) => listener((event as CustomEvent<SiteSettings>).detail), options);
}
