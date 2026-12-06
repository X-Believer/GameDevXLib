import { parseTraceField, ruleDetails, validateInputs } from './leetcode-custom-input.js';

const html = (tag, name, text) => {
  const node = document.createElement(tag);
  if (name) node.className = name;
  if (text !== undefined) node.textContent = String(text);
  return node;
};
const svg = (tag, attrs) => {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
};
function format(value) {
  if (value === null || value === undefined) return '—';
  if (Array.isArray(value)) return '[' + value.map(format).join(', ') + ']';
  if (value?.k === 'tree') return value.v.length ? value.v[0][2] : '∅';
  if (value?.k === 'size') return 'size = ' + value.v;
  if (value?.k) return format(value.v);
  return String(value);
}

function treeGraph(nodes) {
  const depth = Math.max(0, ...nodes.map(node => node[0]));
  const graph = svg('svg', {viewBox: '0 0 400 ' + (42 + 35*depth), class: 'trace-tree', role: 'img',
    'aria-label': nodes.map(node => 'L'+node[0]+' #'+node[1]+': '+node[2]).join(', ')});
  const center = (layer, slot) => [(slot+.5) * 400 / 2**layer, 20 + layer*35];
  const positions = new Set(nodes.map(([layer, slot]) => layer + ':' + slot));
  for (const [layer, slot] of nodes) {
    if (!layer || !positions.has((layer-1) + ':' + Math.floor(slot/2))) continue;
    const [x1, y1] = center(layer-1, Math.floor(slot/2));
    const [x2, y2] = center(layer, slot);
    graph.append(svg('line', {x1,y1,x2,y2}));
  }
  for (const [layer, slot, value] of nodes) {
    const [x, y] = center(layer, slot);
    const label = svg('text', {x,y,'text-anchor':'middle','dominant-baseline':'central'});
    label.textContent = value;
    graph.append(svg('rect',{x:x-20,y:y-12,width:40,height:24,rx:3}),label);
  }
  return graph;
}

function tiles(rows, prior) {
  const grid = html('div','trace-matrix');
  const columns = Math.max(1,...rows.map(row => row.length));
  grid.style.setProperty('--trace-columns', columns);
  for (const [y, row] of rows.entries()) {
    for (let i = 0; i < columns; i++) {
      const value = row[i];
      const cell = html('span','trace-tile',format(value ?? null));
      if (typeof value === 'string') cell.dataset.tile = value;
      if (Array.isArray(prior?.[y]) && prior[y][i] !== value) cell.dataset.changed = '';
      grid.append(cell);
    }
  }
  return grid;
}

function sequence(values, prior, linked = false, loop) {
  if (!values.length) return html('span','trace-scalar','[]');
  if (values.every(row => Array.isArray(row) && row.every(value => !Array.isArray(value)))) return tiles(values, prior);
  const line = html('div','trace-series');
  values.forEach((item,index) => {
    if (linked && index) line.append(html('span','trace-edge','→'));
    const tile = html('span','trace-tile',format(item));
    if (prior && JSON.stringify(prior[index]) !== JSON.stringify(item)) tile.dataset.changed = '';
    line.append(tile);
  });
  if (loop !== undefined) line.append(html('span','trace-edge','↶ '+loop));
  return line;
}

