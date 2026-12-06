import { cellPoint, sampleBoard, terrain, traceSearch } from './pathfinding-search.js';

export const searchRules = {
  astar: ['比较已走代价 g 加曼哈顿距离 h。', 'Expand the lowest known cost g plus Manhattan distance h.'],
  dijkstra: ['优先展开从起点累计代价最低的格。', 'Expand the square with the lowest cost from the start.'],
  bfs: ['按入队顺序展开，先找到步数最少的路。', 'Expand in queue order to find the fewest moves.'],
};

export function mountPathfinding(root) {
  const t = (zh, en) => root.dataset.language === 'en' ? en : zh;
  const select = selector => root.querySelector(selector);
  const grid = select('.path-board');
  const cells = [...grid.querySelectorAll('[data-cell]')];
  const states = new Uint8Array(cells.length);
  const route = select('.path-line polyline');
  const rule = select('[data-search-rule]');
  const status = select('[data-search-status]');
  const counters = Object.fromEntries(['expanded', 'frontier', 'moves', 'cost'].map(key => [key, select('[data-' + key + ']')]));
  const actions = Object.fromEntries([...root.querySelectorAll('[data-search-action]')].map(button => [button.dataset.searchAction, button]));
  const tools = [...root.querySelectorAll('[data-brush]')];
  const methods = [...root.querySelectorAll('[data-algorithm]')];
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
  const writeText = (node, value) => {
    if (node.textContent !== String(value)) node.textContent = String(value);
  };
  const writeData = (node, key, value) => {
    if (node.dataset[key] === value) return;
    if (value) node.dataset[key] = value;
    else delete node.dataset[key];
  };

  let board = sampleBoard();
  let selected = root.dataset.pathfinding;
  let brush = 'wall';
  let tabStop = board.start;
  let trace;
  let step = 0;

  function draw() {
    states.fill(0);
    // Each trace contains only changes. Rewinding replays a bounded grid into one reusable view.
    for (let i = 0; i < step; i++) {
      const frame = trace.steps[i];
      states[frame.index] = 2;
      for (const changed of frame.changes) states[changed] = 1;
    }
    const current = step ? trace.steps[step - 1] : null;
    const complete = step > 0 && step === trace.steps.length;
    const path = complete ? trace.path : [];
    const onRoute = new Set(path);
    root.dataset.phase = complete ? (path.length ? 'found' : 'blocked') : current ? 'searching' : 'idle';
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
    const points = path.map(index => {
      const [x, y] = cellPoint(index, board.columns);
      return (x + .5) + ',' + (y + .5);
    }).join(' ');
    if (route.getAttribute('points') !== points) route.setAttribute('points', points);
    writeText(counters.expanded, step);
    writeText(counters.frontier, states.reduce((total, state) => total + (state === 1), 0));
    writeText(counters.moves, path.length ? path.length - 1 : '—');
    writeText(counters.cost, path.length ? trace.cost : '—');
    writeText(rule, t(...searchRules[selected]));

    const readout = current && {
      astar: 'g ' + current.g + ' + h ' + current.h + ' = ' + (current.g + current.h),
      dijkstra: t('累计代价 ' + current.g, 'Cost so far ' + current.g),
      bfs: t('距起点 ' + current.g + ' 步', current.g + ' moves from start'),
    }[selected];
    writeText(status, complete
      ? path.length
        ? t('已抵达 ' + coordinate(board.goal) + '，金线标出路径。', 'Reached ' + coordinate(board.goal) + '. The gold line marks the route.')
        : t('待展开的格子已用尽，终点不可达。', 'The frontier is empty. The goal is unreachable.')
      : current ? t('展开 ' + coordinate(current.index) + ' · ' + readout, 'Expanded ' + coordinate(current.index) + ' · ' + readout) : idle);

    actions.previous.disabled = actions.rewind.disabled = !step;
    actions.next.disabled = actions.finish.disabled = complete;
  }

  function resetSearch() {
    trace = undefined;
    step = 0;
    draw();
  }

  function setTabStop(index, focus = false) {
    cells[tabStop].tabIndex = -1;
    cells[index].tabIndex = 0;
    tabStop = index;
    if (focus) cells[index].focus();
  }

  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || !root.contains(button)) return;
    const { algorithm, brush: tool, cell, searchAction } = button.dataset;
    if (algorithm && algorithm !== selected) {
      selected = algorithm;
      for (const method of methods) method.setAttribute('aria-pressed', String(method === button));
      resetSearch();
    } else if (tool) {
      brush = tool;
      for (const item of tools) item.setAttribute('aria-pressed', String(item === button));
    } else if (cell !== undefined) {
      const index = Number(cell);
      const endpoint = brush === 'start' || brush === 'goal';
      if (index === board.start || index === board.goal) {
        if (endpoint && board[brush] !== index) writeText(status, t('起点和终点需要放在不同的格子。', 'Choose different tiles for the start and goal.'));
        return;
      }
      if (endpoint) {
        board[brush] = index;
        if (board.tiles[index] === terrain.wall) board.tiles[index] = terrain.floor;
      } else {
        board.tiles[index] = board.tiles[index] === terrain[brush] ? terrain.floor : terrain[brush];
      }
      resetSearch();
    } else if (searchAction) {
      if (searchAction === 'restore') {
        board = sampleBoard();
        setTabStop(board.start);
        resetSearch();
        return;
      }
      if (searchAction === 'next' || searchAction === 'finish') {
        trace ??= traceSearch(board, selected);
        step = searchAction === 'finish' ? trace.steps.length : Math.min(step + 1, trace.steps.length);
      } else {
        step = searchAction === 'previous' ? Math.max(0, step - 1) : 0;
      }
      draw();
    }
  });

  grid.addEventListener('focusin', event => {
    if (event.target.dataset.cell !== undefined) setTabStop(Number(event.target.dataset.cell));
  });
  grid.addEventListener('keydown', event => {
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    const { columns, rows } = board;
    let [x, y] = cellPoint(tabStop, columns);
    if (event.key === 'ArrowUp') y--;
    if (event.key === 'ArrowDown') y++;
    if (event.key === 'ArrowLeft') x--;
    if (event.key === 'ArrowRight') x++;
    if (event.key === 'Home') x = 0;
    if (event.key === 'End') x = columns - 1;
    event.preventDefault();
    setTabStop(Math.max(0, Math.min(rows - 1, y)) * columns + Math.max(0, Math.min(columns - 1, x)), true);
  });

  draw();
  select('[data-pathfinding-controls]').disabled = false;
}
