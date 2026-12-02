import { defineConfig } from 'astro/config';
import { createHash } from 'node:crypto';
import { deferTerminalStyles } from './scripts/defer-terminal-styles.mjs';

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
  return (tree, file) => {
    visit(tree, new Map());
    // Use the same paragraph ids as the reader so terminal excerpts have durable links.
    const passages = [];
    let heading = '';
    for (const block of tree.children) {
      if (block.type === 'heading') heading = plainText(block);
      if (block.type !== 'paragraph') continue;
      const inline = [...block.children];
      let citation;
      // Drop trailing citation lists, preserving links which form part of a sentence.
      while (inline.at(-1)?.type === 'link') {
        if (!inline.some(part => part.type === 'text' && /[。！？.!?]\s*$/.test(part.value))) break;
        const link = inline.pop();
        if (/^https?:\/\//.test(link.url)) citation = { label: plainText(link), href: link.url };
        if (/^[\s·、]+$/.test(inline.at(-1)?.value ?? '')) inline.pop();
      }
      const text = inline.map(plainText).join('').trim();
      if (/阅读依据|^GDC \d{4} ·/.test(text.slice(0, 85)) || /^(源码与参考|原始资料|参考资料|相关链接)$/.test(heading)) continue;
      if (text.length >= 20 && !passages.some(p => p.heading === heading)) {
        passages.push({ id: block.data.hProperties.id, heading, text, citation });
      }
    }
    file.data.astro.frontmatter.studyPassages = passages;
  };
}

export default defineConfig({
  site: 'https://x-believer.github.io',
  base,
  integrations: [deferTerminalStyles()],
  trailingSlash: 'always',
  markdown: { remarkPlugins: [projectLinks], shikiConfig: { theme: 'github-dark' } }
});
