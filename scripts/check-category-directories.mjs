import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { parseArgs } from 'node:util';

const {values} = parseArgs({options: {
  site: {type:'string',default:'http://127.0.0.1:4321/GameDevXLib/'},
  artifacts: {type:'string',default:'node_modules/.cache/category-directories'},
  playwright: {type:'string'}, edge: {type:'string'},
}});
const {chromium} = createRequire(import.meta.url)(values.playwright || process.env.PLAYWRIGHT_MODULE || 'playwright-core');
const site = new URL(values.site);
if (!site.pathname.endsWith('/')) site.pathname += '/';
const out = path.resolve(values.artifacts);
fs.mkdirSync(out, { recursive: true });
process.env.TMP = process.env.TEMP = process.env.TMPDIR = out;
const at = p => new URL(p, site).href;
async function run() {
  const executablePath = values.edge || process.env.EDGE_PATH;
  const browser = await chromium.launch({ executablePath, channel: executablePath ? undefined : 'msedge', headless:true });
  const report = [];
  try {
    for (const [width, js] of [[1440,true],[390,true],[320,false],[1440,false]]) {
      const ctx = await browser.newContext({ viewport:{width,height:width>400?900:800}, javaScriptEnabled:js, hasTouch:width<400 });
      const page = await ctx.newPage();
      const requests = [];
      page.on('request',r=>requests.push(r.url()));
      try {
        await page.goto(at('library/'), {waitUntil:'networkidle'});
        const truth = await page.evaluate(() => {
          const links = [...document.querySelectorAll('#catalog-links a')].map(a=>a.href);
          return JSON.parse(document.querySelector('#catalog-fields').textContent).categories.map((categories,i)=>({url:links[i],categories}));
        });
        assert.equal(await page.locator('#directory-intro').isVisible(), !js);
        assert.equal(await page.locator('#lookup').isVisible(), js);
        if(!js) assert.equal(await page.locator('#directory-intro nav a').count(),6);
        await page.goto(at('browse/'));
        const cards = await page.locator('.cards a.card[href*="/categories/"]').evaluateAll(as=>as.map(a=>a.href));
        assert.equal(cards.length,6);
        if (!js) {
          const titleLookup = page.getByRole('link',{name:'按标题查找全部资料 →'});
          assert(await titleLookup.isVisible());
          assert.equal(await page.locator('.directory-search form').isVisible(),false);
        }
        requests.length=0;
        const sizes = {};
        for (const href of cards) {
          await page.goto(href);
          const id = new URL(href).pathname.split('/').at(-2);
          assert.equal(await page.locator('.shelves [aria-current="page"]').getAttribute('href'),new URL(href).pathname);
          const links = await page.locator('.index-groups li a').evaluateAll(as=>as.map(a=>a.href).sort());
          assert.deepEqual(links,truth.filter(r=>r.categories.includes(id)).map(r=>r.url).sort());
          sizes[id] = links.length;
          assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
          const jump=page.locator('.sections a').last();
          await jump.click();
          assert.equal(await page.locator(':target').evaluate(e=>e.tagName),'H2');
          if(id==='engine') {
            await page.goto(href);
            await page.screenshot({path:path.join(out,'engine-'+width+'-'+js+'.jpg'), quality:86});
            const start = page.locator('.all-articles');
            await start.focus();
            await page.keyboard.press('Enter');
            await page.waitForFunction(()=>document.activeElement?.id === 'reading-list');
          }
        }
        assert(!requests.some(url=>/pagefind|\.glb(?:$|\?)|\.zip$|\/catalog\//.test(url)));
        await page.goto(at('categories/engine/'));
        if(js) {
          await page.locator('.find').click();
          await page.waitForFunction(()=>document.querySelector('#category')?.value==='engine');
          await page.locator('#query').fill('PlayerState');
          await page.locator('#results a').first().waitFor();
          await page.locator('#lookup button').click();
          await page.waitForFunction(()=>document.querySelector('#summary')?.textContent.includes('PlayerState'));
        } else {
          assert.equal(await page.locator('.find').isVisible(),false);
          const first=page.locator('.index-groups li a').first();
          const url=await first.getAttribute('href');
          await first.click();
          assert.equal(new URL(page.url()).pathname,url);
        }
        report.push({width,js,sizes});
      } finally {await ctx.close();}
    }
    // A blocked module can also leave JavaScript enabled but search unavailable.
    const blocked = await browser.newContext();
    try {
      const page = await blocked.newPage();
      await page.route('**/_astro/*.js', route => route.abort());
      await page.goto(at('library/?q=PlayerState'));
      assert(await page.locator('#directory-intro').isVisible());
      assert.equal(await page.locator('#lookup').isVisible(),false);
      await page.getByRole('navigation',{name:'按分类阅读'}).getByRole('link',{name:'UE 开发'}).click();
      assert(await page.locator('.index-groups li a').count() > 0);
    } finally { await blocked.close(); }
    console.log(JSON.stringify(report));
    fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(report,null,2));
  } finally {await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});
