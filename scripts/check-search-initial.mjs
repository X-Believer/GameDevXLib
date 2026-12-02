import assert from 'node:assert/strict';
import { searchArticles } from '../src/lib/search-initial.js';

const hit = (id, words) => ({ id, words });
const result = (results, total = results.length) => ({ results, unfilteredResultCount: total });
const alpha = hit('one', [0, 21, 44]);
const beta = hit('two', [3, 10]);
const normal = result([alpha, beta]);
// The exact search exposes only one occurrence per document.
const letter = result([hit('two', [10]), hit('one', [0])]);

function indexWith(search) {
  const requests = [];
  return {
    requests,
    async search(term, options) {
      requests.push(term);
      return search(term, options);
    },
  };
}

const initialOnly = indexWith(term => {
  if (term === '"x"') return letter;
  return term.startsWith('"') ? result([]) : normal;
});
const concurrent = await Promise.all(['Xqvg', 'Xqzf'].map(term => searchArticles(initialOnly, term)));
for (const match of concurrent) assert.equal(match.unfilteredResultCount, 0);
assert.equal(initialOnly.requests.filter(term => term === '"x"').length, 1);

const filtered = result([alpha], 2);
const differentPosition = result([alpha, hit('two', [37])]);
const hiddenPrefix = indexWith((term, options) => {
  if (term === '"x"') return letter;
  if (term.startsWith('"')) return result([]);
  return options?.filters ? filtered : differentPosition;
});
assert.equal(await searchArticles(hiddenPrefix, 'XPrefix', { filters: { year: '2019' } }), filtered);

const exactSymbol = indexWith(term => term === '"x"' ? letter : normal);
assert.equal(await searchArticles(exactSymbol, 'XController'), normal);

let unavailable = true;
const retry = indexWith(term => {
  if (term !== '"x"') return term.startsWith('"') ? result([]) : normal;
  if (unavailable) {
    unavailable = false;
    throw new Error('Index temporarily unavailable');
  }
  return letter;
});
assert.equal(await searchArticles(retry, 'Xqvg'), normal);
assert.equal((await searchArticles(retry, 'Xqvg')).unfilteredResultCount, 0);

const direct = indexWith(() => normal);
const terms = ['GAS', '2024', 'Ctrl+Z', 'C++', '输入映射', 'A B C D', '"term"'];
for (const term of terms) assert.equal(await searchArticles(direct, term), normal);
assert.deepEqual(direct.requests, terms);
console.log('Verified first-letter fallback, filtered prefixes, concurrent lookups, exact symbols and retry.');
