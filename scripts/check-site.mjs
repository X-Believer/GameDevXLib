import { readdir, readFile, stat } from "node:fs/promises";
import { createHash } from "node:crypto";
import { resolve, relative, sep } from "node:path";
import assert from "node:assert/strict";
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
  for (const match of html.matchAll(/\b(?:href|src|action)="([^"]+)"/g)) {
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
const notes = (await readdir("content/notes")).filter((s) => s.endsWith(".md"));
const homePage = cache.get(resolve(dist, "index.html"));
const catalogURL = homePage.match(/\bdata-catalog-url="([^"]+)"/)?.[1];
assert.ok(catalogURL?.startsWith(base + "catalog/"), "Missing three-dimensional archive catalog URL");
const catalogFile = catalogURL.slice(base.length);
assert.match(catalogFile, /^catalog\/[a-f0-9]{64}\.json$/);
const raw = await readFile(resolve(dist, catalogFile));
const fingerprint = createHash("sha256").update(raw).digest("hex");
assert.equal(catalogFile, "catalog/" + fingerprint + ".json", "Archive catalog fingerprint mismatch");
const { records } = JSON.parse(raw);
assert.deepEqual(records.map(record => record.id + ".md").sort(), [...notes].sort(), "Archive and article IDs differ");
for (const record of records) {
  const article = cache.get(resolve(dist, "notes", record.id, "index.html"));
  assert.ok(article, record.href);
  const body = article.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1];
  assert.ok(body && /<article\b[^>]*\bdata-pagefind-body\b/.test(body), "Indexed article must be inside the page body: " + record.id);
  assert.equal(record.href, base + "notes/" + record.id + "/");
  for (const section of [...record.headings, ...record.passages]) {
    assert.ok(section.href.startsWith(record.href + "#"), section.href);
    const anchor = decodeURIComponent(section.href.slice(record.href.length + 1));
    assert.ok(article.includes('id="' + anchor + '"'), section.href);
  }
}
for (const note of notes)
  assert(
    cache.has(resolve(dist, "notes", note.slice(0, -3), "index.html")),
    note,
  );
assert(
  await exists(resolve(dist, "pagefind/pagefind.js")),
  "Search module missing",
);
const index = JSON.parse(await readFile(resolve(dist, "pagefind/pagefind-entry.json"), "utf8"));
assert.equal(index.languages.zh?.page_count, notes.length, "Incorrect number of indexed articles");
const filters = await readdir(resolve(dist, "pagefind/filter"));
assert.ok(filters.filter(name => name.endsWith(".pf_filter")).length >= 6, "Expected the six article search facets");
if (failures.length)
  throw new Error(JSON.stringify(failures.slice(0, 25), null, 2));
console.log(
  "Verified " +
    documents.length +
    " static pages, " +
    notes.length +
    " notes, the catalog fingerprint, project-relative links and anchors.",
);
