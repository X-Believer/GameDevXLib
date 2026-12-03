import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';

const { values } = parseArgs({ options: {
  site: { type: 'string' }, work: { type: 'string' }, playwright: { type: 'string' }, edge: { type: 'string' },
} });
const home = new URL('interview/', values.site || 'http://127.0.0.1:4321/GameDevXLib/').href;
const work = resolve(values.work || 'node_modules/.cache/interview-qa');
await mkdir(work, { recursive: true });
process.env.TMP = process.env.TEMP = process.env.TMPDIR = work;
const require = createRequire(import.meta.url);
const { chromium } = require(values.playwright || process.env.PLAYWRIGHT_MODULE || 'playwright-core');
const browser = await chromium.launch({ executablePath: values.edge || process.env.EDGE_PATH });
try {
  const ctx = await browser.newContext({ viewport: { width: 320, height: 640 } });
  const hub = await ctx.newPage();
  await hub.goto(home);
  const question = await hub.locator('[data-question] a').first().getAttribute('href');
  const count = await hub.locator('[data-question]').count();
  assert.ok(count >= 112);
  const groups = ['基础概念', '场景题', '项目追问', '能力与效果情景', '战斗与伤害情景', '联机与角色情景', '界面与移动情景'];
  assert.deepEqual(await hub.locator('.practice-group h2').allTextContents(), groups);
  assert.deepEqual(await hub.locator('.practice-sections a').allTextContents(), groups);
  const scenarios = await hub.locator('[data-question^="gas-scenario-"]').evaluateAll(rows => rows.map(row => row.dataset.question));
  assert.deepEqual(scenarios.slice(0, 100), Array.from({ length: 100 }, (_, i) => 'gas-scenario-' + String(i + 1).padStart(3, '0')));
  await hub.getByRole('link', { name: '能力与效果情景', exact: true }).click();
  await hub.waitForURL(url => url.hash === '#practice-group-4');
  const scenario = await ctx.newPage();
  await scenario.goto(new URL('../notes/gas-scenario-001/', home).href);
  assert.ok(await scenario.getByRole('heading', { name: '面试情景' }).isVisible());
  assert.equal(await scenario.locator('.answer').getAttribute('open'), null);
  await scenario.getByText('展开参考解析', { exact: true }).press('Enter');
  assert.ok(await scenario.getByRole('heading', { name: '知识点' }).isVisible());
  assert.ok(await scenario.getByRole('heading', { name: '追问' }).isVisible());
  assert.match(await scenario.locator('.answer code').first().textContent(), /InitAbilityActorInfo/);
  await scenario.waitForFunction(() => document.querySelector('.answer img')?.naturalWidth > 0);
  assert.ok(await scenario.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await scenario.locator('details.sources summary').click();
  const source = await scenario.locator('details.sources a').first().getAttribute('href');
  assert.match(source, /GASDocumentation\/blob\/8f76c5780bdea69e0ea2cc161ab2f435f04182eb\/.*#L\d+$/);
  const english = await ctx.newPage();
  await english.goto(new URL('../en/interview/', home).href);
  assert.equal(await english.locator('html').getAttribute('lang'), 'en');
  assert.equal(await english.locator('[data-question]').count(), count);
  await english.getByRole('link', { name: 'UI & movement', exact: true }).waitFor();
  await english.locator('[data-question="gas-scenario-001"] a').click();
  assert.ok(await english.getByRole('heading', { name: 'Scenario' }).isVisible());
  await english.getByText('Reveal the explanation', { exact: true }).press('Enter');
  assert.ok(await english.getByRole('heading', { name: 'Suggested answer' }).isVisible());
  assert.equal(await english.locator('details.answer img').getAttribute('src'), '/GameDevXLib/labs/gas-scenarios/actor-info.svg');
  for (const [language, page] of [['', scenario], ['en/', english]]) {
    const library = new URL('../' + language + 'library/?q=InitGlobalData&category=gas', home);
    await page.goto(library.href);
    await page.locator('#result-gas-scenario-025').waitFor();
  }
  await english.close();
  await scenario.close();
  const review = hub.getByRole('button', { name: '只看待复习' });
  await review.click();
  await hub.getByText('还没有标为「待复习」的题目。').waitFor();
  await review.click();
  const reader = await ctx.newPage();
  await reader.goto(new URL(question, home).href);
  assert.equal(await reader.locator('.answer').getAttribute('open'), null);
  await reader.locator('details.answer summary').focus();
  await reader.keyboard.press('Enter');
  assert.ok(await reader.locator('details.answer pre').count());
  assert.notEqual(await reader.locator('.answer').getAttribute('open'), null);
  await reader.getByRole('button', {name:'待复习',exact:true}).click();
  await hub.locator('[data-question] .mark').getByText('待复习',{exact:true}).waitFor();
  await review.click();
  assert.equal(await hub.locator('[data-question]:visible').count(), 1);
  await reader.reload();
  assert.equal(await reader.getByRole('button',{name:'待复习',exact:true}).getAttribute('aria-pressed'),'true');
  await reader.getByRole('button',{name:'能独立讲清',exact:true}).click();
  await hub.locator('#review-empty:visible').waitFor();
  await review.click();
  assert.ok((await hub.locator('#practice-count').textContent()).includes('1 / '+count));
  await reader.getByRole('button',{name:'能独立讲清',exact:true}).click();
  await hub.waitForFunction(count => document.querySelector('#practice-count').textContent.includes('0 / '+count),count);
  await reader.goto(new URL(question + '?trail=interview',home).href);
  assert.equal(await reader.locator('.practice-sequence').isVisible(),false);
  assert.equal(await reader.locator('.lesson-nav:not([hidden])').count(),1);
  assert.ok(await hub.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));
  // Keep the previous question marked and saved while practising the newest entry.
  const finalPair = await hub.locator('[data-question]').evaluateAll(rows => rows
    .map(row => row.dataset.question).sort((a, b) => a.localeCompare(b, 'en', { numeric: true })).slice(-2));
  const [previous, latest] = finalPair;
  const questionLink = id => hub.locator('[data-question="' + id + '"] a');
  await reader.goto(new URL(await questionLink(previous).getAttribute('href'), home).href);
  await reader.locator('[data-state="review"]').press('Space');
  await reader.locator('[data-save-id]').press('Space');
  const readStorage = () => reader.evaluate(() => Object.fromEntries(Object.entries(localStorage)));
  const original = await readStorage();
  const lastHref = new URL(await questionLink(latest).getAttribute('href'), home).href;
  await reader.locator('.practice-sequence').getByRole('link', { name: /下一题/ }).press('Enter');
  await reader.waitForURL(lastHref);
  assert.equal(await reader.locator('.assessment [aria-pressed="true"]').count(), 0);
  assert.deepEqual(await readStorage(), original);
  await reader.locator('details.answer summary').press('Enter');
  await reader.locator('[data-state="ready"]').press('Space');
  await reader.reload();
  await reader.locator('[data-state="ready"][aria-pressed="true"]').waitFor();
  assert.equal(await reader.locator('.practice-sequence a').count(), 1);
  await reader.locator('.practice-sequence a').press('Enter');
  await reader.waitForURL(url => url.hash === '#question-' + latest);
  assert.equal(await reader.locator('[data-question="' + previous + '"] .mark').textContent(), '待复习');
  assert.equal(await reader.locator('[data-question="' + latest + '"] .mark').textContent(), '能独立讲清');
  assert.deepEqual(await readStorage(), { ...original, ['GameDevXLib:interview:v1:' + latest]: 'ready' });
  const plain=await browser.newContext({javaScriptEnabled:false});
  const page=await plain.newPage();
  await page.goto(home);
  assert.equal(await page.locator('[data-question]:visible').count(),count);
  await page.locator('[data-question] a').first().click();
  await page.locator('details.answer summary').click();
  assert.notEqual(await page.locator('.answer').getAttribute('open'),null);
  await page.getByRole('link',{name:/下一题/}).click();
  assert.ok(page.url().includes('/notes/gas-2/'));
  // Source credits link to the full searchable question bank.
  await reader.goto(new URL('../notes/gas-2/', home).href);
  for (const author of ['Dan Kestranek', 'Epic Games']) {
    await reader.locator('.credits').getByRole('link', { name: author }).click();
    const category = reader.locator('#category');
    await category.selectOption('gas');
    const ids = [];
    const collect = () => reader.locator('#results a.result').evaluateAll(links => links.map(link => link.id));
    await reader.waitForFunction(() => new URL(location.href).searchParams.get('category') === 'gas');
    ids.push(...await collect());
    while (await reader.locator('#next').isVisible() && await reader.locator('#next').isEnabled()) {
      const first = ids.at(-1);
      await reader.locator('#next').click();
      await reader.waitForFunction(id => !document.getElementById(id), first);
      ids.push(...await collect());
    }
    for (let i = 1; i <= 12; i++)
      assert.equal(ids.includes('result-gas-' + i), author === 'Dan Kestranek' || i !== 10, author + ' / gas-' + i);
    for (const id of scenarios) assert.ok(ids.includes('result-' + id), author + ' / ' + id);
    await reader.goto(new URL('../notes/gas-2/', home).href);
  }
  const blocked=await browser.newContext();
  await blocked.addInitScript(()=>{Storage.prototype.setItem=()=>{throw new Error('Storage unavailable');};});
  const restricted=await blocked.newPage();
  await restricted.goto(new URL(question,home).href);
  await restricted.getByRole('button',{name:'待复习',exact:true}).click();
  await restricted.getByText('浏览器未允许保存本机记录。').waitFor();
  console.log('Verified '+count+' questions, clean answer entry, category routes, keyboard, cross-tab progress, final-question navigation, saved records, undo, mobile, blocked storage and no-JS practice.');
} finally { await browser.close(); }
