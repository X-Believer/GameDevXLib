import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname, join, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const { values } = parseArgs({ options: {
  project: { type: 'string' }, work: { type: 'string' },
  playwright: { type: 'string' }, edge: { type: 'string' },
} });
const project = resolve(values.project || '.');
const dist = join(project, 'dist');
const work = resolve(values.work || join(project, 'node_modules/.cache/code-copy-qa'));
await mkdir(work, { recursive: true });
process.env.TMP = process.env.TEMP = process.env.TMPDIR = work;
const requireProject = createRequire(join(project, 'package.json'));
const { chromium } = requireProject(values.playwright || process.env.PLAYWRIGHT_MODULE || 'playwright-core');
const requireAstro = createRequire(requireProject.resolve('astro/package.json'));
const frontmatter = requireAstro('gray-matter');
const requireMarkdown = createRequire(requireAstro.resolve('@astrojs/markdown-remark'));
const importMarkdown = (name) => import(pathToFileURL(requireMarkdown.resolve(name)).href);
const [{ unified }, { default: remarkParse }, { visit }] = await Promise.all([
  importMarkdown('unified'), importMarkdown('remark-parse'), importMarkdown('unist-util-visit'),
]);
const parser = unified().use(remarkParse);
const textual = new Set(['', 'text', 'txt', 'plaintext']);

async function readArticle(filename) {
  const source = await readFile(join(project, 'content/notes', filename), 'utf8');
  const { data, content } = frontmatter(source.replace(/\r\n?/g, '\n'));
  const blocks = [];
  visit(parser.parse(content), 'code', (node) => {
    const language = (node.lang || '').toLowerCase();
    if (!textual.has(language)) blocks.push({ language, text: node.value + '\n' });
  });
  return { id: filename.slice(0, -3), folded: data.kind === '面试题', blocks };
}
const files = (await readdir(join(project, 'content/notes'))).filter(name => name.endsWith('.md')).sort();
const articles = await Promise.all(files.map(readArticle));
const generated = await readdir(join(dist, 'notes'), { withFileTypes: true });
assert.deepEqual(generated.filter(entry => entry.isDirectory()).map(entry => entry.name).sort(),
  articles.map(article => article.id).sort(), 'dist/notes must match the current content; run npm run build first');

// Pick real examples by the properties needed for each interaction.
const samples = articles.flatMap(article => article.blocks.map((block, index) => ({ article, block, index })))
  .sort((a, b) => b.block.text.length - a.block.text.length);
const foldedSample = samples.find(sample => sample.article.folded);
const visibleSamples = samples.filter(sample => !sample.article.folded);
const touchSample = visibleSamples.find(sample => sample.block.language === 'python') || visibleSamples[0];
const multi = articles.find(article => !article.folded && article.blocks.length >= 2)
  || articles.find(article => article.blocks.length >= 2);
assert.ok(foldedSample && touchSample && multi, 'Tests require a folded code answer, a visible code example, and an article with two code blocks');

const base = '/GameDevXLib/';
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const pathname = decodeURIComponent(url.pathname);
    const file = resolve(dist, pathname.slice(base.length), pathname.endsWith('/') ? 'index.html' : '');
    if (!pathname.startsWith(base) || !file.startsWith(dist + sep)) {
      res.writeHead(404).end();
      return;
    }
    const body = await readFile(file);
    const headers = { 'Content-Type': types[extname(file)] || 'application/octet-stream' };
    if (url.searchParams.has('deny-clipboard')) headers['Permissions-Policy'] = 'clipboard-write=()';
    res.writeHead(200, headers).end(body);
  } catch { res.writeHead(404).end(); }
});
await new Promise((done, fail) => server.once('error', fail).listen(0, '127.0.0.1', done));
const root = `http://127.0.0.1:${server.address().port}${base}`;
const articleURL = (article, suffix = '') => `${root}notes/${article.id}/${suffix}`;
const copyButtons = (page) => page.getByRole('button', { name: /^复制代码，/ });
const permissions = ['clipboard-read', 'clipboard-write'];
const modifier = process.platform === 'darwin' ? 'Meta' : 'Control';
const norm = (value) => value.replace(/\r\n/g, '\n');
const controls = (page) => page.locator('.code-tools');
const languages = Object.create(null);
const network = { noCode: [], textOnly: [], folded: [], loaded: [] };
const report = { articles: articles.length, verifiedBlocks: 0, languages, network };

