import { readSiteSettings, watchSiteSettings, writeSiteSettings } from './site-settings';
import { notifyPortableChange } from './portable-data.js';

const storageKey = 'gdx-preset-playback';
const repeatModes = [
  {value:'sequence', zh:'顺序播放', en:'Play in order'},
  {value:'all', zh:'列表循环', en:'Repeat list'},
  {value:'one', zh:'单曲循环', en:'Repeat track'},
  {value:'favorites', zh:'收藏循环', en:'Repeat favorites'},
];

export function bindMusicPreferences(dock, onChange) {
  const controls = dock.querySelector('.transport-preferences');
  const repeat = controls.querySelector('#music-repeat');
  const volume = controls.querySelector('#music-volume');
  const level = controls.querySelector('#music-level');

  function storedPlayback() {
    try { return JSON.parse(localStorage.getItem(storageKey)) || {}; } catch { return {}; }
  }
  const savedMode = repeatModes.findIndex(mode=>mode.value===storedPlayback().repeat);
  let modeIndex = savedMode < 0 ? 1 : savedMode;
  const initial = readSiteSettings();
  volume.value = String(Math.round(initial.musicVolume * 100));
  let ambientEnabled = initial.music;

  let provider = 'preset';
  let english = document.documentElement.lang === 'en';

  function labelScope() {
    const spotify = provider.startsWith('spotify');
    repeat.disabled = provider === 'spotify-link';
    volume.setAttribute('aria-label', spotify ?
      (english ? 'Preset and background music volume' : '预设和背景音乐音量') :
      (english ? 'Volume' : '音量'));
    volume.title = spotify ? (english ? 'Spotify controls its own volume' : 'Spotify 音量由平台控制') : '';
    paintRepeat();
  }

  function paintRepeat() {
    const mode = repeatModes[modeIndex];
    controls.dataset.repeat = mode.value;
    const name = (english ? 'Repeat mode' : '循环模式') + ' · ' + mode[english ? 'en' : 'zh'];
    const hint = repeat.disabled ?
      (english ? 'Use repeat in the Spotify player' : '请在 Spotify 播放器中设置循环') :
      (english ? 'Click to change' : '点击切换');
    repeat.setAttribute('aria-label', repeat.disabled ? name + ' · ' + hint : name);
    repeat.title = name + ' · ' + hint;
  }

  function paintVolume() {
    level.value=volume.value+'%';
    volume.setAttribute('aria-valuetext',level.value);
  }

  repeat.addEventListener('click',()=>{
    modeIndex = (modeIndex + 1) % repeatModes.length;
    paintRepeat();
    try {
      localStorage.setItem(storageKey, JSON.stringify({...storedPlayback(),repeat:repeatModes[modeIndex].value}));
      notifyPortableChange();
    } catch {}
    onChange?.('repeat');
  });
  window.addEventListener('storage', event => {
    if (!dock.isConnected || (event.key !== null && event.key !== storageKey)) return;
    const saved = repeatModes.findIndex(mode => mode.value === storedPlayback().repeat);
    const next = saved < 0 ? 1 : saved;
    if (next === modeIndex) return;
    modeIndex = next;
    paintRepeat();
    onChange?.('repeat');
  });
  let currentVolume = Number(volume.value);
  volume.addEventListener('input',()=>writeSiteSettings({musicVolume:Number(volume.value)/100}));
  watchSiteSettings(settings=>{
    if (!dock.isConnected) return;
    const next = Math.round(settings.musicVolume * 100);
    const volumeChanged = next !== currentVolume;
    const enabledChanged = settings.music !== ambientEnabled;
    currentVolume = next;
    ambientEnabled = settings.music;
    volume.value = String(next);
    paintVolume();
    if (volumeChanged) onChange?.('volume');
    if (enabledChanged) onChange?.('ambient');
  });
  labelScope();
  paintVolume();

  return {
    get repeat() { return repeatModes[modeIndex].value; },
    get volume() { return Number(volume.value); },
    get ambientEnabled() { return ambientEnabled; },
    setProvider(value) { provider=value; labelScope(); },
    focus() { repeat.focus({preventScroll:true}); },
    localize(isEnglish) {
      english=isEnglish;
      labelScope();
    },
  };
}
