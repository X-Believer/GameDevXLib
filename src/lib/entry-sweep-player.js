// Discrete modes change only at queried positions. Only the sweep visits the space between frames.
(() => {
  const root = document.currentScript.closest(".entry-study");
  const panel = root.querySelector("fieldset");
  const t = (zh,en) => root.dataset.locale === 'en' ? en : zh;
  const controls = panel.querySelector('.query-transport');
  const play = controls.querySelector('[data-play]');
  const playLabel = play.querySelector('[data-play-label]');
  const step = controls.querySelector('[data-step]');
  const back = controls.querySelector('[data-back]');
  const timeline = controls.querySelector('[data-timeline]');
  const counter = controls.querySelector('.frame-count');
  const caption = panel.querySelector('.frame-caption');
  const ball = panel.querySelector('.live-ball');
  const trace = panel.querySelector('.live-trace line');
  const [startX, startY] = panel.dataset.start.split(' ').map(Number);
  const [endX, endY] = panel.dataset.end.split(' ').map(Number);
  const distance = Number(panel.dataset.distance);
  const hit = Number(panel.dataset.hit);
  const reduce = () => {
    const motion = document.documentElement.dataset.surfaceMotion;
    return motion ? motion === 'off' : matchMedia('(prefers-reduced-motion: reduce)').matches;
  };
  const position = (x) => {
    const t = x / distance;
    const dx = (endX - startX) * t;
    const dy = (endY - startY) * t;
    ball.setAttribute('transform', `translate(${startX + dx} ${startY + dy})`);
    trace.setAttribute('x2', String(dx));
    trace.setAttribute('y2', String(dy));
  };

  const modes = {
    ends: [
      [0, t('球心 0 cm。起点取样，与墙分离。','Center at 0 cm. The start sample is clear.')],
      [distance, t('球心 20 cm。终点也与墙分离，两次取样遗漏了中间的墙。','Center at 20 cm. The end sample is clear, so both samples miss the wall between them.')],
    ],
    mid: [
      [0, t('球心 0 cm。第一次取样，与墙分离。','Center at 0 cm. The first sample is clear.')],
      [distance / 2, t('球心 10 cm。中点取样发现重叠，此时球心已在墙内。','Center at 10 cm. The midpoint finds an overlap with the center already inside the wall.')],
      [distance, t('球心 20 cm。终点已分离，中点的那次查询记录了重叠。','Center at 20 cm. The end is clear; only the midpoint recorded an overlap.')],
    ],
    sweep: [
      [0, t('从 0 cm 向 20 cm 扫掠，查询球的半径为 1 cm。','Sweep a sphere with a 1 cm radius from 0 toward 20 cm.')],
      [hit / 2, t('球心经过 4 cm，仍未触墙。这里是同一次扫掠的过程示意。','The moving sphere passes 4 cm without touching the wall.')],
      [hit, t('首次命中在全程 40%。球心止于 8 cm，球面接触墙的 9 cm 处。','The first hit is 40% along the sweep. The center stops at 8 cm, touching the wall at 9 cm.')],
    ],
  };
  const selection = () => panel.querySelector('input:checked').value;
  let index = -1;
  let timer = 0;
  let animation = 0;
  let playing = false;
  let paused = false;

  function progress(count) {
    back.disabled = index <= 0;
    step.title = index === count-1 ? t('回到起点','Return to start') : t('下一步','Next step');
    step.setAttribute('aria-label',step.title);
    timeline.max = count-1;
    timeline.value = Math.max(0,index);
    timeline.style.setProperty('--study-progress', (100*Math.max(0,index)/(count-1))+'%');
    timeline.setAttribute('aria-valuetext',index<0 ? t('结果预览','Result preview')
      : t(`第 ${index+1} 步，共 ${count} 步`,`Step ${index+1} of ${count}`));
    counter.textContent = `${index<0?'–':index+1} / ${count}`;
  }

  function stop() {
    clearTimeout(timer);
    cancelAnimationFrame(animation);
    document.removeEventListener('visibilitychange', resetWhenHidden);
    playing = false;
    play.removeAttribute('data-playing');
    playLabel.textContent = t('播放','Play');
  }
  function resetWhenHidden() {
    if (document.hidden) reset();
  }
  function reset() {
    stop();
    paused = false;
    index = -1;
    delete panel.dataset.frame;
    caption.textContent = '';
    progress(modes[selection()].length);
  }
  function showFrame(next) {
    const mode = selection();
    const frames = modes[mode];
    index = next;
    const [x, text] = frames[index];
    position(x);
    panel.dataset.frame = mode === 'sweep' && x === hit ? 'contact'
      : mode === 'mid' && x === distance / 2 ? 'overlap' : 'clear';
    caption.textContent = text;
    progress(frames.length);
  }
  function advance() {
    if (!panel.isConnected || document.hidden || root.closest('[inert],#loading.loaded')) { reset(); return; }
    const frames = modes[selection()];
    const next = index + 1;
    const finish = () => {
      showFrame(next);
      if (next === frames.length - 1) stop();
      else timer = window.setTimeout(advance, 900);
    };
    if (selection() !== 'sweep' || reduce()) { finish(); return; }
    const start = performance.now();
    const from = frames[index][0], to = frames[next][0];
    const move = (now) => {
      const t = Math.min(1, (now - start) / 520);
      position(from + (to - from) * t);
      if (t === 1 || reduce()) finish();
      else animation = requestAnimationFrame(move);
    };
    animation = requestAnimationFrame(move);
  }

  play.addEventListener('click', () => {
    if (playing) { stop(); showFrame(index); paused = true; return; }
    if (!paused || index === modes[selection()].length-1) showFrame(0);
    paused = false;
    play.setAttribute('data-playing','');
    playLabel.textContent = t('暂停','Pause');
    playing = true;
    document.addEventListener('visibilitychange', resetWhenHidden);
    timer = window.setTimeout(advance, 900);
  });
  step.addEventListener('click', () => {
    stop();
    paused = false;
    showFrame((index + 1) % modes[selection()].length);
  });
  back.addEventListener('click', () => {
    stop();
    paused = false;
    showFrame(Math.max(0,index-1));
  });
  timeline.addEventListener('input', () => {
    stop();
    paused = false;
    showFrame(Number(timeline.value));
  });
  panel.addEventListener('change',event => { if (event.target.name === 'entry-query') reset(); });
  panel.addEventListener('study-reset',reset);
  window.addEventListener('pagehide',stop);
  progress(modes[selection()].length);
  controls.hidden = false;
})();
