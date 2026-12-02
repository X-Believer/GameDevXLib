import definitions from '../rhine/fonts.css?raw';
import { sitePath } from './paths.js';

// Reuse the original licensed font files. Publish just the ranges used on
// the entry, without importing the large archive-wide unicode-range sheet.
export function entryFontFaces() {
  const samples = {
    400: 'Unreal Engine 与游戏设计档案馆进入后按 Enter 可跳过片头正在载入三维资源未能可以重试或打开轻量目录。声音暂就绪，请静仍继续等待…',
    600: '有声进入静音正在载入重试并进入 →…',
    700: 'GameDevXLibGDX·ARCHIVE',
  };
  const faces = [];
  for (const rule of definitions.matchAll(/@font-face\s*\{([^}]+)\}/g)) {
    const weight = /font-weight:(\d+)/.exec(rule[1])?.[1];
    if (!samples[weight]) continue;
    const intervals = /unicode-range:([^;}]+)/.exec(rule[1])[1].split(',').map(range => {
      const [lo, hi = lo] = range.slice(2).split('-').map(n => parseInt(n, 16));
      return [lo, hi];
    });
    const points = [...new Set([...samples[weight]].map(c => c.codePointAt(0)))].filter(
      code => intervals.some(([lo, hi]) => lo <= code && code <= hi),
    );
    if (!points.length) continue;
    const path = /src:url\("([^"]+)"\)/.exec(rule[1])[1];
    const ranges = points.map(code => 'U+' + code.toString(16)).join(',');
    faces.push(`@font-face{font-family:GDXEntry;font-weight:${weight};font-display:swap;src:url("${sitePath(path)}") format("woff2");unicode-range:${ranges}}`);
  }
  return faces.join('\n');
}
