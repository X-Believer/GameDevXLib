import { TerminalAudio, type AudioPreferences } from './audio';

// Both the lightweight entry and the terminal use the same context. Resuming
// it here preserves the real user's activation even on a slow model download.
let saved: Partial<AudioPreferences> = {};
try { saved = JSON.parse(localStorage.getItem('GameDevXLib:rhine-settings:v1') || '{}') || {}; }
catch { /* Private storage may be disabled. */ }
export const entryAudioPreferences: AudioPreferences = {
  sound: saved.sound ?? true,
  music: saved.music ?? saved.sound ?? true,
  soundVolume: saved.soundVolume ?? .55,
  musicVolume: saved.musicVolume ?? .5,
};
export const audio = new TerminalAudio();

export function unlockEntrySound() {
  if (!entryAudioPreferences.sound && !entryAudioPreferences.music) {
    entryAudioPreferences.sound = entryAudioPreferences.music = true;
  }
  audio.configure(entryAudioPreferences);
  return audio.unlock();
}
