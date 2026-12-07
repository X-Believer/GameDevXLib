import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { parseArgs } from 'node:util';

const { values } = parseArgs({ options: {
  site: { type:'string' }, playwright: { type:'string' }, edge: { type:'string' },
} });
if (!values.site) throw new Error('Pass --site with the URL of the archive root.');
const root = new URL(values.site.replace(/\/?$/, '/'));
const { chromium } = createRequire(import.meta.url)(values.playwright || 'playwright-core');
const browser = await chromium.launch(values.edge ? { executablePath:values.edge } : { channel:'msedge' });

async function switchLanguage(page, language, route) {
  const link = page.locator('a[data-language-switch][hreflang="' + language + '"]').first();
  assert.equal((await link.textContent()).trim(), language === 'en' ? 'EN-US' : 'ZH-CN');
  await link.click();
  await page.waitForURL(url => url.pathname === new URL(route,root).pathname);
  assert.equal(await page.locator('html').getAttribute('lang'),language);
}

try {
  for (const viewport of [{ width:390, height:844 }, { width:1280, height:900 }]) {
    const page = await browser.newPage({ viewport, reducedMotion:'reduce' });
    const article = 'notes/gdc-2015-foddy-physics/';
    try {
      await page.goto(new URL(article,root).href);
      const originalTitle = await page.locator('h1').textContent();
      const anchor = await page.locator('.prose h2').first().getAttribute('id');
      await page.locator('[data-save-id]').click();
      await page.evaluate(id => { location.hash = id; },anchor);
      await switchLanguage(page,'en','en/' + article);
      assert.notEqual(await page.locator('h1').textContent(),originalTitle);
      assert.equal(decodeURIComponent(new URL(page.url()).hash.slice(1)),anchor);
      assert.ok(await page.evaluate(id => Boolean(document.getElementById(id)),anchor));
      assert.equal(await page.locator('[data-save-id]').getAttribute('aria-pressed'),'true');
      const headings = await page.locator('.prose h2').allTextContents();
      assert.equal(headings.length,4);
      assert.ok(headings.every(text => !/\p{Script=Han}/u.test(text)));
      await switchLanguage(page,'zh-CN',article);
      assert.equal(await page.locator('h1').textContent(),originalTitle);

      for (const [locale,term] of [['','碰撞'],['en/','sphere sweep']]) {
        const search = new URL(locale + 'library/',root);
        search.searchParams.set('q',term);
        search.searchParams.set('category','engine');
        await page.goto(search.href);
        await page.locator('#results a.result').first().waitFor();
        const urls = await page.locator('#results a.result').evaluateAll(links => links.map(link => link.href));
        const noteBase = new URL(locale + 'notes/',root).pathname;
        assert.ok(urls.length && urls.every(url => new URL(url).pathname.startsWith(noteBase)));
        if (locale) assert.ok(!/\p{Script=Han}/u.test(await page.locator('#summary').innerText()));
        await switchLanguage(page,locale ? 'zh-CN' : 'en',locale ? 'library/' : 'en/library/');
        assert.equal(new URL(page.url()).searchParams.get('q'),term);
        assert.equal(await page.locator('#category').inputValue(),'engine');
      }
      console.log(viewport.width + 'px: article, heading, saved state, search language and filters verified.');
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