async function openAnswer(page, article) {
  if (!article.folded) return;
  const summary = page.locator('.answer summary');
  await summary.focus();
  await page.keyboard.press('Enter');
}

async function checkCorpus(browser) {
  const ctx = await browser.newContext({ permissions });
  // Capture the exact original bytes before the OS clipboard normalizes line endings.
  await ctx.addInitScript(() => {
    const write = Clipboard.prototype.writeText;
    Clipboard.prototype.writeText = function(value) {
      window.__codeCopyInput = value;
      return write.call(this, value);
    };
  });
  const page = await ctx.newPage();
  await page.route('**/*', route => route.continue()); // Disable the HTTP cache for each visit.
  let requests = 0;
  page.on('request', request => {
    if (/\/_astro\/code-copy\.[\w-]+\.js$/.test(new URL(request.url()).pathname)) requests++;
  });
  for (const article of articles) {
    requests = 0;
    await page.goto(articleURL(article));
    const buttons = copyButtons(page);
    if (article.folded) {
      assert.equal(await page.locator('details.answer').getAttribute('open'), null, article.id);
      assert.equal(await buttons.count(), 0, article.id);
      assert.equal(requests, 0, `${article.id} requested copy code before opening`);
      network.folded.push(article.id);
      await openAnswer(page, article);
    }
    if (!article.blocks.length) {
      assert.equal(await controls(page).count(), 0, article.id);
      assert.equal(requests, 0, `${article.id} requested copy code without source`);
      network.noCode.push(article.id);
      if (await page.locator('.prose pre.astro-code').count()) network.textOnly.push(article.id);
      continue;
    }
    await buttons.first().waitFor();
    assert.equal(requests, 1, `${article.id} must load exactly one copy module`);
    assert.equal(await buttons.count(), article.blocks.length, article.id);
    network.loaded.push(article.id);
    for (const [i, block] of article.blocks.entries()) {
      const toolbar = controls(page).nth(i);
      const code = toolbar.locator('xpath=following-sibling::pre[1]/code');
      assert.equal(await code.textContent(), block.text, `${article.id} Shiki output`);
      await code.locator('..').focus();
      await page.keyboard.press('Shift+Tab');
      assert.ok(await buttons.nth(i).evaluate(el => el === document.activeElement), `${article.id} tab order`);
      await page.keyboard.press(i % 2 ? 'Space' : 'Enter');
      await toolbar.getByRole('status').filter({ hasText: '已复制代码。' }).waitFor();
      assert.equal(await page.evaluate(() => window.__codeCopyInput), block.text, `${article.id} API input`);
      const read = await page.evaluate(() => navigator.clipboard.readText());
      assert.equal(norm(read), block.text, `${article.id} native clipboard`);
      if (read.includes('\r\n')) report.nativeLineEndings = 'CRLF';
      assert.ok(await buttons.nth(i).evaluate(el => el === document.activeElement));
      if (i) assert.equal(await controls(page).nth(i - 1).getByRole('status').textContent(), '');
      languages[block.language] = (languages[block.language] || 0) + 1;
      report.verifiedBlocks++;
    }
    if (article === foldedSample.article) {
      const summary = page.locator('.answer summary');
      await summary.focus();
      await page.keyboard.press('Space');
      await buttons.first().waitFor({ state: 'hidden' });
      await page.keyboard.press('Enter');
      await buttons.first().waitFor();
      assert.equal(requests, 1, 'Reopening triggered an extra request');
      assert.equal(await controls(page).count(), article.blocks.length, 'Duplicate toolbars after reopening');
      const anchor = await page.locator('details.answer .prose [id]').first().getAttribute('id');
      requests = 0;
      await page.goto(articleURL(article, '?direct=1#' + encodeURIComponent(anchor)));
      await buttons.first().waitFor();
      assert.equal(requests, 1, 'A deep link must open the answer and request one module');
      report.fragmentAndReopen = article.id;
    }
  }
  await page.goto(articleURL(touchSample.article));
  const link = page.getByRole('link', { name: '复制这段的直链' }).first();
  const url = await link.evaluate(el => el.href);
  await link.click();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), url, 'Paragraph URL copy');
  assert.equal(await page.locator('.copy-status').textContent(), '已复制段落链接');
  await ctx.close();
}

