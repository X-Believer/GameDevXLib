import { searchArticles } from "./search-initial.js";
import { projectBase, sitePath, notePath, isEnglish } from "./paths.js";
import { highlightedExcerpt } from "./search-excerpt.js";

const directory = document.querySelector("#catalog-links");
let entries;

function localEntries() {
  if (entries) return entries;
  const columns = Object.entries(JSON.parse(document.querySelector("#catalog-fields").textContent));
  entries = Array.from(directory.querySelectorAll("a"), (link, index) => {
    const item = { id: link.pathname.split("/").filter(Boolean).at(-1), title: link.textContent };
    for (const [field, values] of columns) item[field] = values[index];
    return item;
  });
  return entries;
}
const get = (id) => document.getElementById(id);
const filters = {
  category: get("category"),
  year: get("year"),
  kind: get("kind"),
  status: get("statusFilter"),
  person: get("person"),
};
const query = get("query");
const resultList = get("results");
const recovery = element("button", "", "search-recovery");
recovery.type = "button";
recovery.id = "expand-search-filters";
const size = 10;
let page = 1,
  generation = 0,
  timer,
  engine;
let returnFocus;
let focusFirstWhenReady = false;
const aliases = new Map([
  ["技能系统", "GAS"],
  ["技能系统组件", "AbilitySystemComponent"],
  ["gameplay ability system", "GAS"],
  [isEnglish ? "杀戮尖塔" : "slay the spire", isEnglish ? "Slay the Spire" : "杀戮尖塔"],
  ["网络回滚", "回滚"],
]);

function restore() {
  focusFirstWhenReady = false;
  const params = new URLSearchParams(location.search);
  query.value = params.get("q") || "";
  for (const [key, field] of Object.entries(filters))
    field.value = params.get(key) || "";
  page = Math.max(1, Math.floor(Number(params.get("page"))) || 1);
  returnFocus = history.state?.focusResult || location.hash.slice(1);
}

function sync(push = false) {
  const params = new URLSearchParams();
  if (query.value.trim()) params.set("q", query.value.trim());
  for (const [key, field] of Object.entries(filters))
    if (field.value) params.set(key, field.value);
  if (page > 1) params.set("page", page);
  const url = location.pathname + (params.size ? "?" + params : "");
  if (url !== location.pathname + location.search) {
    history[push ? "pushState" : "replaceState"](null, "", url);
    window.dispatchEvent(new Event('gdx:reader-location'));
  }
}

function localMatches(text, selected) {
  const terms = text.toLowerCase().split(/\s+/).filter(Boolean);
  return localEntries().filter((n) => {
    if (selected.category && !n.categories.includes(selected.category))
      return false;
    if (selected.person && !n.people.includes(selected.person)) return false;
    if (
      ["year", "kind", "status"].some(
        (key) => selected[key] && selected[key] !== n[key],
      )
    )
      return false;
    if (!terms.length) return true;
    // The fallback catalog is loaded once. Reuse each normalized document
    // across keystrokes while Pagefind warms up or is unavailable.
    n.searchText ??= [
      n.title,
      n.subtitle,
      n.group,
      n.keywords,
      n.year,
      ...n.people,
    ]
      .join(" ")
      .toLowerCase();
    return terms.every((term) => n.searchText.includes(term));
  });
}

function element(tag, text, className) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (className) el.className = className;
  return el;
}

function card(row) {
  const a = document.createElement("a");
  a.className = "result";
  a.href = row.url;
  const slug = new URL(a.href).pathname.split("/").filter(Boolean).at(-1);
  a.id = "result-" + slug;
  a.append(
    element("small", row.group + " · " + row.kind),
    element("h2", row.title),
  );
  const snippet = element("p", row.excerpt ?? "");
  if (row.matchExcerpt) snippet.append(highlightedExcerpt(row.matchExcerpt));
  a.append(snippet);
  return a;
}

async function loadIndex() {
  const path = sitePath("pagefind/pagefind.js");
  const index = await import(/* @vite-ignore */ path);
  await index.options({ baseUrl: projectBase });
  return index;
}

function pageSlice(matches) {
  const pages = Math.max(1, Math.ceil(matches.length / size));
  page = Math.min(page, pages);
  return matches.slice((page - 1) * size, page * size);
}

