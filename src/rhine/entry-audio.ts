import { TerminalAudio, type AudioPreferences } from './audio';
import { readSiteSettings, watchSiteSettings } from '../lib/site-settings';

// Both the lightweight entry and the terminal use the same context. Resuming
// it here preserves the real user's activation even on a slow model download.
const saved = readSiteSettings();
export const entryAudioPreferences: AudioPreferences = {
  sound: saved.sound,
  music: saved.music,
  soundVolume: saved.soundVolume,
  musicVolume: saved.musicVolume,
};
export const audio = new TerminalAudio();
watchSiteSettings(({sound, music, soundVolume, musicVolume}) => {
  Object.assign(entryAudioPreferences,{sound,music,soundVolume,musicVolume});
});

const frame = window.frameElement;
audio.setMusicMuted(frame?.id === 'reading' && frame.hasAttribute('data-dock-owns-audio'));
window.addEventListener('gdx:music-override', () => audio.setMusicMuted(true));
window.addEventListener('message', event => {
  if (event.origin === location.origin && event.source === window.parent &&
      frame?.id === 'reading' && event.data?.type === 'gdx:music-override') {
    audio.setMusicMuted(true);
  }
});

export function unlockEntrySound() {
  if (!entryAudioPreferences.sound && !entryAudioPreferences.music) {
    entryAudioPreferences.sound = entryAudioPreferences.music = true;
  }
  audio.configure(entryAudioPreferences);
  return audio.unlock();
}
