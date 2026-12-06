export const dimensions = { columns: 12, rows: 8 };
export const terrain = { floor: 1, mud: 5, wall: 0 };
export const algorithms = ['astar', 'dijkstra', 'bfs'];

const sample = [
  '............',
  '..##....##..',
  '....mmmm....',
  '.S..mmmm..G.',
  '....mmmm....',
  '..##...#....',
  '............',
  '............',
].join('');

export function sampleBoard() {
  return {
    ...dimensions,
    tiles: Uint8Array.from(sample, ch => ch === '#' ? terrain.wall : ch === 'm' ? terrain.mud : terrain.floor),
    start: sample.indexOf('S'),
    goal: sample.indexOf('G'),
  };
}

export const cellPoint = (index, columns) => [index % columns, Math.floor(index / columns)];

function priorityQueue() {
  const heap = [];
  const earlier = (a, b) => a.score < b.score ||
    (a.score === b.score && (a.h < b.h || (a.h === b.h && a.order < b.order)));
  return {
    push(entry) {
      let slot = heap.length;
      heap.push(entry);
      while (slot > 0) {
        const parent = (slot - 1) >> 1;
        if (!earlier(entry, heap[parent])) break;
        heap[slot] = heap[parent];
        slot = parent;
      }
      heap[slot] = entry;
    },
    take() {
      if (!heap.length) return;
      const first = heap[0];
      const tail = heap.pop();
      if (!heap.length) return first;
      let slot = 0;
      while (slot * 2 + 1 < heap.length) {
        let child = slot * 2 + 1;
        if (child + 1 < heap.length && earlier(heap[child + 1], heap[child])) child += 1;
        if (!earlier(heap[child], tail)) break;
        heap[slot] = heap[child];
        slot = child;
      }
      heap[slot] = tail;
      return first;
    },
  };
}

export function traceSearch({ columns, rows, tiles, start, goal }, algorithm) {
  if (!algorithms.includes(algorithm)) throw new RangeError('Unknown pathfinding algorithm');
  const fifo = algorithm === 'bfs';
  const distances = new Float64Array(tiles.length).fill(Infinity);
  const parents = new Int16Array(tiles.length).fill(-1);
  const visited = new Uint8Array(tiles.length);
  const [goalX, goalY] = cellPoint(goal, columns);
  const pending = fifo ? [] : priorityQueue();
  let read = 0;
  let order = 0;
  function enqueue(index, g) {
    const [x, y] = cellPoint(index, columns);
    const h = algorithm === 'astar' ? Math.abs(x - goalX) + Math.abs(y - goalY) : 0;
    pending.push({ index, g, h, score: g + h, order: order++ });
  }
  const steps = [];
  distances[start] = 0;
  enqueue(start, 0);

  for (let entry; (entry = fifo ? pending[read++] : pending.take());) {
    const { index, g, h } = entry;
    // A cheaper route can enqueue the same cell again. Expand only its current best entry.
    if (visited[index] || distances[index] !== g) continue;
    visited[index] = 1;
    const changes = [];
    steps.push({ index, g, h, changes });
    if (index === goal) {
      const path = [];
      let cost = 0;
      for (let at = goal; at !== -1; at = parents[at]) {
        path.push(at);
        if (at !== start) cost += tiles[at];
      }
      return { steps, path: path.reverse(), cost };
    }

    const [x, y] = cellPoint(index, columns);
    for (const next of [
      x + 1 < columns ? index + 1 : -1,
      y + 1 < rows ? index + columns : -1,
      x > 0 ? index - 1 : -1,
      y > 0 ? index - columns : -1,
    ]) {
      if (next < 0 || !tiles[next] || visited[next]) continue;
      const candidate = g + (fifo ? 1 : tiles[next]);
      if (candidate >= distances[next]) continue;
      distances[next] = candidate;
      parents[next] = index;
      changes.push(next);
      enqueue(next, candidate);
    }
  }
  return { steps, path: [], cost: null };
}
