import { readdir, readFile, stat } from "node:fs/promises";
import { createHash } from "node:crypto";
import { resolve, relative, sep } from "node:path";
import assert from "node:assert/strict";
import { arcadeCatalog } from "../src/lib/arcade-catalog.js";
const dist = resolve("dist");
const base = "/GameDevXLib/";
const host = "https://x-believer.github.io";
const failures = [];
async function pages(root) {
  const all = await readdir(root, { withFileTypes: true });
  return (
    await Promise.all(
      all.map((e) =>
        e.isDirectory()
          ? pages(resolve(root, e.name))
          : e.name.endsWith(".html")
            ? [resolve(root, e.name)]
            : [],
      ),
    )
  ).flat();
}
const documents = await pages(dist);
const cache = new Map(
  await Promise.all(
    documents.map(async (file) => [file, await readFile(file, "utf8")]),
  ),
);
assert(
  !cache.has(resolve(dist, "terminal-bench.html")),
  "Local benchmark cannot ship with the site",
);
const exists = async (path) => {
  try {
    return await stat(path);
  } catch {
    return null;
  }
};
for (const [file, html] of cache) {
  const canonical =
    base +
    relative(dist, file)
      .split(sep)
      .join("/")
      .replace(/index\.html$/, "");
  for (const match of html.matchAll(/\s(?:href|src|action)="([^"]+)"/g)) {
    // Astro can escape query separators as decimal character references.
    const href = match[1].replace(/&(?:amp|#0*38|#x0*26);/gi, "&");
    const url = new URL(href, host + canonical);
    if (url.origin !== host) continue;
    if (!url.pathname.startsWith(base)) {
      failures.push([canonical, url.pathname, "outside project path"]);
      continue;
    }
    let target = resolve(
      dist,
      decodeURIComponent(url.pathname.slice(base.length)),
    );
    if ((await exists(target))?.isDirectory())
      target = resolve(target, "index.html");
    if (!(await exists(target)))
      failures.push([canonical, url.pathname, "missing file"]);
    else if (url.hash && cache.has(target)) {
      const id = decodeURIComponent(url.hash.slice(1));
      if (!cache.get(target).includes('id="' + id + '"'))
        failures.push([canonical, url.href, "missing anchor"]);
    }
  }
}
// A valid HTML link does not guarantee that a deferred CSS chunk can load its fonts.
for (const locale of ["", "en"]) {
  const assetDir = resolve(dist, locale, "_astro");
  const requests = new Set();
  for (const name of await readdir(assetDir)) {
    if (!name.endsWith(".css")) continue;
    const stylesheet = await readFile(resolve(assetDir,name),"utf8");
    const cssURL = new URL(base + (locale ? locale + "/" : "") + "_astro/" + name,host);
    for (const match of stylesheet.matchAll(/url\(\s*["']?([^)"'\s]+\.woff2?)["']?\s*\)/g)) {
      const request = new URL(match[1],cssURL);
      if (request.origin === host) requests.add(request.pathname);
    }
  }
  assert.ok(requests.size, "Expected font declarations in the terminal stylesheet");
  for (const path of requests) {
    assert.ok(path.startsWith(base) && await exists(resolve(dist,path.slice(base.length))), "Missing font: " + path);
  }
}
const notes = (await readdir("content/notes")).filter((s) => s.endsWith(".md"));
const plans = JSON.parse(await readFile("src/lib/algorithm-plans.json", "utf8"));
const planItems = Object.values(plans).map(plan => plan.groups.flatMap(group => group.items));
assert.deepEqual(planItems.map(items => items.length), [100, 150]);
for (const items of planItems) {
  assert.equal(new Set(items.map(item => item.id)).size, items.length);
  assert.ok(items.every((item, index) => item.order === index + 1));
}
const problemIds = new Set(planItems.flat().map(item => item.id));
assert.equal(problemIds.size, 183);
for (const lang of ["zh", "en"]) {
  const localeDir = lang === "en" ? resolve(dist, "en") : dist;
  const localeBase = base + (lang === "en" ? "en/" : "");
  const homePage = cache.get(resolve(localeDir, "index.html"));
  const catalogURL = homePage.match(/\bdata-catalog-url="([^"]+)"/)?.[1];
  assert.ok(catalogURL?.startsWith(localeBase + "catalog/"), "Missing three-dimensional archive catalog URL");
  const catalogFile = catalogURL.slice(localeBase.length);
  assert.match(catalogFile, /^catalog\/[a-f0-9]{64}\.json$/);
  const raw = await readFile(resolve(localeDir, catalogFile));
  const fingerprint = createHash("sha256").update(raw).digest("hex");
  assert.equal(catalogFile, "catalog/" + fingerprint + ".json", "Archive catalog fingerprint mismatch");
  const { records, columns, columnIds } = JSON.parse(raw);
  assert.equal(columns.length, 9);
  assert.deepEqual(columnIds.slice(-4), ["game-appreciation", "portfolio", "arcade", "algorithms"]);
  assert.ok(columns.every(column => records.some(record => record.category === column)));
  const articles = records.filter(record => !record.game && !record.directory);
  const games = records.filter(record => record.game);
  assert.deepEqual(games.map(record => record.game), arcadeCatalog.map(game => game.id));
  assert.ok(games.every(record => record.category === columns[7] && !record.href));
  assert.ok(articles.filter(record => record.kind === "游戏鉴赏").every(record => record.category === columns[5]));
  const algorithmArticles = articles.filter(record => record.category === columns[columnIds.indexOf("algorithms")]);
  const gameAlgorithms = algorithmArticles.filter(record => record.kind === "游戏算法");
  assert.deepEqual(new Set(algorithmArticles.filter(record => record.kind === "算法题解").map(record => record.id)), problemIds);
  assert.ok(gameAlgorithms.length >= 30);
  const algorithmDirectory = cache.get(resolve(localeDir, "categories", "algorithms", "index.html"));
  for (const item of [...planItems.flat(), ...gameAlgorithms]) {
    const href = localeBase + "notes/" + item.id + "/";
    assert.ok(algorithmDirectory?.includes('href="' + href + '"'), "Missing algorithm directory link for " + href);
    const page = cache.get(resolve(localeDir, "notes", item.id, "index.html"));
    assert.ok(page?.includes('data-pagefind-filter="category:algorithms"') && /<pre\b/.test(page), href);
  }
  for (const record of records.filter(record => record.directory)) {
    assert.equal(record.category, columns[6]);
    assert.equal(record.href, localeBase + "portfolio/");
    assert.ok(cache.has(resolve(localeDir,"portfolio","index.html")));
  }
  assert.deepEqual(articles.map(record => record.id + ".md").sort(), [...notes].sort(), "Archive and article IDs differ");
  for (const record of articles) {
    const article = cache.get(resolve(localeDir, "notes", record.id, "index.html"));
    assert.ok(article, record.href);
    assert.ok(article.includes('lang="' + (lang === 'zh' ? 'zh-CN' : 'en') + '"'), record.href);
    const otherBase = base + (lang === 'en' ? '' : 'en/');
    assert.ok(article.includes('href="' + otherBase + 'notes/' + record.id + '/"'), 'Missing corresponding language switch for ' + record.href);
    const otherDir = lang === 'en' ? dist : resolve(dist,'en');
    const counterpart = cache.get(resolve(otherDir,'notes',record.id,'index.html'));
    const otherIds = new Set(Array.from(counterpart.matchAll(/\bid="([^"]+)"/g),m => m[1]));
    for (const heading of [...record.headings,...record.passages]) {
      const id = decodeURIComponent(heading.href.split('#')[1]);
      assert.ok(otherIds.has(id), 'Counterpart is missing anchor for ' + heading.href);
    }
    const body = article.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1];
    assert.ok(body && /<article\b[^>]*\bdata-pagefind-body\b/.test(body), "Indexed article must be inside the page body: " + record.id);
    assert.equal(record.href, localeBase + "notes/" + record.id + "/");
    for (const section of [...record.headings, ...record.passages]) {
      assert.ok(section.href.startsWith(record.href + "#"), section.href);
      const anchor = decodeURIComponent(section.href.slice(record.href.length + 1));
      assert.ok(article.includes('id="' + anchor + '"'), section.href);
    }
  }
  for (const note of notes)
    assert(
      cache.has(resolve(localeDir, "notes", note.slice(0, -3), "index.html")),
      note,
    );
  assert(
    await exists(resolve(localeDir, "pagefind/pagefind.js")),
    "Search module missing",
  );
  const index = JSON.parse(await readFile(resolve(localeDir, "pagefind/pagefind-entry.json"), "utf8"));
  assert.equal(index.languages[lang]?.page_count, notes.length, "Incorrect number of indexed articles");
  const filters = await readdir(resolve(localeDir, "pagefind/filter"));
  assert.ok(filters.filter(name => name.endsWith(".pf_filter")).length >= 6, "Expected the six article search facets");
}
if (failures.length)
  throw new Error(JSON.stringify(failures.slice(0, 25), null, 2));
console.log(
  "Verified " +
    documents.length +
    " static pages, " +
    notes.length +
    " notes in each language, both catalog fingerprints, project-relative links and anchors.",
);
