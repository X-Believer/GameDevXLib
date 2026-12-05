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

  let provider = 'preset';
  let english = false;

  function labelScope() {
    const spotify = provider.startsWith('spotify');
    const managed = provider === 'spotify';
    controls.toggleAttribute('data-spotify', spotify);
    repeat.disabled = provider === 'spotify-link';
    if (spotify) volume.setAttribute('aria-describedby', scope.id);
    else volume.removeAttribute('aria-describedby');
    repeat.removeAttribute('aria-describedby');
    scope.textContent = english ? 'Preset volume' : '预设音量';
    scope.title = english ? 'Spotify controls its own volume' : 'Spotify 音量由平台控制';
    repeat.title = managed ? (english ? 'Repeat mode for site Spotify tracks' : '适用于本站 Spotify 选曲') :
      provider === 'spotify-link' ? (english ? 'Use repeat in the Spotify player' : '请在 Spotify 播放器中设置循环') :
      provider === 'ambient' ? (english ? 'Default music loops. Select a favorite to switch queues.' : '默认背景音乐会循环，可选择收藏曲目切换队列') : '';
  }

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
    setProvider(value) { provider=value; labelScope(); },
    focus() { repeat.focus({preventScroll:true}); },
    localize(isEnglish) {
      english=isEnglish;
      labelScope();
      repeat.setAttribute('aria-label',english?'Repeat mode':'循环模式');
      volume.setAttribute('aria-label',english?'Volume':'音量');
      for (const [value,zh,en] of [['sequence','顺序播放','Play in order'],['all','列表循环','Repeat list'],['one','单曲循环','Repeat track'],['favorites','收藏循环','Repeat favorites']]) {
        repeat.querySelector('option[value="'+value+'"]').textContent=english?en:zh;
      }
    },
  };
}
