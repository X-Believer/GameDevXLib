import { defineConfig } from 'astro/config';
import { createHash } from 'node:crypto';

const base = '/GameDevXLib';
function projectLinks() {
  function visit(node, seen) {
    if (['link', 'image', 'definition'].includes(node.type) && /^\/(?!\/)/.test(node.url)) {
      node.url = base + node.url;
    }
    if (node.type === 'paragraph') {
      const hash = createHash('sha256').update(plainText(node)).digest('hex').slice(0, 12);
      const count = (seen.get(hash) || 0) + 1;
      seen.set(hash, count);
      node.data ??= {};
      node.data.hProperties = { ...node.data.hProperties, id: 'p-' + hash + (count > 1 ? '-' + count : '') };
    }
    node.children?.forEach(child => visit(child, seen));
  }
  function plainText(node) {
    return node.value ?? node.children?.map(plainText).join('') ?? '';
  }
  return tree => visit(tree, new Map());
}

export default defineConfig({
  site: 'https://x-believer.github.io',
  base,
  trailingSlash: 'always',
  markdown: { remarkPlugins: [projectLinks], shikiConfig: { theme: 'github-dark' } }
});
