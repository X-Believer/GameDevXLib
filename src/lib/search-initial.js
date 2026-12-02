// Pagefind 1.6 can match a long, unknown identifier to its first letter.
// A quoted letter supplies one exact word position per matching document.
const initialPositions = new WeakMap();

async function getInitialPositions(index, letter) {
  let cache = initialPositions.get(index);
  if (!cache) {
    cache = new Map();
    initialPositions.set(index, cache);
  }
  if (!cache.has(letter)) {
    const lookup = index.search('"' + letter + '"').then(({ results }) =>
      new Map(results.map((hit) => [hit.id, hit.words?.[0]])),
    );
    cache.set(letter, lookup);
    lookup.catch(() => cache.delete(letter));
  }
  return cache.get(letter);
}

export async function searchArticles(index, term, options) {
  const matches = await index.search(term, options);
  if (!matches.unfilteredResultCount || !/^[a-z][a-z0-9]{3,}$/i.test(term))
    return matches;

  try {
    const positions = await getInitialPositions(index, term[0].toLowerCase());
    if (matches.unfilteredResultCount !== positions.size) return matches;

    // Filters can hide genuine prefix hits. Check every candidate before telling the
    // reader that clearing filters would reveal relevant articles.
    const candidates = matches.results.length === matches.unfilteredResultCount
      ? matches
      : await index.search(term);
    const onlyInitial =
      candidates.results.length > 0 &&
      candidates.results.every((hit) => {
        const position = positions.get(hit.id);
        return Number.isInteger(position) && hit.words?.includes(position);
      });
    if (!onlyInitial) return matches;

    // A compound symbol and one of its parts can share a word position.
    // Always retain a literal match for the full identifier.
    const literal = await index.search('"' + term + '"');
    return literal.unfilteredResultCount
      ? matches
      : { ...matches, results: [], unfilteredResultCount: 0 };
  } catch {
    // Failure of the optional comparison should preserve the successful query.
    return matches;
  }
}
