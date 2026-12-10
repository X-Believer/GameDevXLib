import { defineConfig } from 'astro/config';
import { createHash } from 'node:crypto';
import { deferTerminalStyles } from './scripts/defer-terminal-styles.mjs';
import { unwrapLegacyAnchorParagraphs } from './scripts/remark-legacy-anchors.mjs';

const english = process.env.GDX_LOCALE === 'en';
const root = '/GameDevXLib';
const base = root + (english ? '/en' : '');
function projectLinks() {
  function visit(node, seen) {
    if (['link', 'image', 'definition'].includes(node.type) && /^\/(?!\/)/.test(node.url)) {
      node.url = (/^\/(?:rhine|social)\/|\.(?:zip|svg|png|jpe?g|webp|json|py)(?:[?#]|$)/i.test(node.url) ? root : base) + node.url;
    }
    if (node.type === 'html') {
      // Figures in the original Markdown refer to the shared lab captures.
      node.value = node.value.replace(/(\b(?:srcset|src|href)=["'])\.\.\/\.\.\/labs\/(?=[^"']+\.(?:webp|png|jpe?g|svg)["'])/gi, '$1' + root + '/labs/');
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
    unwrapLegacyAnchorParagraphs(tree);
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
  outDir: english ? './dist/en' : './dist',
  publicDir: './public',
  vite: {
    // Both editions resolve the same real font and media files. Only the root build copies them.
    plugins: english ? [{
      name: 'reuse-root-public-assets',
      apply: 'build',
      configResolved(config) { config.build.copyPublicDir = false; },
    }] : [],
    experimental: {
      renderBuiltUrl(file, { type }) {
        if (english && type === 'public') return root + '/' + file;
      },
    },
  },
  integrations: [deferTerminalStyles()],
  trailingSlash: 'always',
  markdown: {
    remarkPlugins: [projectLinks],
    shikiConfig: { themes: { dark: 'github-dark', light: 'github-light-high-contrast' }, defaultColor: false }
  }
});