async function render() {
  const run = ++generation;
  setResultsPending(true);
  const text = query.value.trim();
  const selected = Object.fromEntries(
    Object.entries(filters)
      .filter(([, field]) => field.value)
      .map(([key, field]) => [key, field.value]),
  );
  const hasFilters = Object.keys(selected).length > 0;
  let total,
    unfilteredTotal = 0,
    rows,
    degraded = false;
  if (text) {
    get("summary").textContent = "正在检索…";
    const normalized =
      aliases.get(text.toLowerCase()) || text.replace(/(\d+)\s+ms\b/gi, "$1ms");
    try {
      engine ??= loadIndex();
      const index = await engine;
      const { results, unfilteredResultCount } = await searchArticles(index, normalized, { filters: selected });
      if (run !== generation) return;
      total = results.length;
      unfilteredTotal = unfilteredResultCount;
      const data = await Promise.all(
        pageSlice(results).map((hit) => hit.data()),
      );
      rows = data.map((hit) => {
        const sub = hit.sub_results?.find((section) =>
          section.url.includes("#"),
        );
        const isQuestion = hit.meta.kind === "面试题" || /interview question/i.test(hit.meta.kind);
        const normalizedTitle = hit.meta.title
          .normalize("NFKC")
          .toLowerCase()
          .replace(/\s/g, "");
        const inTitle = text
          .normalize("NFKC")
          .toLowerCase()
          .split(/\s+/)
          .every((term) => normalizedTitle.includes(term));
        const url =
          isQuestion && (inTitle || !sub)
            ? hit.url + "#参考回答"
            : sub?.url || hit.url;
        return {
          title: hit.meta.title,
          group: hit.meta.group,
          kind: hit.meta.kind,
          url,
          matchExcerpt: sub?.excerpt || hit.excerpt,
        };
      });
    } catch {
      if (run !== generation) return;
      engine = undefined;
      degraded = true;
    }
  }
  if (!text || degraded) {
    const list = localMatches(text, selected);
    total = list.length;
    if (text && !total && hasFilters) unfilteredTotal = localMatches(text, {}).length;
    rows = pageSlice(list).map((n) => ({
      ...n,
      url: notePath(n.id),
      excerpt: n.subtitle,
    }));
  }
  if (run !== generation) return;
  sync();
  const pages = Math.max(1, Math.ceil(total / size));
  const canExpand = text && !total && hasFilters && unfilteredTotal > 0;
  get("summary").textContent =
    (text ? "“" + text + "” · " : "") +
    total +
    " 篇资料" +
    (canExpand ? " · 全部资料中有 " + unfilteredTotal + " 篇匹配" : "") +
    (degraded ? " · 正文索引暂不可用，当前按标题与摘要匹配" : "");
  get("results").replaceChildren(...rows.map(card));
  if (canExpand) {
    recovery.textContent = "清除筛选，查看 " + unfilteredTotal + " 篇匹配";
    resultList.append(recovery);
  } else if (!total) {
    const hint = text ? "暂无匹配。试试英文名或较短的关键词。" : "当前筛选组合没有资料。可调整或清除筛选。";
    resultList.append(element("p", hint));
  }
  setResultsPending(false);
  if (returnFocus && (returnFocus.startsWith("result-") || returnFocus === recovery.id)) {
    get(returnFocus)?.focus();
    returnFocus = null;
  } else if (focusFirstWhenReady && document.activeElement === query) {
    resultList.querySelector("a.result, .search-recovery")?.focus();
  }
  focusFirstWhenReady = false;
  get("paging").hidden = pages < 2;
  get("previous").disabled = page <= 1;
  get("next").disabled = page >= pages;
  get("pageLabel").textContent = page + " / " + pages;
}

function change(push) {
  clearTimeout(timer);
  returnFocus = null;
  page = 1;
  sync(push);
  render();
}

function setResultsPending(pending) {
  resultList.inert = pending;
  resultList.setAttribute("aria-busy", String(pending));
}

query.addEventListener("input", () => {
  generation++;
  focusFirstWhenReady = false;
  // Old links must not receive clicks or keyboard focus during the debounce.
  setResultsPending(true);
  clearTimeout(timer);
  timer = setTimeout(() => change(false), 160);
});
query.addEventListener("blur", () => { focusFirstWhenReady = false; });
query.addEventListener("keydown", (event) => {
  if (event.key === "Escape") focusFirstWhenReady = false;
  if (event.key === "ArrowDown" && !event.isComposing) {
    if (resultList.inert) {
      event.preventDefault();
      focusFirstWhenReady = true;
      return;
    }
    const first = resultList.querySelector("a.result, .search-recovery");
    if (first) {
      event.preventDefault();
      first.focus();
    }
  }
});
get("results").addEventListener("keydown", (event) => {
  const current = event.target.closest("a.result, .search-recovery");
  if (!current || event.altKey || event.metaKey || event.ctrlKey) return;
  let next;
  if (event.key === "ArrowDown") next = current.nextElementSibling;
  else if (event.key === "ArrowUp")
    next = current.previousElementSibling || query;
  else if (event.key === "Escape") next = query;
  if (next) {
    event.preventDefault();
    next.focus();
  }
});
get("results").addEventListener("click", (event) => {
  const link = event.target.closest("a.result");
  if (link)
    history.replaceState({ ...history.state, focusResult: link.id }, "");
});
get("lookup").addEventListener("submit", (e) => {
  e.preventDefault();
  change(true);
});
for (const field of Object.values(filters))
  field.addEventListener("change", () => change(true));
get("reset").addEventListener("click", () => {
  query.value = "";
  for (const field of Object.values(filters)) field.value = "";
  change(true);
  query.focus();
});
recovery.addEventListener("click", () => {
  history.replaceState({ ...history.state, focusResult: recovery.id }, "");
  for (const field of Object.values(filters)) field.value = "";
  query.focus({ preventScroll: true });
  focusFirstWhenReady = true;
  change(true);
});
for (const [id, delta] of [
  ["previous", -1],
  ["next", 1],
])
  get(id).addEventListener("click", () => {
    page += delta;
    sync(true);
    render();
  });
window.addEventListener("popstate", () => {
  clearTimeout(timer);
  restore();
  render();
});
directory.hidden = true;
get("directory-intro").hidden = true;
get("search-controls").hidden = false;
restore();
if (new URLSearchParams(location.search).has("focus")) query.focus();
render();
