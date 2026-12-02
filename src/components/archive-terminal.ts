import type { ArchiveScene } from "./archive-scene";
interface Entry {
  id: string;
  title: string;
  subtitle: string;
  group: string;
  kind: string;
}
type Mode = "lite" | "3d";
const modeKey = "gdx-archive-mode";
function initialMode(): Mode {
  try {
    const value = localStorage.getItem(modeKey);
    if (value === "lite" || value === "3d") return value;
  } catch {}
  const network = (
    navigator as Navigator & { connection?: { saveData?: boolean } }
  ).connection;
  return network?.saveData ? "lite" : "3d";
}
const wrap = (i: number, len: number) => ((i % len) + len) % len;
export function initTerminal(root: HTMLElement) {
  const get = <T extends HTMLElement>(sel: string) =>
    root.querySelector<T>(sel)!;
  const entries = JSON.parse(get(".gdx-data").textContent || "[]") as Entry[];
  if (!entries.length) return;
  const stage = get(".gdx-stage"),
    holder = get(".gdx-canvas"),
    detail = get(".gdx-dossier"),
    boot = get(".gdx-boot"),
    back = get<HTMLButtonElement>(".gdx-back");
  const inspector = get<HTMLDialogElement>(".gdx-viewer"),
    viewport = get(".gdx-viewport"),
    open = get<HTMLAnchorElement>(".gdx-open"),
    read = get<HTMLAnchorElement>(".gdx-read");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)"),
    base = root.dataset.base || "/";
  let index = 0,
    drawn = false,
    exploded = false,
    clear = false,
    scene: ArchiveScene | null = null;
  let disposed = false,
    previousFocus: HTMLElement | null = null,
    bootTimer = 0;
  let mode = initialMode(),
    visible = false,
    loading = false;
  const liteRows = [
    ...new Set(entries.length > 2 ? [-1, 0, 1] : entries.map((_, i) => i)),
  ].map((offset) => {
    const row = document.createElement("button");
    row.type = "button";
    row.dataset.op = "select";
    row.dataset.offset = String(offset);
    row.append(document.createElement("b"), document.createElement("span"));
    get(".gdx-lite-list").append(row);
    return { row, offset };
  });
  const controller = new AbortController();
  const excerpts = new Map<string, string[]>();
  let excerptRequest: AbortController | null = null;
  const on = (
    node: EventTarget,
    event: string,
    fn: EventListener,
    opts: AddEventListenerOptions = {},
  ) => node.addEventListener(event, fn, { ...opts, signal: controller.signal });
  try {
    const saved = sessionStorage.getItem("gdx-last-entry");
    const idx = entries.findIndex((n) => n.id === saved);
    if (idx >= 0) index = idx;
  } catch {}
  function display() {
    const offset = wrap(index, entries.length),
      n = entries[offset],
      serial = String(offset + 1).padStart(2, "0");
    get(".gdx-index b").textContent = serial;
    get(".gdx-current small").textContent = n.group;
    get(".gdx-current strong").textContent = n.title;
    get(".gdx-num").textContent = serial + " / " + n.kind;
    get(".gdx-title").textContent = n.title;
    get(".gdx-summary").textContent = n.subtitle;
    open.href = read.href = base + "notes/" + encodeURIComponent(n.id) + "/";
    for (const { row, offset } of liteRows) {
      const slot = wrap(index + offset, entries.length);
      row.firstElementChild!.textContent = String(slot + 1).padStart(2, "0");
      row.lastElementChild!.textContent = entries[slot].title;
      row.setAttribute("aria-current", String(offset === 0));
    }
    if (drawn) void showExcerpt(read.href);
    try {
      sessionStorage.setItem("gdx-last-entry", n.id);
    } catch {}
    scene?.update(index, drawn);
  }
  async function showExcerpt(url: string) {
    const panel = get(".gdx-excerpt");
    excerptRequest?.abort();
    excerptRequest = null;
    panel.hidden = true;
    panel.replaceChildren();
    const draw = (paragraphs: string[]) => {
      if (!drawn || url !== read.href || disposed) return;
      for (const text of paragraphs) {
        const p = document.createElement("p");
        p.textContent = text;
        panel.append(p);
      }
      panel.hidden = paragraphs.length === 0;
    };
    const known = excerpts.get(url);
    if (known) {
      draw(known);
      return;
    }
    const request = new AbortController();
    excerptRequest = request;
    try {
      const result = await fetch(url, { signal: request.signal });
      if (!result.ok) return;
      const page = new DOMParser().parseFromString(
        await result.text(),
        "text/html",
      );
      const paragraphs = Array.from(
        page.querySelectorAll(".prose > p"),
        (p) => p.textContent?.trim() || "",
      )
        .filter((t) => t.length >= 18)
        .slice(0, 2);
      excerpts.set(url, paragraphs);
      draw(paragraphs);
    } catch {
      /* The summary and ordinary article link remain available. */
    }
  }
  function select(i: number) {
    if (!boot.hidden) endBoot();
    index = i;
    display();
    get(".gdx-status").textContent = entries[wrap(index, entries.length)].title;
  }
  function endBoot() {
    boot.hidden = true;
    root.classList.remove("gdx-booting");
    clearTimeout(bootTimer);
    scene?.intro(false);
  }
  function setDetail(value: boolean) {
    if (drawn === value) return;
    drawn = value;
    endBoot();
    detail.hidden = !drawn;
    back.hidden = !drawn;
    root.classList.toggle("gdx-detail", drawn);
    detail.classList.toggle("gdx-reveal", drawn && !reduced.matches);
    if (drawn) {
      previousFocus = document.activeElement as HTMLElement;
      read.focus({ preventScroll: true });
      void showExcerpt(read.href);
    } else {
      excerptRequest?.abort();
      (previousFocus?.isConnected ? previousFocus : stage)?.focus({
        preventScroll: true,
      });
    }
    scene?.update(index, drawn);
  }
  function resetModel() {
    exploded = false;
    clear = false;
    scene?.reset();
    inspector
      .querySelectorAll("[aria-pressed]")
      .forEach((el) => el.setAttribute("aria-pressed", "false"));
  }
  function unavailable() {
    scene?.dispose();
    scene = null;
    setMode("lite", false);
    const notice = get(".gdx-fallback");
    notice.hidden = false;
    get(".gdx-fallback span").textContent = "当前使用二维档案导航";
  }
  function setMode(value: Mode, remember: boolean) {
    mode = value;
    if (remember) {
      try {
        localStorage.setItem(modeKey, value);
      } catch {}
    }
    const lite = value === "lite";
    root.dataset.mode = value;
    get(".gdx-modes").hidden = false;
    get('[data-op="mode-lite"]').setAttribute("aria-pressed", String(lite));
    get('[data-op="mode-3d"]').setAttribute("aria-pressed", String(!lite));
    get(".gdx-lite").hidden = !lite;
    holder.hidden = lite;
    get(".gdx-fallback").hidden = true;
    get('[data-op="viewer"]').hidden = lite || !scene;
    if (lite) {
      endBoot();
      if (inspector.open) inspector.close();
    }
    scene?.setActive(!lite);
    if (!lite && visible) void start();
  }
  function activate(op: string) {
    if (op === "mode-lite" || op === "mode-3d")
      setMode(op === "mode-lite" ? "lite" : "3d", true);
    if (op === "skip") endBoot();
    if (op === "prev" || op === "next")
      select(index + (op === "next" ? 1 : -1));
    if (op === "back") setDetail(false);
    if (op === "viewer" && scene) {
      resetModel();
      inspector.showModal();
      scene.inspect(viewport);
    }
    if (op === "close" && inspector.open) inspector.close();
    if (op === "reset") resetModel();
    if (op === "rotate") scene?.rotate(0.32, 0);
    if (op === "zoom-in" || op === "zoom-out")
      scene?.zoom(op === "zoom-in" ? -0.4 : 0.4);
    if (op === "explode") {
      exploded = !exploded;
      scene?.explode(exploded);
      get('[data-op="explode"]').setAttribute("aria-pressed", String(exploded));
    }
    if (op === "glass") {
      clear = !clear;
      scene?.clearGlass(clear);
      get('[data-op="glass"]').setAttribute("aria-pressed", String(clear));
    }
  }
  on(inspector, "close", () => {
    resetModel();
    scene?.inspect(null);
  });
  on(root, "click", (event) => {
    const el = (event.target as Element).closest<HTMLElement>(
      "[data-op],.gdx-open",
    );
    if (!el) return;
    if (el.dataset.op === "select") {
      select(index + Number(el.dataset.offset));
      setDetail(true);
      return;
    }
    if (el === open) {
      if (!(event as MouseEvent).ctrlKey && !(event as MouseEvent).metaKey) {
        event.preventDefault();
        if (drawn) read.focus();
        else setDetail(true);
      }
      return;
    }
    activate(el.dataset.op || "");
  });
  on(root, "keydown", (event) => {
    const e = event as KeyboardEvent;
    if (inspector.open || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "Escape" && drawn) {
      e.preventDefault();
      setDetail(false);
      return;
    }
    if (e.target !== stage && e.target !== holder) return;
    const step: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -5,
      ArrowDown: 5,
    };
    if (step[e.key]) {
      e.preventDefault();
      select(index + step[e.key]);
    } else if (e.key === "Enter") {
      e.preventDefault();
      setDetail(true);
    }
  });
  let drag: { x: number; y: number; pointer: number } | null = null;
  on(holder, "pointerdown", (event) => {
    const e = event as PointerEvent;
    if (!e.isPrimary || e.button !== 0 || drawn) return;
    stage.focus({ preventScroll: true });
    drag = { x: e.clientX, y: e.clientY, pointer: e.pointerId };
    holder.setPointerCapture(e.pointerId);
  });
  on(holder, "pointerup", (event) => {
    const e = event as PointerEvent;
    if (!drag || drag.pointer !== e.pointerId) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    drag = null;
    if (Math.abs(dx) > 32 && Math.abs(dx) > Math.abs(dy))
      select(index + (dx < 0 ? 1 : -1));
    else if (Math.hypot(dx, dy) < 10) {
      const i = scene?.pick(e.clientX, e.clientY);
      if (i != null) {
        select(i);
        setDetail(true);
      }
    }
  });
  on(holder, "pointercancel", () => {
    drag = null;
  });
  let orbit: { id: number; x: number; y: number } | null = null;
  on(viewport, "pointerdown", (event) => {
    const e = event as PointerEvent;
    if (!e.isPrimary || e.button !== 0) return;
    orbit = { id: e.pointerId, x: e.clientX, y: e.clientY };
    viewport.setPointerCapture(e.pointerId);
  });
  on(viewport, "pointermove", (event) => {
    const e = event as PointerEvent;
    if (orbit?.id !== e.pointerId) return;
    scene?.rotate(
      -(e.clientX - orbit.x) * 0.012,
      (e.clientY - orbit.y) * 0.008,
    );
    orbit.x = e.clientX;
    orbit.y = e.clientY;
  });
  for (const event of ["pointerup", "pointercancel"])
    on(viewport, event, () => {
      orbit = null;
    });
  on(
    viewport,
    "wheel",
    (event) => {
      const e = event as WheelEvent;
      e.preventDefault();
      scene?.zoom(Math.sign(e.deltaY) * 0.24);
    },
    { passive: false },
  );
  on(viewport, "keydown", (event) => {
    const e = event as KeyboardEvent;
    const offsets: Record<string, [number, number]> = {
      ArrowLeft: [-0.18, 0],
      ArrowRight: [0.18, 0],
      ArrowUp: [0, 0.12],
      ArrowDown: [0, -0.12],
    };
    if (offsets[e.key]) {
      e.preventDefault();
      scene?.rotate(...offsets[e.key]);
    }
  });
  display();
  async function start() {
    if (loading || scene || mode === "lite" || disposed) return;
    loading = true;
    try {
      const { createScene } = await import("./archive-scene");
      if (disposed || root.dataset.mode !== "3d") return;
      scene = createScene(holder, reduced, unavailable);
      scene.update(index, drawn, true);
      get('[data-op="viewer"]').hidden = false;
      let bootSeen = false;
      try {
        bootSeen = sessionStorage.getItem("gdx-terminal-booted") === "1";
        sessionStorage.setItem("gdx-terminal-booted", "1");
      } catch {}
      if (!reduced.matches && !drawn && !bootSeen) {
        const reel = get(".gdx-reel i");
        for (let step = -3; step <= 0; step++) {
          const item = document.createElement("b");
          item.textContent = String(
            wrap(index + step, entries.length) + 1,
          ).padStart(2, "0");
          reel.append(item);
        }
        boot.hidden = false;
        root.classList.add("gdx-booting");
        scene.intro(true);
        bootTimer = window.setTimeout(endBoot, 1420);
      }
    } catch {
      if (!disposed) unavailable();
    } finally {
      loading = false;
    }
  }
  setMode(mode, false);
  const io = new IntersectionObserver(
    (items) => {
      if (items.some((item) => item.isIntersecting)) {
        visible = true;
        io.disconnect();
        void start();
      }
    },
    { rootMargin: "120px" },
  );
  io.observe(root);
  on(window, "pagehide", (event) => {
    if ((event as PageTransitionEvent).persisted) return;
    disposed = true;
    endBoot();
    io.disconnect();
    controller.abort();
    excerptRequest?.abort();
    scene?.dispose();
  });
}
