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

function showValue(value, prior) {
  if (value?.k === 'size') return html('span','trace-scalar','size = '+value.v);
  if (value?.k === 'tree') return treeGraph(value.v);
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
  return html('span','trace-scalar',format(value));
}

export function mountAlgorithmTrace(root) {
  const pick = selector => root.querySelector(selector);
  const localized = root.dataset.locale === 'en' ? 1 : 0;
  const t = (zh, en) => localized ? en : zh;
  const { frames, total } = JSON.parse(pick('[data-trace-data]').textContent);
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
    }
    const old = frames[index-1]?.[2];
    variables.replaceChildren(...Object.entries(state).map(([name,value]) => {
      const pair = name.split('¦');
      const row = html('div','trace-variable');
      if (old && JSON.stringify(old[name]) !== JSON.stringify(value)) row.dataset.changed = '';
      const readout = html('dd');
      readout.append(showValue(value,old?.[name]));
      row.append(html('dt','',pair[localized] ?? name),readout);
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
  range.disabled = false;
  draw();
}
