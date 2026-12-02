// Pagefind escapes the indexed text before surrounding matches with <mark>.
// Decode character references after recognizing those delimiters so that code
// samples such as &lt;mark&gt; remain literal, including inside a match.
export function highlightedExcerpt(excerpt) {
  const result = document.createDocumentFragment();
  const decoder = document.createElement("textarea");
  let target = result;
  for (const part of excerpt.split(/(<\/?mark>)/)) {
    if (!part) continue;
    if (part === "<mark>" && target === result) {
      target = document.createElement("mark");
      result.append(target);
    } else if (part === "</mark>" && target !== result) {
      target = result;
    } else {
      // Only a single character reference ever reaches the HTML decoder.
      // All other source text, including unknown tags, goes into a text node.
      const text = part.replace(/&(?:#[0-9]+|#[xX][0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]*);/g, reference => {
        decoder.innerHTML = reference;
        return decoder.value;
      });
      target.append(document.createTextNode(text));
    }
  }
  return result;
}
