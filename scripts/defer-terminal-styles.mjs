import { readFile, writeFile } from 'node:fs/promises';

// Astro 4 adds CSS from dynamic imports to the page head. Vite already loads
// the terminal chunk's stylesheet alongside that chunk when the visitor needs it.
export function deferTerminalStyles() {
  const styles = new Set();
  return {
    name: 'defer-terminal-styles',
    hooks: {
      'astro:config:setup'({ updateConfig }) {
        updateConfig({ vite: { plugins: [{
          name: 'locate-terminal-styles',
          apply: 'build',
          enforce: 'post',
          generateBundle(_, bundle) {
            for (const chunk of Object.values(bundle)) {
              if (chunk.type !== 'chunk' || !chunk.isDynamicEntry ||
                  !chunk.facadeModuleId?.replaceAll('\\', '/').endsWith('/src/rhine/main.ts')) continue;
              for (const css of chunk.viteMetadata?.importedCss ?? []) styles.add(css);
            }
          },
        }] } });
      },
      async 'astro:build:done'({ dir }) {
        if (!styles.size) return;
        const page = new URL('index.html', dir);
        const html = await readFile(page, 'utf8');
        // Change only Astro's generated head links for this one route. Its
        // branded shell stylesheet remains available, including without JS.
        const end = html.indexOf('</head>');
        if (end < 0) return;
        const head = html.slice(0, end).replace(/<link\b[^>]*>/gi, link => {
          const href = link.match(/\bhref=["']([^"']+)["']/i)?.[1];
          if (!href || !/\brel=["']stylesheet["']/i.test(link)) return link;
          return [...styles].some(css => href === css || href.endsWith('/' + css)) ? '' : link;
        });
        if (head !== html.slice(0, end)) await writeFile(page, head + html.slice(end));
      },
    },
  };
}
