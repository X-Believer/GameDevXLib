import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";

const { values } = parseArgs({ options: Object.fromEntries(
  ["site", "work", "playwright", "edge"].map(key => [key, { type: "string" }])
) });
const site = values.site || "http://127.0.0.1:4321/GameDevXLib/";
const work = resolve(values.work || "node_modules/.cache/catalog-welcome");
await mkdir(work, { recursive: true });
process.env.TEMP = process.env.TMP = process.env.TMPDIR = work;
const require = createRequire(import.meta.url);
const { chromium } = require(values.playwright || process.env.PLAYWRIGHT_MODULE || "playwright-core");
const edge = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const browser = await chromium.launch({
  executablePath: values.edge || process.env.EDGE_PATH || (existsSync(edge) ? edge : undefined),
  args: ["--enable-webgl", "--enable-unsafe-swiftshader"],
});
const report = { browser: browser.version(), captures: [] };
async function start(viewport, reducedMotion = "no-preference") {
  const mobile = viewport.width < 600;
  const context = await browser.newContext({ viewport, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 1, reducedMotion, colorScheme: "dark" });
  await context.addInitScript(() => localStorage.setItem("GameDevXLib:rhine-settings:v1", JSON.stringify({ sound: false, music: false, colorTheme: "dark" })));
  const page = await context.newPage();
  page.on("pageerror", error => console.error("Page error", error.message));
  await page.goto(site + "?mode=3d", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.querySelector("#gdx-recovery:not([hidden]),.error-state,.entry-silent:enabled"), undefined, { timeout: 120000 });
  if (await page.locator("#gdx-recovery:not([hidden]),.error-state").count()) {
    const cause = await page.evaluate(async () => {
      const module = performance.getEntriesByType("resource").find(entry => /\/main\.[\w-]+\.js$/.test(entry.name));
      if (module) { try { await import(module.name); } catch (error) { return error.stack; } }
      return document.querySelector("#loading,#gdx-connect")?.textContent;
    });
    throw Error("Startup failed: " + cause);
  }
  await page.locator(".entry-silent").click();
  await page.waitForFunction(() => window.rhine?.stats().startup === "started" && !document.querySelector("#loading"));
  return { page, context };
}
try {
  for (const viewport of [{ width: 1600, height: 900 }, { width: 390, height: 844 }, { width: 320, height: 568 }]) {
    const { page, context } = await start(viewport);
    await page.evaluate(() => window.rhine.seek(19.15));
    await page.locator('.catalog-welcome[aria-hidden="false"]').waitFor();
    await page.waitForFunction(() => document.querySelector(".catalog-welcome").style.getPropertyValue("--intro-progress") === "1");
    const measure = await page.evaluate(async () => {
      const { records, columns } = await (await fetch(document.querySelector("#viewport").dataset.catalogUrl)).json();
      const cover = document.querySelector(".catalog-welcome");
      const lanes = [...cover.querySelectorAll("li")].map(li => [li.querySelector("span").textContent, Number(li.querySelector("b").textContent)]);
      const expected = columns.map(label => [label, records.filter(r => r.category === label).length]);
      const bounds = cover.getBoundingClientRect();
      const selectors = [".catalog-author", "h2", ".catalog-subject", ".catalog-total", ".catalog-lanes", ".catalog-folios"];
      return {
        phase: document.querySelector("#stage").dataset.boot, title: cover.querySelector("h2").textContent, author: cover.querySelector(".catalog-author").textContent,
        total: Number(cover.querySelector(".catalog-total b").textContent), records: records.length, lanes, expected,
        inside: selectors.every(selector => {
          const r = cover.querySelector(selector).getBoundingClientRect();
          return r.width > 0 && r.height > 0 && r.left >= bounds.left - 1 && r.right <= bounds.right + 1
            && r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight;
        }),
      };
    });
    assert.equal(measure.phase, "welcome");
    assert.equal(measure.title, "GameDevXLib");
    assert.equal(measure.author, "Shuyang Xing");
    assert.equal(measure.total, measure.records);
    assert.deepEqual(measure.lanes, measure.expected);
    assert.ok(measure.inside, "The real opening should fit " + viewport.width);
    await page.screenshot({ path: join(work, "welcome-" + viewport.width + ".png") });
    const skip = viewport.width < 600 ? page.locator(".mobile-entry") : page.locator("#skip");
    if (viewport.width < 600) await skip.tap();
    else { await skip.focus(); await page.keyboard.press("Enter"); }
    await page.waitForFunction(() => window.rhine.stats().mode === "archive");
    assert.equal(await page.locator(".catalog-welcome").getAttribute("aria-hidden"), "true");
    report.captures.push({ viewport, ...measure });
    await context.close();
  }
  const reduced = await start({ width: 390, height: 844 }, "reduce");
  assert.equal(await reduced.page.evaluate(() => window.rhine.stats().mode), "archive");
  assert.equal(await reduced.page.locator(".catalog-welcome").getAttribute("aria-hidden"), "true");
  await reduced.context.close();
  await writeFile(join(work, "welcome-check.json"), JSON.stringify(report, null, 2));
  console.log("Verified welcome identity, current catalog counts, three layouts, keyboard/touch skip and reduced motion.");
} finally {
  await browser.close();
}
