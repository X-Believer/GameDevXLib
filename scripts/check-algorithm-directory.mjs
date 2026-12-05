import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { parseArgs } from 'node:util';

const {values} = parseArgs({options:{site:{type:'string'},playwright:{type:'string'}}});
const {chromium} = createRequire(import.meta.url)(values.playwright || 'playwright-core');
const browser = await chromium.launch({channel:'msedge'});
const root = new URL(values.site);
const directory = 'categories/algorithms/';

try {
  for (const [locale, width] of [['', 1440], ['en/', 390]]) {
    const page = await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
    const base = new URL(locale, root);
    await page.goto(new URL(directory, base).href);
    assert.equal(await page.locator('#hot100 ol li').count(),100);
    assert.equal(await page.locator('#interview150 ol li').count(),150);
    assert.equal(await page.locator('#game-algorithms ul li').count(),31);
    assert.equal(await page.locator('[data-plan-group=hot100][open]').count(),1);
    await page.locator('#hot100').getByRole('link',{name:/两数之和|Two Sum/}).click();
    assert.equal(page.url(),new URL('notes/leetcode-1/',base).href);
    const code = await page.locator('.prose pre code').evaluate(async node => ({
      name:getComputedStyle(node).fontFamily,
      loaded:(await document.fonts.load('1rem "JetBrains Mono"','TwoSum')).map(face=>face.status),
    }));
    assert(code.name.startsWith('"JetBrains Mono"') || code.name.startsWith('JetBrains Mono'));
    assert.deepEqual(code.loaded,['loaded']);
    assert(await page.locator('.prose :not(pre) > code').first().evaluate(node=>getComputedStyle(node).fontFamily.includes('JetBrains Mono')));
    for (const width of [320, 844, 1024, 1281, 1440]) {
      await page.setViewportSize({width,height:590});
      assert(await page.locator('.folio-scroll').evaluate(node=>node.scrollWidth <= node.clientWidth + 1),
        'Unexpected horizontal scroll at width ' + width);
    }
    await page.goto(new URL('notes/game-algorithm-astar/',base).href);
    assert.match(await page.locator('.prose pre').textContent(),/frontier/);
    const matches = await page.evaluate(async () => {
      const pagefind = await import(new URL('../../pagefind/pagefind.js', location.href).href);
      const {results} = await pagefind.search('Dijkstra',{filters:{category:'algorithms'}});
      return (await Promise.all(results.map(result=>result.data()))).map(article=>article.url);
    });
    assert(matches.some(url=>url.endsWith('/notes/game-algorithm-dijkstra/')));
    await page.close();
  }
} finally {
  await browser.close();
}
console.log('Verified both directories, walkthrough links, responsive article navigation, loaded JetBrains Mono, and filtered algorithm search.');
