// Discrete modes change only at queried positions. Only the sweep visits the space between frames.
(() => {
  const panel = document.currentScript.closest(".entry-study").querySelector("fieldset");
  const controls = panel.querySelector('.query-transport');
  const play = controls.querySelector('[data-play]');
  const step = controls.querySelector('[data-step]');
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
      [0, '球心 0 cm。起点取样，与墙分离。'],
      [distance, '球心 20 cm。终点也与墙分离，两次取样遗漏了中间的墙。'],
    ],
    mid: [
      [0, '球心 0 cm。第一次取样，与墙分离。'],
      [distance / 2, '球心 10 cm。中点取样发现重叠，此时球心已在墙内。'],
      [distance, '球心 20 cm。终点已分离，中点的那次查询记录了重叠。'],
    ],
    sweep: [
      [0, '从 0 cm 向 20 cm 扫掠，查询球的半径为 1 cm。'],
      [hit / 2, '球心经过 4 cm，仍未触墙。这里是同一次扫掠的过程示意。'],
      [hit, '首次命中在全程 40%。球心止于 8 cm，球面接触墙的 9 cm 处。'],
    ],
  };
  const selection = () => panel.querySelector('input:checked').value;
  let index = -1;
  let timer = 0;
  let animation = 0;
  let playing = false;

  function stop() {
    clearTimeout(timer);
    cancelAnimationFrame(animation);
    document.removeEventListener('visibilitychange', resetWhenHidden);
    playing = false;
    play.textContent = '播放一次';
  }
  function resetWhenHidden() {
    if (document.hidden) reset();
  }
  function reset() {
    stop();
    index = -1;
    delete panel.dataset.frame;
    caption.textContent = '';
    counter.textContent = '';
    step.textContent = '逐步查看';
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
    counter.textContent = `${index + 1} / ${frames.length}`;
    step.textContent = index === frames.length - 1 ? '回到起点' : '下一步';
  }
  function advance() {
    if (!panel.isConnected || document.hidden) { reset(); return; }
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
    if (playing) { reset(); return; }
    showFrame(0);
    play.textContent = '停止播放';
    playing = true;
    document.addEventListener('visibilitychange', resetWhenHidden);
    timer = window.setTimeout(advance, 900);
  });
  step.addEventListener('click', () => {
    stop();
    showFrame((index + 1) % modes[selection()].length);
  });
  panel.addEventListener('change', reset);
  controls.hidden = false;
})();
