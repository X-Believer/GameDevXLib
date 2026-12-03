import { experiments } from './study-scenes.js';

export function mountExperiments(nav) {
  const root = nav.parentElement;
  const select = nav.querySelector('select');
  const template = root.querySelector('#study-view');
  const sweep = [root.querySelector('header'), root.querySelector('fieldset'), root.querySelector('.study-link')];
  const scene = template.content.cloneNode(true);
  const header = scene.querySelector('header');
  const panel = scene.querySelector('fieldset');
  const article = scene.querySelector('a');
  const title = header.querySelector('h2');
  const diagram = panel.querySelector('svg');
  const plot = panel.querySelector('[data-plot]');
  const conditions = [...panel.querySelectorAll('input')];
  const readout = panel.querySelector('[role=status]');
  const play = panel.querySelector('[data-play]');
  const step = panel.querySelector('[data-step]');
  const counter = panel.querySelector('.frame-count');
  const view = [header, panel, article];
  let current = 0, mode = 1, frame = 0, timer = 0;

  function stop() {
    clearTimeout(timer);
    timer = 0;
    play.textContent = '播放一次';
    document.removeEventListener('visibilitychange', stopWhenHidden);
  }
  function stopWhenHidden() {
    if (document.hidden) stop();
  }
  function draw() {
    const experiment = experiments[current];
    const {art, text} = experiment.draw(mode, frame);
    plot.innerHTML = art;
    diagram.setAttribute('aria-label', experiment.name + '。' + text);
    readout.textContent = text;
    step.textContent = frame === experiment.frames - 1 ? '回到起点' : '下一步';
    counter.textContent = `${frame + 1} / ${experiment.frames}`;
  }
  function show(index) {
    stop();
    if (!current) sweep[1].dispatchEvent(new Event('change')); // Stop the original sweep's animation.
    const target = (index + experiments.length) % experiments.length;
    if (Boolean(current) !== Boolean(target)) {
      for (const el of current ? view : sweep) el.remove();
      root.append(...(target ? view : sweep));
    }
    current = target;
    select.value = String(current);
    if (!current) return;
    const experiment = experiments[current];
    header.querySelector('[data-subject]').textContent = experiment.subject;
    title.textContent = experiment.title;
    article.href = nav.dataset.notes + experiment.slug + '/';
    article.querySelector('b').textContent = experiment.link;
    mode = 1;
    frame = experiment.preview ?? experiment.frames - 1;
    conditions.forEach((radio,i)=>{
      radio.checked = i === mode;
      radio.nextElementSibling.textContent = experiment.modes[i];
    });
    draw();
  }
  panel.addEventListener('change', event=>{
    if (!conditions.includes(event.target)) return;
    stop();
    mode = Number(event.target.value);
    draw();
  });
  step.addEventListener('click', ()=>{
    stop();
    frame = (frame + 1) % experiments[current].frames;
    draw();
  });
  play.addEventListener('click', ()=>{
    if (timer) { stop(); return; }
    frame = 0;
    draw();
    play.textContent = '停止播放';
    document.addEventListener('visibilitychange', stopWhenHidden);
    function advance() {
      if (!root.isConnected || document.hidden) { stop(); return; }
      frame++;
      draw();
      if (frame === experiments[current].frames - 1) stop();
      else timer = setTimeout(advance, 900);
    }
    timer = setTimeout(advance, 900);
  });
  nav.querySelector('[data-previous]').addEventListener('click',()=>show(current-1));
  nav.querySelector('[data-next]').addEventListener('click',()=>show(current+1));
  select.addEventListener('change',()=>show(Number(select.value)));
  show(Math.floor(Math.random()*experiments.length));
  nav.hidden = false;
}

