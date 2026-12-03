const storageKey = 'gdx-preset-playback';

export function bindMusicPreferences(dock, onChange) {
  const controls = dock.querySelector('.transport-preferences');
  const repeat = controls.querySelector('#music-repeat');
  const volume = controls.querySelector('#music-volume');
  const level = controls.querySelector('#music-level');
  const scope = controls.querySelector('#music-preferences-scope');

  try {
    const settings = JSON.parse(localStorage.getItem(storageKey));
    if ([...repeat.options].some(option=>option.value===settings?.repeat)) repeat.value=settings.repeat;
    if (Number.isInteger(settings?.volume) && settings.volume>=0 && settings.volume<=100) volume.value=String(settings.volume);
  } catch {}

  function update() {
    controls.dataset.repeat=repeat.value;
    level.value=volume.value+'%';
    volume.setAttribute('aria-valuetext',level.value);
  }

  function save(changed) {
    update();
    try { localStorage.setItem(storageKey,JSON.stringify({repeat:repeat.value,volume:Number(volume.value)})); } catch {}
    onChange?.(changed);
  }

  repeat.addEventListener('change',()=>save('repeat'));
  volume.addEventListener('input',()=>save('volume'));
  update();

  return {
    get repeat() { return repeat.value; },
    get volume() { return Number(volume.value); },
    setSpotify(isSpotify) { controls.toggleAttribute('data-spotify',isSpotify); },
    focus() { repeat.focus({preventScroll:true}); },
    localize(english) {
      repeat.setAttribute('aria-label',english?'Repeat mode':'循环模式');
      volume.setAttribute('aria-label',english?'Volume':'音量');
      scope.textContent=english?'Presets':'预设';
      scope.title=english?'These controls set preferences for preset music':'这两个控件用于调整预设音乐';
      for (const [value,zh,en] of [['sequence','顺序播放','Play in order'],['all','列表循环','Repeat list'],['one','单曲循环','Repeat track']]) {
        repeat.querySelector('option[value="'+value+'"]').textContent=english?en:zh;
      }
    },
  };
}
