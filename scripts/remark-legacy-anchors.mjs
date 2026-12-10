// Keep migrated heading aliases as HTML blocks, not visible reader paragraphs.
// Inline HTML alone otherwise becomes a <p>, gaining a permalink and spacing.
export function unwrapLegacyAnchorParagraphs(tree) {
  if (!Array.isArray(tree.children)) return;
  tree.children = tree.children.map(node => {
    if (node.type === 'paragraph' && node.children?.every(child =>
      child.type === 'html' || (child.type === 'text' && !child.value.trim()))) {
      const html = node.children.map(child => child.value).join('').trim();
      if (/^(?:<span id="[^"]+" aria-hidden="true"><\/span>\s*)+$/.test(html)) {
        return { type: 'html', value: html, position: node.position };
      }
    }
    unwrapLegacyAnchorParagraphs(node);
    return node;
  });
}
