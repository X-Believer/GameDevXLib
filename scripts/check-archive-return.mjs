import { locateArchiveShelf } from './locate-archive-shelf.mjs';
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";

const { values } = parseArgs({ options: Object.fromEntries(
  ["site", "artifacts", "playwright", "edge"].map(key => [key, { type: "string" }])
) });
const site = new URL(values.site || "http://127.0.0.1:4321/GameDevXLib/");
if (!site.pathname.endsWith("/")) site.pathname += "/";
const artifacts = resolve(values.artifacts || "node_modules/.cache/archive-return");
await mkdir(artifacts, { recursive: true });
process.env.TEMP = process.env.TMP = process.env.TMPDIR = artifacts;
const { chromium } = createRequire(import.meta.url)(values.playwright || process.env.PLAYWRIGHT_MODULE || "playwright-core");
const windowsEdge = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const browser = await chromium.launch({
  executablePath: values.edge || process.env.EDGE_PATH || (existsSync(windowsEdge) ? windowsEdge : undefined),
  args: ["--enable-webgl", "--enable-unsafe-swiftshader"],
});

try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 820 }, reducedMotion: "reduce" });
  await page.addInitScript(() => localStorage.setItem("GameDevXLib:rhine-settings:v1",
    JSON.stringify({ sound: false, music: false, superPerformance: true, colorTheme: "dark" })));
  const ready = (mode = "archive") => page.waitForFunction(expected =>
    window.rhine?.stats().loaded && window.rhine.stats().mode === expected && !document.querySelector("#loading"),
    mode, { timeout: 90000 });
  const selected = () => page.evaluate(() => window.rhine.stats().selected);
  const back = page.getByRole("link", { name: "返回三维档案" });

  await page.goto(new URL("?scene=archive&mode=3d", site).href);
  await ready();
  const opening = await selected();
  assert.equal(opening, "gdc-2008-portal");
  await (await locateArchiveShelf(page,4)).click();
  const chosen = await selected();
  assert.notEqual(chosen, opening);
  const article = new URL("notes/" + encodeURIComponent(chosen) + "/", site);
  const link = page.locator("#record-full");
  assert.equal(await link.evaluate(anchor => anchor.href), article.href);
  await link.focus();
  await Promise.all([page.waitForURL(article.href), page.keyboard.press("Enter")]);
  await back.waitFor();
  await page.goBack();
  await ready();
  assert.equal(await selected(), chosen);

  await page.locator(".read-file").click();
  await ready("detail");
  await page.getByText("文章摘要与章节", { exact: true }).click();
  const chapter = page.locator(".preview-chapters a").first();
  const chapterUrl = await chapter.evaluate(anchor => anchor.href);
  await chapter.focus();
  await Promise.all([page.waitForURL(chapterUrl), page.keyboard.press("Enter")]);
  assert.ok(await page.evaluate(() => document.getElementById(decodeURIComponent(location.hash.slice(1))) !== null));
  await back.click();
  await ready();
  assert.equal(await selected(), chosen);

  // Issue all repeated keys and request reload in the very same browser task.
  const [, latest] = await Promise.all([
    page.waitForNavigation({ waitUntil: "domcontentloaded" }),
    page.evaluate(() => {
      for (let index = 0; index < 3; index++) {
        document.body.dispatchEvent(new KeyboardEvent("keydown", {
          key: "ArrowDown", repeat: index > 0, bubbles: true, cancelable: true,
        }));
      }
      const id = window.rhine.stats().selected;
      location.reload();
      return id;
    }),
  ]);
  await ready();
  assert.equal(await selected(), latest);
  await page.goto(new URL("?record=" + encodeURIComponent(chosen), site).href);
  await ready();
  assert.equal(await selected(), chosen);
  await page.goto(new URL("?scene=archive&record=no-such-archive-record", site).href);
  await ready();
  assert.equal(await selected(), opening);

  await page.goto(site.href);
  const experiment = page.locator(".entry-study a[href*='/notes/']").first();
  const experimentUrl = await experiment.evaluate(anchor => anchor.href);
  await Promise.all([page.waitForURL(experimentUrl), experiment.click()]);
  assert.equal(await back.count(), 0);
  await page.goto(article.href);
  assert.equal(await back.count(), 0);
  for (const locale of ["", "en/"]) {
    if (locale) await page.goto(new URL(locale + "notes/" + encodeURIComponent(chosen) + "/", site).href);
    const logo = page.locator(".global-header .brand");
    assert.match(await logo.getAttribute("aria-label"), /返回磁带页|Return to tape archive/);
    await logo.click();
    await ready();
    assert.equal(await selected(), chosen);
    assert.equal(new URL(page.url()).pathname, new URL(locale, site).pathname);
    assert.equal(new URL(page.url()).searchParams.get("scene"), "archive");
  }
  const checked = { opening, chosen, chapter: new URL(chapterUrl).hash, immediateReload: latest,
    invalidSlugFallback: opening, labAndDirectReadingHaveNoArchiveBreadcrumb: true, articleLogoReturnsToTape: true };
  await writeFile(join(artifacts, "archive-return.json"), JSON.stringify(checked, null, 2) + "\n");
  console.log("Archive return checks passed.", checked);
} finally {
  await browser.close();
}
