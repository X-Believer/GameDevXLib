// Pagefind can reduce an unknown identifier to an indexed one- or two-letter word.
// A quoted search exposes one exact position per document for that short word.
const shortWords = new WeakMap();

async function getPositions(index, word) {
  let cache = shortWords.get(index);
  if (!cache) {
    cache = new Map();
    shortWords.set(index, cache);
  }
  if (!cache.has(word)) {
    const lookup = index.search('"' + word + '"').then(({ results }) =>
      new Map(results.map((hit) => [hit.id, hit.words?.[0]])),
    );
    cache.set(word, lookup);
    lookup.catch(() => cache.delete(word));
  }
  return cache.get(word);
}

export async function searchArticles(index, term, options) {
  const matches = await index.search(term, options);
  if (!matches.unfilteredResultCount || !/^[a-z][a-z0-9]{3,}$/i.test(term))
    return matches;

  try {
    const lower = term.toLowerCase();
    const short = [lower[0]];
    // Keep short acronyms and near-prefix matches. A two-letter graph edge such as
    // AB cannot by itself explain a long identifier such as "abcdfghij".
    if (lower.length >= 6) short.push(lower.slice(0, 2));
    let candidates;
    for (const word of short) {
      const positions = await getPositions(index, word);
      if (matches.unfilteredResultCount !== positions.size) continue;

      // Filters may hide a real match elsewhere. Compare the complete result set.
      candidates ??= matches.results.length === matches.unfilteredResultCount
        ? matches : await index.search(term);
      if (!candidates.results.length) return matches;
      if (!candidates.results.every((hit) => {
        const position = positions.get(hit.id);
        return Number.isInteger(position) && hit.words?.includes(position);
      })) continue;

      // A compound and one of its components can share a position.
      const literal = await index.search('"' + term + '"');
      if (literal.unfilteredResultCount) return matches;
      // A real prefix may also share that position with AB in a compound identifier.
      // Inspect article text only for an otherwise ambiguous two-letter result set.
      if (word.length === 2) {
        for (const hit of candidates.results) {
          const article = await hit.data();
          if (article.content.toLowerCase().includes(lower)) return matches;
        }
      }
      return { ...matches, results: [], unfilteredResultCount: 0 };
    }
    return matches;
  } catch {
    return matches;
  }
}
