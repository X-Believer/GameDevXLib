import { sitePath } from './paths.js';

// Both files are the original MiSans webfont shards used by the archive.
// Only the GameDevXLib wordmark and the GDX·ARCHIVE logo need this face.
export function entryFontFaces() {
  const directory = sitePath('rhine/fonts/misans-webfont-4.3.1/bold/');
  return [
    ['0', 'U+0041-005A,U+0061-007A'],
    ['2', 'U+00B7'],
  ].map(([file, range]) =>
    `@font-face{font-family:GDXEntryBrand;font-weight:700;font-display:swap;src:url("${directory}${file}.woff2") format("woff2");unicode-range:${range}}`,
  ).join('\n');
}
