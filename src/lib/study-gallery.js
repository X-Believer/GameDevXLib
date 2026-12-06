import { experiments } from './study-scenes.js';

const wrap = (index,count) => (index % count + count) % count;
const pad = value => String(value).padStart(2,'0');
const showMotion = () => {
  const motion = document.documentElement.dataset.surfaceMotion;
  return motion ? motion === 'on' : !matchMedia('(prefers-reduced-motion: reduce)').matches;
};

function glyphs(plot) {
  return new Map([...plot.querySelectorAll('[data-move]')].map(node => [node.dataset.move,node]));
}

function travel(previous,next) {
  const from=previous.dataset, to=next.dataset;
  if (from.angle !== undefined && to.angle !== undefined && from.angle !== to.angle) {
    return [{transform:`rotate(${from.angle}deg)`},{transform:`rotate(${to.angle}deg)`}];
  }
  const dx=Number(from.x)-Number(to.x), dy=Number(from.y)-Number(to.y);
  if (dx || dy) return [{transform:`translate(${dx}px,${dy}px)`},{transform:'translate(0,0)'}];
  return null;
}

export function mountExperiments(nav) {
  const root = nav.parentElement;
  const locale = Number(root.dataset.locale === 'en');
  const t = (zh,en) => locale ? en : zh;
  const select = nav.querySelector('select');
  const position = nav.querySelector('.study-position');
  const template = root.querySelector('#study-view');
  const sweep = [root.querySelector('header'), root.querySelector('fieldset')];
  const article = root.querySelector('.study-link');
  const articleLabel = article.querySelector('[data-study-link-label]');
  const sweepLink = article.getAttribute('href');
  const sweepLabel = articleLabel.textContent;
  const scene = template.content.cloneNode(true);
  const header = scene.querySelector('header');
  const panel = scene.querySelector('fieldset');
  const title = header.querySelector('h2');
  const diagram = panel.querySelector('svg');
  const plot = panel.querySelector('[data-plot]');
  const conditions = [...panel.querySelectorAll('input[type=radio]')];
  const readout = panel.querySelector('[role=status]');
  const play = panel.querySelector('[data-play]');
  const playLabel = play.querySelector('[data-play-label]');
  const step = panel.querySelector('[data-step]');
  const back = panel.querySelector('[data-back]');
  const timeline = panel.querySelector('[data-timeline]');
  const counter = panel.querySelector('.frame-count');
  const view = [header, panel];
  let current = 0, mode = 1, frame = 0, timer = 0, paused = false, arrival;

  function stop() {
    clearTimeout(timer);
    timer = 0;
    play.removeAttribute('data-playing');
    playLabel.textContent = t('播放','Play');
    document.removeEventListener('visibilitychange', stopWhenHidden);
  }
  function stopWhenHidden() {
    if (document.hidden) stop();
  }
  function draw(animate) {
    const experiment = experiments[current];
    const {art, text} = experiment.draw(mode, frame, t);
    const previous = animate && showMotion() ? glyphs(plot) : null;
    plot.innerHTML = art;
    if (previous) {
      for (const [key,node] of glyphs(plot)) {
        const old = previous.get(key);
        const keyframes = old && travel(old,node);
        if (keyframes) node.animate(keyframes,{duration:290,easing:'cubic-bezier(.2,.7,.25,1)'});
      }
    }
    diagram.setAttribute('aria-label', experiment.name[locale] + t('。','. ') + text);
    readout.textContent = text;
    timeline.value = frame;
    timeline.style.setProperty('--study-progress', (100*frame/(experiment.frames-1))+'%');
    timeline.setAttribute('aria-valuetext',t(`第 ${frame+1} 步，共 ${experiment.frames} 步`,`Step ${frame+1} of ${experiment.frames}`));
    back.disabled = frame === 0;
    step.title = frame === experiment.frames-1 ? t('回到起点','Return to start') : t('下一步','Next step');
    step.setAttribute('aria-label',step.title);
    counter.textContent = `${frame + 1} / ${experiment.frames}`;
  }
  function show(index, transition = true) {
    stop();
    paused = false;
    if (!current) sweep[1].dispatchEvent(new Event('study-reset'));
    const target = wrap(index,experiments.length);
    if (Boolean(current) !== Boolean(target)) {
      for (const el of current ? view : sweep) el.remove();
      article.before(...(target ? view : sweep));
    }
    current = target;
    const experiment = experiments[current];
    select.value = String(current);
    position.textContent = pad(current+1) + ' / ' + pad(experiments.length);
    root.dataset.study = experiment.id;
    if (current) {
      header.querySelector('[data-subject]').textContent = experiment.subject[locale];
      title.textContent = experiment.title[locale];
      article.href = nav.dataset.notes + experiment.slug + '/';
      articleLabel.textContent = t('查看相关档案','Read the related archive');
      mode = 1;
      frame = experiment.preview ?? experiment.frames-1;
      timeline.max = experiment.frames-1;
      conditions.forEach((radio,i)=>{
        radio.checked = i === mode;
        radio.nextElementSibling.textContent = experiment.modes[i][locale];
      });
      draw(false);
    } else {
      article.setAttribute('href',sweepLink);
      articleLabel.textContent = sweepLabel;
    }
    arrival?.cancel();
    if (transition && showMotion()) {
      arrival = (target ? panel : sweep[1]).querySelector('.study-diagram').animate([
        {opacity:.45,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'},
      ],{duration:230,easing:'ease-out'});
    }
  }
  function seek(next) {
    stop();
    paused = false;
    const animate = Math.abs(next-frame) === 1;
    frame = next;
    draw(animate);
  }
  panel.addEventListener('change', event=>{
    if (!conditions.includes(event.target)) return;
    stop();
    paused = false;
    mode = Number(event.target.value);
    draw(false);
  });
  back.addEventListener('click',()=>seek(Math.max(0,frame-1)));
  step.addEventListener('click',()=>seek(wrap(frame+1,experiments[current].frames)));
  timeline.addEventListener('input',()=>seek(Number(timeline.value)));
  play.addEventListener('click',()=>{
    if (timer) { stop(); paused = true; return; }
    if (!paused || frame === experiments[current].frames-1) frame = 0;
    paused = false;
    draw(false);
    play.setAttribute('data-playing','');
    playLabel.textContent = t('暂停','Pause');
    document.addEventListener('visibilitychange', stopWhenHidden);
    function advance() {
      if (!root.isConnected || document.hidden || root.closest('[inert],#loading.loaded')) { stop(); return; }
      frame++;
      draw(true);
      if (frame === experiments[current].frames-1) stop();
      else timer = setTimeout(advance,800);
    }
    timer = setTimeout(advance,800);
  });
  window.addEventListener('pagehide',stop);
  nav.querySelector('[data-previous]').addEventListener('click',()=>show(current-1));
  nav.querySelector('[data-next]').addEventListener('click',()=>show(current+1));
  select.addEventListener('change',()=>show(Number(select.value)));
  show(Math.floor(Math.random()*experiments.length),false);
  nav.hidden = false;
}