function showValue(value, prior, custom, t) {
  if (value?.k === 'size') return html('span','trace-scalar','size = '+value.v);
  if (value?.k === 'tree') return treeGraph(value.v);
  if (value?.k === 'slots') {
    const box = html('div','trace-slots');
    const cells = html('div','trace-series');
    const old = new Map((prior?.v ?? []).filter(Array.isArray));
    for (const item of value.v) {
      const [key, entry] = item;
      const cell = html('span','trace-tile',Array.isArray(item) ? key+': '+format(entry) : item);
      if (prior && old.get(key) !== entry) cell.dataset.changed = '';
      cells.append(cell);
    }
    box.append(cells,html('small','trace-implicit',t('未列出的下标为 0','Unlisted indices are zero')));
    return box;
  }
  if (value?.k === 'plot') {
    const { points, lines, boxes } = value.v;
    const graph = svg('svg', {viewBox:'0 0 60 51', class:'trace-plot', 'aria-hidden':'true'});
    for (const [x,y,w,h] of boxes) graph.append(svg('rect',{x,y,width:w,height:h}));
    for (const [x1,y1,x2,y2] of lines) graph.append(svg('line',{x1,y1,x2,y2}));
    for (const [x,y,name] of points) {
      const label = svg('text',{x:Math.min(x+2,55),y:Math.max(4,y-3)});
      label.textContent = name;
      graph.append(svg('circle',{cx:x,cy:y,r:1.25}),label);
    }
    return graph;
  }
  if (value?.k === 'list') return sequence(value.v,prior?.v,true,value.loop);
  if (value?.k) return sequence(value.v,prior?.v);
  if (Array.isArray(value)) return sequence(value,prior);
  if (custom && typeof value === 'string') {
    const cells = sequence(Array.from(value,char => char === ' ' ? '␣' : char),
      typeof prior === 'string' ? Array.from(prior,char => char === ' ' ? '␣' : char) : null);
    cells.setAttribute('aria-label',value || t('空字符串','Empty string'));
    return cells;
  }
  return html('span','trace-scalar',format(value));
}

function enableCustomCases(root, t, onChange) {
  const form = root.querySelector('[data-trace-form]');
  if (!form) return;
  const preset = root.querySelector('[data-trace-preset]');
  const custom = root.querySelector('[data-trace-custom]');
  const run = form.querySelector('[data-trace-run]');
  const status = form.querySelector('[data-trace-status]');
  const inputs = [...form.querySelectorAll('[data-trace-field]')];
  const params = inputs.map(input => ({type:input.dataset.traceField}));
  const id = Number(root.dataset.customId);
  const local = root.dataset.locale === 'en' ? 1 : 0;
  let worker, timer, trace, busy = false;

  function idle() {
    clearTimeout(timer);
    busy = false;
    run.disabled = false;
    form.removeAttribute('aria-busy');
  }
  function stop() {
    worker?.terminate();
    worker = undefined;
    idle();
  }
  function fail() {
    stop();
    status.textContent = t('暂时无法运行。请重试，或切回预设用例。','Replay could not run. Try again or switch to the preset case.');
    status.dataset.error = '';
  }
  function mode(useCustom) {
    form.hidden = !useCustom;
    preset.setAttribute('aria-pressed',String(!useCustom));
    custom.setAttribute('aria-pressed',String(useCustom));
    if (!useCustom && busy) {
      stop();
      status.textContent = '';
    }
    onChange(useCustom ? trace : null);
  }
  function resetErrors() {
    delete status.dataset.error;
    inputs.forEach(input => input.removeAttribute('aria-invalid'));
  }
  preset.addEventListener('click',() => { if (!form.hidden) mode(false); });
  custom.addEventListener('click',() => { if (form.hidden) mode(true); });
  form.addEventListener('input',() => {
    resetErrors();
    if (busy) stop();
    status.textContent = trace
      ? t('输入已修改。重新运行后回放才会更新。','Input changed. Run it again to update the replay.')
      : '';
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (busy) return;
    resetErrors();
    const data = [];
    let error;
    for (const input of inputs) {
      try { data.push(parseTraceField(input.dataset.traceField,input.value)); }
      catch { error = {field:inputs.indexOf(input)}; break; }
    }
    error ??= validateInputs(id,params,data);
    if (error) {
      status.dataset.error = '';
      if (error.rule) status.textContent = ruleDetails[error.rule][local];
      else {
        const field = inputs[error.field];
        const hint = document.getElementById(field.getAttribute('aria-describedby'));
        status.textContent = t('请检查输入格式和范围。','Check the input format and size.')+' '+hint.textContent;
        field.setAttribute('aria-invalid','true');
        field.focus();
      }
      return;
    }
    busy = true;
    run.disabled = true;
    form.setAttribute('aria-busy','true');
    status.textContent = t('正在运行 C++ 题解…','Running the C++ solution…');
    try {
      if (!worker) {
        worker = new Worker(new URL('./leetcode-custom-worker.js',import.meta.url),{type:'module'});
        worker.addEventListener('error',fail);
        worker.addEventListener('message',({data:reply}) => {
          if (reply.failed) return fail();
          idle();
          trace = reply.trace;
          if (!root.isConnected || form.hidden) return stop();
          onChange(trace);
          const steps = trace.frames.length - 1;
          status.textContent = trace.sampled
            ? t('用例较长，已在执行过程中等间隔保留 '+steps+' 步和最终结果。','Long case. This replay samples '+steps+' steps at regular intervals and includes the final result.')
            : t('回放已就绪，共 '+steps+' 个可查看步骤。','Replay ready with '+steps+' steps to explore.');
        });
      }
      timer = setTimeout(fail,12000);
      worker.postMessage({id,values:data,url:root.dataset.wasmUrl});
    } catch { fail(); }
  });
  window.addEventListener('pagehide',() => {
    if (busy) status.textContent = '';
    stop();
  });
}