async function checkTouch(browser) {
  const { article, index, block } = touchSample;
  for (const width of [320, 390]) {
    const ctx = await browser.newContext({ viewport: { width, height: 844 }, isMobile: true, hasTouch: true, permissions });
    const page = await ctx.newPage();
    await page.goto(articleURL(article));
    const button = copyButtons(page).nth(index);
    await button.tap();
    const read = await page.evaluate(() => navigator.clipboard.readText());
    assert.equal(norm(read), block.text);
    const bounds = await button.boundingBox();
    assert.ok(bounds.width >= 44 && bounds.height >= 44, 'Touch target must be at least 44 × 44 px');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth === innerWidth), 'Horizontal page overflow');
    await page.screenshot({ path: join(work, `mobile-${width}.png`) });
    await ctx.close();
  }
  report.touch = article.id;
}

async function checkDenial(browser) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await page.goto(articleURL(multi, '?deny-clipboard'));
  await openAnswer(page, multi);
  const denial = await page.evaluate(async () => {
    try { await navigator.clipboard.writeText(''); return 'granted'; } catch (error) { return error.name; }
  });
  assert.equal(denial, 'NotAllowedError', 'The browser must genuinely reject Clipboard.writeText');
  for (const i of [1, 0]) {
    await copyButtons(page).nth(i).tap();
    await controls(page).nth(i).getByRole('status').filter({ hasText: '已选中整段' }).waitFor();
    const field = page.getByRole('textbox', { name: /手动复制/ });
    assert.ok(await field.evaluate(el => el === document.activeElement));
    assert.equal(await field.evaluate(el => el.value.slice(el.selectionStart, el.selectionEnd)), multi.blocks[i].text);
    if (i === 1) await page.screenshot({ path: join(work, 'manual-selection-390.png') });
  }
  assert.equal(await controls(page).nth(1).getByRole('status').textContent(), '');
  await page.keyboard.press(`${modifier}+c`);
  await page.getByRole('button', { name: '返回高亮代码' }).tap();
  assert.equal(await page.locator('.code-manual').count(), 0);
  assert.ok(await copyButtons(page).first().evaluate(el => el === document.activeElement));
  await page.setContent('<textarea></textarea>');
  await page.locator('textarea').focus();
  await page.keyboard.press(`${modifier}+v`);
  assert.equal(await page.locator('textarea').inputValue(), multi.blocks[0].text, 'Manual clipboard including final LF');
  report.denied = multi.id;
  await ctx.close();
}

async function checkNoScript(browser) {
  const ctx = await browser.newContext({ javaScriptEnabled: false, permissions });
  const page = await ctx.newPage();
  const { article, block } = foldedSample;
  await page.goto(articleURL(article));
  assert.equal(await controls(page).count(), 0);
  assert.equal(await page.locator('details.answer').getAttribute('open'), null);
  await openAnswer(page, article);
  const snippet = page.locator('pre.astro-code > code');
  // Find the exact folded excerpt even when a question contains several code blocks.
  const selected = await snippet.evaluateAll((nodes, expected) => {
    const code = nodes.find(node => node.textContent === expected);
    if (!code) return null;
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    return selection.toString();
  }, block.text);
  // Chromium can drop a final LF from a static DOM range, while preserving the code body.
  assert.ok(selected === block.text || selected + '\n' === block.text, 'Static source must remain selectable');
  await page.keyboard.press(`${modifier}+c`);
  await page.setContent('<textarea></textarea>');
  await page.locator('textarea').focus();
  await page.keyboard.press(`${modifier}+v`);
  assert.equal(await page.locator('textarea').inputValue(), selected, 'Native copy/paste with site JS disabled');
  report.noScript = { article: article.id, preservedTerminalLF: selected.endsWith('\n') };
  await ctx.close();
}

let browser;
try {
  browser = await chromium.launch({ executablePath: values.edge || process.env.EDGE_PATH });
  report.browser = browser.version();
  await checkCorpus(browser);
  await checkTouch(browser);
  await checkDenial(browser);
  await checkNoScript(browser);
  await writeFile(join(work, 'code-copy-report.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(`Verified ${report.verifiedBlocks} code blocks across ${network.loaded.length} of ${articles.length} articles. Report: ${work}`);
} finally {
  if (browser) await browser.close();
  await new Promise(done => server.close(done));
}
