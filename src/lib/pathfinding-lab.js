import { algorithms, cellPoint, sampleBoard, terrain, traceSearch } from './pathfinding-search.js';

export const searchRules = {
  astar: ['比较已走代价 g 加曼哈顿距离 h。', 'Expand the lowest known cost g plus Manhattan distance h.'],
  dijkstra: ['优先展开从起点累计代价最低的格。', 'Expand the square with the lowest cost from the start.'],
  bfs: ['按入队顺序展开，先找到步数最少的路。', 'Expand in queue order to find the fewest moves.'],
};
const names = { astar: 'A*', dijkstra: 'Dijkstra', bfs: 'BFS' };
const searchableKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];
const writeText = (node, value) => {
  if (node.textContent !== String(value)) node.textContent = String(value);
};
const writeData = (node, key, value) => {
  if (node.dataset[key] === value) return;
  if (value) node.dataset[key] = value;
  else delete node.dataset[key];
};

export function mountPathfinding(root) {
  const t = (zh, en) => root.dataset.language === 'en' ? en : zh;
  const select = selector => root.querySelector(selector);
  const actions = Object.fromEntries([...root.querySelectorAll('[data-search-action]')].map(button => [button.dataset.searchAction, button]));
  const tools = [...root.querySelectorAll('[data-brush]')];
  const methods = [...root.querySelectorAll('[data-algorithm]')];
  const phoneControls = [...root.querySelectorAll('[data-phone-algorithm]')];
  const panels = select('.path-panels');
  const transport = select('.path-transport');
  const sharedTransport = select('[data-shared-transport]');
  const speed = select('[data-search-speed]');
  const announcement = select('[data-search-announcement]');
  const sharedStep = select('[data-shared-step]');
  const narrow = matchMedia('(max-width: 740px)');
  const labels = {
    wall: t('墙', 'Wall'), mud: t('泥地', 'Mud'), floor: t('空地', 'Clear'),
    start: t('起点', 'Start'), goal: t('终点', 'Goal'),
    open: t('待展开', 'Frontier'), closed: t('已展开', 'Expanded'), current: t('正在展开', 'Current'),
    route: t('路径', 'Route'),
  };
  const idle = t('点「下一步」展开起点。', 'Select “Next” to expand the start.');
  const coordinate = index => {
    const [x, y] = cellPoint(index, board.columns);
    return String.fromCharCode(65 + x) + (y + 1);
  };
  const nameTile = value => value === terrain.wall ? 'wall' : value === terrain.mud ? 'mud' : 'floor';
  let board = sampleBoard();
  let selected = root.dataset.pathfinding;
  let phoneAlgorithm = selected;
  let brush = 'wall';
  let traces = new Map();
  let step = 0;
  let revision = 0;
  let timer;
  let playing = false;

  function bindPanel(panel) {
    const cells = [...panel.querySelectorAll('[data-cell]')];
    const view = {
      panel, cells, states: new Uint8Array(cells.length), tab: board.start,
      route: panel.querySelector('polyline'), status: panel.querySelector('[data-search-status]'),
      slot: panel.querySelector('[data-transport-slot]'),
      counters: Object.fromEntries(['expanded', 'frontier', 'moves', 'cost'].map(key => [key, panel.querySelector('[data-' + key + ']')])),
    };
    setTabStop(view, board.start);
    return view;
  }

  const single = bindPanel(select('[data-map-view]'));
  let comparison;

  function configurePanel(view, algorithm) {
    view.algorithm = algorithm;
    view.panel.dataset.mapView = algorithm;
    view.panel.setAttribute('aria-label', names[algorithm]);
    view.panel.querySelector('.path-board').setAttribute('aria-label', names[algorithm] + ' · ' + t('寻路地图', 'Pathfinding grid'));
    writeText(view.panel.querySelector('[data-panel-title]'), names[algorithm]);
    writeText(view.panel.querySelector('[data-search-rule]'), t(...searchRules[algorithm]));
  }

  function showMode() {
    const compare = selected === 'compare';
    if (compare && !comparison) {
      // Clone the existing map structure once. The toolbar stays shared.
      comparison = algorithms.map(algorithm => {
        const node = single.panel.cloneNode(true);
        node.querySelector('[data-transport-slot]').replaceChildren();
        const view = bindPanel(node);
        configurePanel(view, algorithm);
        return view;
      });
      panels.append(...comparison.map(view => view.panel));
    }
    root.toggleAttribute('data-comparing', compare);
    single.panel.hidden = compare;
    for (const view of comparison || []) {
      view.panel.hidden = !compare;
      view.panel.toggleAttribute('data-phone-current', view.algorithm === phoneAlgorithm);
    }
    if (!compare) configurePanel(single, selected);
    for (const button of methods) button.setAttribute('aria-pressed', String(button.dataset.algorithm === selected));
    for (const button of phoneControls) button.setAttribute('aria-pressed', String(button.dataset.phoneAlgorithm === phoneAlgorithm));
    const parent = !compare ? single.slot : narrow.matches
      ? comparison.find(view => view.algorithm === phoneAlgorithm).slot : sharedTransport;
    if (transport.parentElement !== parent) parent.append(transport);
  }

  function setTabStop(view, index, focus = false) {
    for (const cell of view.cells) {
      const tabIndex = Number(cell.dataset.cell) === index ? 0 : -1;
      if (cell.tabIndex !== tabIndex) cell.tabIndex = tabIndex;
    }
    view.tab = index;
    if (focus) view.cells[index].focus();
  }

  const visibleAlgorithms = () => selected === 'compare' ? algorithms : [selected];
  function ensureTraces() {
    for (const algorithm of visibleAlgorithms()) {
      if (!traces.has(algorithm)) traces.set(algorithm, traceSearch(board, algorithm));
    }
  }
  const limit = () => Math.max(...visibleAlgorithms().map(algorithm => traces.get(algorithm)?.steps.length || 0));

  function drawPanel(view) {
    const { algorithm, states, cells, route, counters, status } = view;
    const trace = traces.get(algorithm);
    const frameCount = trace ? Math.min(step, trace.steps.length) : 0;
    if (view.stamp === revision + '/' + algorithm + '/' + frameCount) return;
    view.stamp = revision + '/' + algorithm + '/' + frameCount;
    states.fill(0);
    for (let i = 0; i < frameCount; i++) {
      const frame = trace.steps[i];
      states[frame.index] = 2;
      for (const changed of frame.changes) states[changed] = 1;
    }
    const current = frameCount ? trace.steps[frameCount - 1] : null;
    const complete = !!current && frameCount === trace.steps.length;
    const path = complete ? trace.path : [];
    const onRoute = new Set(path);
    view.panel.dataset.phase = complete ? (path.length ? 'found' : 'blocked') : current ? 'searching' : 'idle';
    for (const [index, cell] of cells.entries()) {
      const tile = nameTile(board.tiles[index]);
      const marker = index === board.start ? 'start' : index === board.goal ? 'goal' : '';
      const search = current?.index === index ? 'current' : states[index] === 2 ? 'closed' : states[index] === 1 ? 'open' : '';
      writeData(cell, 'tile', tile);
      writeData(cell, 'marker', marker);
      writeData(cell, 'search', search);
      writeText(cell.firstElementChild, marker === 'start' ? 'S' : marker === 'goal' ? 'G' : '');
      const label = [coordinate(index), labels[marker], labels[tile], labels[search], onRoute.has(index) && labels.route].filter(Boolean).join(', ');
      if (cell.getAttribute('aria-label') !== label) cell.setAttribute('aria-label', label);
    }
    const points = path.map(index => cellPoint(index, board.columns).map(axis => axis + .5).join(',')).join(' ');
    if (route.getAttribute('points') !== points) route.setAttribute('points', points);
    writeText(counters.expanded, frameCount);
    writeText(counters.frontier, states.reduce((total, value) => total + (value === 1), 0));
    writeText(counters.moves, path.length ? path.length - 1 : '—');
    writeText(counters.cost, path.length ? trace.cost : '—');
    const readout = current && {
      astar: 'g ' + current.g + ' + h ' + current.h + ' = ' + (current.g + current.h),
      dijkstra: t('累计代价 ' + current.g, 'Cost so far ' + current.g),
      bfs: t('距起点 ' + current.g + ' 步', current.g + ' moves from start'),
    }[algorithm];
    writeText(status, complete
      ? path.length
        ? t('已抵达 ' + coordinate(board.goal) + '，金线标出路径。', 'Reached ' + coordinate(board.goal) + '. The gold line marks the route.')
        : t('待展开的格子已用尽，终点不可达。', 'The frontier is empty. The goal is unreachable.')
      : current ? t('展开 ' + coordinate(current.index) + ' · ' + readout, 'Expanded ' + coordinate(current.index) + ' · ' + readout) : idle);
    if (selected === 'compare') {
      const preview = phoneControls.find(button => button.dataset.phoneAlgorithm === algorithm).querySelector('[data-phone-progress]');
      writeText(preview, complete && path.length
        ? t('代价 ' + trace.cost, 'Cost ' + trace.cost)
        : complete ? t('不可达', 'No route') : t(frameCount + ' 格', frameCount + ' expanded'));
    }
  }

  function draw() {
    const compare = selected === 'compare';
    for (const view of compare ? comparison : [single]) drawPanel(view);
    const complete = step > 0 && step === limit();
    root.dataset.phase = compare ? complete ? 'complete' : step ? 'searching' : 'idle' : single.panel.dataset.phase;
    actions.previous.disabled = actions.rewind.disabled = !step;
    actions.next.disabled = actions.finish.disabled = complete;
    actions.play.setAttribute('aria-pressed', String(playing));
    writeText(actions.play, playing ? t('暂停', 'Pause') : t('自动播放', 'Play'));
    if (compare) writeText(sharedStep, t('同步第 ' + step + ' 步', 'Shared step ' + step));
    if (!playing) writeText(announcement, compare
      ? t('同步步数 ' + step, 'Shared step ' + step) + ' · ' + comparison.map(view => names[view.algorithm] + ' ' + view.status.textContent).join(' · ')
      : single.status.textContent);
  }

  function stop() {
    clearTimeout(timer);
    playing = false;
  }

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      step++;
      if (step === limit()) stop();
      draw();
      if (playing) schedule();
    }, 640 / Number(speed.value));
  }

  function resetSearch() {
    stop();
    traces = new Map();
    step = 0;
    revision++;
    draw();
  }

  function edit(index) {
    const endpoint = brush === 'start' || brush === 'goal';
    if (index === board.start || index === board.goal) {
      if (endpoint && board[brush] !== index) writeText(announcement, t('起点和终点需要放在不同的格子。', 'Choose different tiles for the start and goal.'));
      return;
    }
    if (endpoint) {
      board[brush] = index;
      if (board.tiles[index] === terrain.wall) board.tiles[index] = terrain.floor;
    } else board.tiles[index] = board.tiles[index] === terrain[brush] ? terrain.floor : terrain[brush];
    resetSearch();
  }

  function jump(action) {
    if (action === 'play' && !playing) {
      ensureTraces();
      if (step >= limit()) step = 0;
      playing = true;
      schedule();
    } else {
      stop();
      if (action === 'restore') {
        board = sampleBoard();
        for (const view of [single, ...(comparison || [])]) setTabStop(view, board.start);
        resetSearch();
        return;
      }
      if (action === 'next' || action === 'finish') {
        ensureTraces();
        step = action === 'finish' ? limit() : Math.min(step + 1, limit());
      } else if (action === 'previous') step = Math.max(0, step - 1);
      else if (action === 'rewind') step = 0;
    }
    draw();
  }

  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || !root.contains(button)) return;
    const { algorithm, brush: tool, cell, searchAction, phoneAlgorithm: phone } = button.dataset;
    if (algorithm && algorithm !== selected) {
      stop();
      if (selected !== 'compare' && algorithm !== 'compare') step = 0;
      phoneAlgorithm = algorithm === 'compare' ? selected : algorithm;
      selected = algorithm;
      showMode();
      if (step) {
        ensureTraces();
        step = Math.min(step, limit());
      }
      draw();
    } else if (phone) {
      phoneAlgorithm = phone;
      showMode();
    } else if (tool) {
      brush = tool;
      for (const item of tools) item.setAttribute('aria-pressed', String(item === button));
    } else if (cell !== undefined) edit(Number(cell));
    else if (searchAction) jump(searchAction);
  });

  const focusedView = target => [single, ...(comparison || [])].find(view => view.panel.contains(target));
  panels.addEventListener('focusin', event => {
    if (event.target.dataset.cell !== undefined) setTabStop(focusedView(event.target), Number(event.target.dataset.cell));
  });
  panels.addEventListener('keydown', event => {
    if (event.target.dataset.cell === undefined || !searchableKeys.includes(event.key)) return;
    const view = focusedView(event.target);
    const { columns, rows } = board;
    let [x, y] = cellPoint(view.tab, columns);
    if (event.key === 'ArrowUp') y--;
    if (event.key === 'ArrowDown') y++;
    if (event.key === 'ArrowLeft') x--;
    if (event.key === 'ArrowRight') x++;
    if (event.key === 'Home') x = 0;
    if (event.key === 'End') x = columns - 1;
    event.preventDefault();
    setTabStop(view, Math.max(0, Math.min(rows - 1, y)) * columns + Math.max(0, Math.min(columns - 1, x)), true);
  });
  speed.addEventListener('change', () => { if (playing) schedule(); });
  narrow.addEventListener('change', showMode);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && playing) { stop(); draw(); }
  });
  window.addEventListener('pagehide', () => { if (playing) { stop(); draw(); } });
  showMode();
  draw();
  select('[data-pathfinding-controls]').disabled = false;
}