export function mountAlgorithmTrace(root) {
  const pick = selector => root.querySelector(selector);
  const localized = root.dataset.locale === 'en' ? 1 : 0;
  const t = (zh, en) => localized ? en : zh;
  const presetTrace = JSON.parse(pick('[data-trace-data]').textContent);
  let { frames, total } = presetTrace;
  let custom = false;
  const code = root.closest('article').querySelector('.prose pre[data-language="cpp"] code');
  const lines = code?.textContent.split('\n') ?? [];
  const codeWindow = pick('[data-trace-code]');
  const variables = pick('[data-trace-variables]');
  const caption = pick('[data-trace-caption]');
  const count = pick('[data-trace-count]');
  const range = pick('[data-trace-range]');
  const previous = pick('[data-trace-step="-1"]');
  const next = pick('[data-trace-step="1"]');
  let index = 0;

  function draw() {
    const [step, line, state, message] = frames[index];
    count.textContent = (index + 1) + ' / ' + frames.length;
    range.value = index;
    previous.disabled = index === 0;
    next.disabled = index === frames.length-1;
    caption.textContent = message ? message[localized] : t(
      '第 ' + line + ' 行 · 记录 ' + step + ' / ' + total,
      'Line ' + line + ' · event ' + step + ' / ' + total,
    );
    if (line && lines.length) {
      const first = Math.max(0, line-3);
      const rows = lines.slice(first,first+5).map((text, offset) => {
        const n = first+offset+1;
        const row = html('div','trace-code-line');
        if (n === line) row.setAttribute('aria-current','step');
        row.append(html('span','trace-line-number',n),html('code','',text));
        return row;
      });
      codeWindow.replaceChildren(...rows);
    } else if (custom) {
      codeWindow.replaceChildren(html('p','trace-code-end',t('已到达返回结果。','The function has returned.')));
    }
    const old = frames[index-1]?.[2];
    variables.replaceChildren(...Object.entries(state).map(([name,value]) => {
      const pair = name.split('¦');
      const row = html('div','trace-variable');
      if (old && JSON.stringify(old[name]) !== JSON.stringify(value)) row.dataset.changed = '';
      const readout = html('dd');
      readout.append(showValue(value,old?.[name],custom,t));
      row.append(html('dt','',custom && pair[0] === 'result' ? t('返回值','Result') : pair[localized] ?? name),readout);
      return row;
    }));
  }

  root.addEventListener('click', event => {
    const button = event.target.closest('[data-trace-step]');
    if (!button) return;
    index = Math.max(0, Math.min(frames.length-1,index+Number(button.dataset.traceStep)));
    draw();
  });
  range.addEventListener('input', () => {
    index = Number(range.value);
    draw();
  });
  enableCustomCases(root,t,trace => {
    ({frames,total} = trace ?? presetTrace);
    custom = !!trace;
    root.dataset.traceMode = custom ? 'custom' : 'preset';
    const hint = pick('[data-trace-preset-hint]');
    if (hint) hint.hidden = custom;
    index = 0;
    range.max = frames.length-1;
    draw();
  });
  range.disabled = false;
  draw();
}
