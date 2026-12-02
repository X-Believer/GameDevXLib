import { defineConfig } from 'astro/config';

const base = '/GameDevXLib';
function projectLinks() {
  function visit(node) {
    if (['link', 'image', 'definition'].includes(node.type) && /^\/(?!\/)/.test(node.url)) {
      node.url = base + node.url;
    }
    node.children?.forEach(visit);
  }
  return visit;
}

export default defineConfig({
  site: 'https://x-believer.github.io',
  base,
  trailingSlash: 'always',
  markdown: { remarkPlugins: [projectLinks], shikiConfig: { theme: 'github-dark' } }
});
