const ignored = '.permalink, [data-pagefind-ignore], script, style';
const contextSize = 40;

export function indexRegion(region) {
  const walker = document.createTreeWalker(region, NodeFilter.SHOW_TEXT, {
    acceptNode: node => node.length && !node.parentElement.closest(ignored)
      ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT,
  });
  const nodes = [];
  let text = '';
  while (walker.nextNode()) {
    const node = walker.currentNode;
    nodes.push({ node, start: text.length });
    text += node.data;
  }
  return { region, nodes, text };
}

function offsetAt(index, container, offset) {
  if (container.nodeType === Node.TEXT_NODE) {
    const entry = index.nodes.find(({ node }) => node === container);
    if (entry) return entry.start + offset;
  }
  const prefix = document.createRange();
  prefix.selectNodeContents(index.region);
  prefix.setEnd(container, offset);
  const next = index.nodes.find(({ node }) => prefix.comparePoint(node, node.length) > 0);
  return next?.start ?? index.text.length;
}

export function locate(index, start, end) {
  if (!index || start < 0 || end > index.text.length || start >= end) return null;
  const first = index.nodes.find(({ node, start: offset }) => offset + node.length > start);
  const last = index.nodes.find(({ node, start: offset }) => offset + node.length >= end);
  const range = document.createRange();
  range.setStart(first.node, start - first.start);
  range.setEnd(last.node, end - last.start);
  return range;
}

export function anchorSelection(index, range) {
  const from = offsetAt(index, range.startContainer, range.startOffset);
  const to = offsetAt(index, range.endContainer, range.endOffset);
  const selected = index.text.slice(from, to);
  const quote = selected.trim();
  if (!quote || quote.length > 1200) return null;
  const start = from + selected.length - selected.trimStart().length;
  const end = start + quote.length;
  return {
    region: index.region.dataset.annotationRegion, start, quote,
    before: index.text.slice(Math.max(0, start - contextSize), start),
    after: index.text.slice(end, end + contextSize),
  };
}

function countMatching(left, right) {
  let length = 0;
  while (length < Math.min(left.length, right.length) && left[length] === right[length]) length += 1;
  return length;
}

function resolveOffset(text, { start, quote, before, after }) {
  const matches = [];
  for (let at = text.indexOf(quote); at !== -1; at = text.indexOf(quote, at + 1)) {
    const end = at + quote.length;
    const prefix = text.slice(Math.max(0, at - before.length), at);
    const suffix = text.slice(end, end + after.length);
    const score = countMatching([...prefix].reverse(), [...before].reverse()) + countMatching(suffix, after);
    if (at === start && prefix === before && suffix === after) return at;
    matches.push({ at, score });
  }
  matches.sort((a, b) => b.score - a.score);
  if (matches.length === 1 || (matches.length > 1 && matches[0].score > matches[1].score)) return matches[0].at;
  return -1;
}

export function restoreAnchor(index, anchor) {
  if (!index) return null;
  const start = resolveOffset(index.text, anchor);
  return locate(index, start, start + anchor.quote.length);
}
