import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";

const { values } = parseArgs({ options: Object.fromEntries(
  ["site", "baseline", "work", "playwright", "edge"].map(key => [key, { type: "string" }])
) });
const work = resolve(values.work ?? "node_modules/.cache/search-highlight-check");
await mkdir(work, { recursive: true });
process.env.TEMP = process.env.TMP = process.env.TMPDIR = work;
const require = createRequire(import.meta.url);
const { chromium } = require(values.playwright || process.env.PLAYWRIGHT_MODULE || "playwright-core");
const edge = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const browser = await chromium.launch({ executablePath: values.edge || process.env.EDGE_PATH || (existsSync(edge) ? edge : undefined) });
const report = {};

try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const module = await readFile(new URL("../src/lib/search-excerpt.js", import.meta.url), "utf8");
  const fixtures = [
    {
      value: "TArray&lt;AActor*&gt; &amp; <mark>PlayerState</mark>，<mark>&#x89D2;&#33394;</mark>",
      text: "TArray<AActor*> & PlayerState，角色", marks: ["PlayerState", "角色"],
    },
    {
      value: '<a href="/unused">label</a> <mark class="unused">literal</mark> &lt;mark&gt; &amp;lt; <mark>&lt;section&gt;</mark>',
      text: '<a href="/unused">label</a> <mark class="unused">literal</mark> <mark> &lt; <section>', marks: ["<section>"],
    },
    { value: "A &copy; B &unknown; C <mark></mark>", text: "A © B &unknown; C ", marks: [""] },
  ];
  await page.goto("about:blank");
  for (const fixture of fixtures) {
    const result = await page.evaluate(async ({ module, value }) => {
      const { highlightedExcerpt } = await import("data:text/javascript," + encodeURIComponent(module));
      const el = document.createElement("p");
      el.append(highlightedExcerpt(value));
      return {
        text: el.textContent, marks: [...el.querySelectorAll("mark")].map(node => node.textContent),
        allowed: [...el.querySelectorAll("*")].every(node => node.tagName === "MARK" && node.attributes.length === 0),
      };
    }, { module, value: fixture.value });
    assert.deepEqual(result, { text: fixture.text, marks: fixture.marks, allowed: true });
  }

  async function search(base, query, category = "") {
    const url = new URL("library/", base);
    url.searchParams.set("q", query);
    if (category) url.searchParams.set("category", category);
    await page.goto(url.href);
    await page.waitForFunction(() => document.querySelector("#results .result") && !document.querySelector("#summary").textContent.includes("正在检索"));
    assert.ok(!(await page.locator("#summary").innerText()).includes("暂不可用"));
    return page.locator("#results .result").evaluateAll(cards => cards.map(card => ({
      id: card.id, title: card.querySelector("h2").textContent, href: card.getAttribute("href"),
      snippet: card.querySelector("p").textContent, marks: [...card.querySelectorAll("mark")].map(mark => mark.textContent),
    })));
  }

  const site = values.site || "http://127.0.0.1:4321/GameDevXLib/";
  for (const query of ["PlayerState", "回滚 输入"]) {
    const slug = query === "PlayerState" ? "player-state" : "rollback-input";
    const before = values.baseline ? await search(values.baseline, query) : null;
    if (before) await page.locator("#results .result").first().screenshot({ path: join(work, slug + "-before.png") });
    const after = await search(site, query);
    const first = after.find(row => row.marks.length && row.href.includes("#"));
    assert.ok(first, "Expected a highlighted passage with an anchor for " + query);
    if (before) {
      assert.ok(before.every(row => row.marks.length === 0));
      assert.deepEqual(after.map(({ marks, ...row }) => row), before.map(({ marks, ...row }) => row));
      await page.locator("#results .result").first().screenshot({ path: join(work, slug + "-after.png") });
    }
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 844 });
      const overflow = await page.locator("#results").evaluate(el => el.scrollWidth > el.clientWidth);
      assert.equal(overflow, false);
    }
    report[query] = { first, countOnPage: after.length };
  }

  const filtered = await search(site, "PlayerState", "engine");
  await page.locator("#query").focus();
  await page.keyboard.press("ArrowDown");
  assert.equal(await page.evaluate(() => document.activeElement.id), filtered[0].id);
  await page.keyboard.press("Escape");
  assert.equal(await page.evaluate(() => document.activeElement.id), "query");
  const destination = filtered.find(row => row.marks.length > 0 && row.href.includes("#"));
  await page.locator("#" + destination.id).focus();
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1))));
  await page.goBack();
  await page.waitForFunction(id => document.activeElement.id === id, destination.id);
  assert.equal(await page.locator("#category").inputValue(), "engine");
  const expectedFirst = (await search(site, "回滚 输入"))[0];
  await search(site, "PlayerState");
  const focusedAfterEdit = await page.evaluate(() => {
    const input = document.querySelector("#query");
    input.focus();
    input.value = "回滚 输入";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }));
    return document.activeElement.id;
  });
  assert.equal(focusedAfterEdit, "query", "A pending query must not focus the previous result");
  await page.keyboard.press("Enter");
  await page.waitForFunction(id => location.pathname.endsWith("/library/")
    && document.activeElement === document.querySelector("#results .result")
    && document.activeElement.id === id, expectedFirst.id);
  await page.keyboard.press("Enter");
  await page.waitForURL(new URL(expectedFirst.href, site).href);
  const fallback = await browser.newPage();
  await fallback.route("**/pagefind/**", route => route.abort());
  await fallback.goto(new URL("library/?q=PlayerState", site).href);
  await fallback.waitForFunction(() => document.querySelector("#summary").textContent.includes("暂不可用"));
  const plainSubtitle = await fallback.locator("#results .result").first().evaluate(card => {
    const note = JSON.parse(document.querySelector("#catalog").textContent).find(item => "result-" + item.id === card.id);
    return card.querySelector("p").textContent === note.subtitle && !card.querySelector("mark");
  });
  assert.ok(plainSubtitle);
  await writeFile(join(work, "search-highlights.json"), JSON.stringify(report, null, 2));
  console.log("Verified excerpt fixtures, English and Chinese results, both widths, filters, anchors and return focus.");
} finally {
  await browser.close();
}
