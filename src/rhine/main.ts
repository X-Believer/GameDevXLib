import { editionPath } from "./cassette-editions";
import { createRollingClock } from "./rolling-clock";
import { InspectionOverlay } from "./inspection-overlay";
import { DocumentDecryption } from "./document-decryption";
import "./document-decryption.css";
import "./decryption.css";
import { escapeHtml } from "./html";
import {
  normalizeQuality,
  qualityPresets,
  type QualityPreset,
  type RenderQuality,
} from "./render-quality";
import { qualityMarkup, syncQualityUI } from "./quality-settings";
import { superPerformanceQuality, wallpaperQuality } from "./wallpaper-quality";
import "@kitlangton/rolling-number/styles.css";
import "./style.css";
import "./quality-settings.css";
import "./responsive.css";
import "./library-links.css";
import { viewportLayout, openingLayout } from "./viewport-layout";
import { assetUrl, sitePath } from "./asset-url";
import { savedEntries, toggleSaved as toggleReadingList, watchList } from "../lib/reading-list.js";
import { matchesRhineQuery } from "../lib/rhine-search.js";
import {
  createRollingNumber,
  createRollingText,
} from "@kitlangton/rolling-number";
import { ArchiveScene } from "./scene";
import { ModelViewer } from "./model-viewer";
import { ContentTransition, SurfaceTransition } from "./ui-transitions";
import { BootSequence } from "./boot";
import { archiveLogo } from "./archive-logo";
import { openingSourceTime } from "./boot-edit";
import "./logo-replay";
import "./logo-replay.css";
import { loadBootWebfonts } from "./boot-lettering";
import { wrap, type ArchiveNavigation } from "./archive-loop";
import { mountCategoryCarousel } from "./category-carousel";
import {
  records,
  categories,
  archiveColumns,
  archiveColumnIds,
  type ArchiveRecord,
  columnFiles,
  fileLocation,
} from "./data";
import { audio, entryAudioPreferences } from "./entry-audio";
import { audioSettingsMarkup } from "./audio-settings";
import {
  fullMotion,
  motionEnabled,
  motionPresetFor,
  motionSettingsMarkup,
  motionSummary,
  reducedMotion,
  type MotionKey,
} from "./motion-preferences";
import {
  isWallpaper,
  wallpaperHost,
  wallpaperFrame,
  type WallpaperProperties,
} from "./wallpaper";
import "./article-preview.css";
import "./column-spines.css";
import "./wallpaper.css";
import { Workbench } from "./workbench";
let workbench: Workbench | undefined;
import { ArchivePlayground } from "./archive-playground";
import { ARRAY_OPENING_END, openingShowsDetail } from "./wallpaper-opening";
import { paintTheme, themeSettingsMarkup } from "./theme-ui";
import { readSiteSettings, terminalSettingsKey, watchSiteSettings, writeSiteSettings, type SiteSettings } from "../lib/site-settings";
let playground: ArchivePlayground | undefined;
import { WallpaperEffects } from "./wallpaper-effects";
import { WallpaperBackground } from "./wallpaper-background";
import { enableGamepad, isGamepadEvent, onInputDevice } from "./gamepad";
let wallpaperEffects: WallpaperEffects | undefined;

const $ = <T extends HTMLElement = HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!;
import { brandHeading } from "./brand";
import { alternateLocale, isEnglish } from "../lib/paths.js";
import { settingsIcon } from "../lib/settings-icon.js";
import { fullscreenLabel, pageIsFullscreen } from "../lib/fullscreen.js";

const homeLabel = isEnglish ? "Return to start screen" : "返回初始页";
const settingsLabel = isEnglish ? "Settings" : "系统设置";
const homeLink = `<a class="archive-home" href="${sitePath("?mode=3d")}" aria-label="${homeLabel}" title="${homeLabel}">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <path d="m3 11 9-8 9 8M5.5 9v11.5h13V9M10 20.5v-6h4v6"/>
  </svg>
</a>`;

function routeLinks(compact = false) {
  const alternate = new URL(location.href);
  const english = isEnglish;
  alternate.pathname = english ? alternate.pathname.replace('/en/', '/') : alternate.pathname.replace(sitePath(''), sitePath('en/'));
  const music = sitePath("music/") + "?" + new URLSearchParams({read: location.pathname + location.search + location.hash});
  const yearbook = compact ? "GDC" : "GDC 年鉴";
  const saved = compact ? (english ? "Saved" : "清单") : "阅读清单";
  return `<a href="${sitePath("library/")}">资料库</a><a href="${sitePath("gdc/")}" aria-label="${english ? "GDC Yearbook" : "GDC 年鉴"}">${yearbook}</a><a href="${sitePath("saved/")}" aria-label="${english ? "Reading List" : "阅读清单"}">${saved}</a><a href="${music}" aria-label="阅读配乐">配乐</a><a data-language-switch href="${alternate.href}" hreflang="${alternateLocale.language}" lang="${alternateLocale.language}" aria-label="${alternateLocale.label}">${alternateLocale.code}</a>`;
}

$("#stage").innerHTML = `
  <div id="three-scene" class="three-scene"></div>
  <div class="scene-atmosphere archive-atmosphere"></div>
  <div id="boot-background" class="boot-background"><svg viewBox="0 0 1920 1080" preserveAspectRatio="none"><g fill="none" stroke="#fff" stroke-width="3"><path d="M-210 705C-45 705 182 704 247 567C337 377 99 306 4 435S27 680 169 631C309 584 227 314 279 111S568-113 568-113"/><path d="M1560-80C1374 114 1671 168 1601 323S1371 367 1431 480S1692 666 1559 787S1329 886 1498 1130"/><circle cx="1450" cy="648" r="346"/><circle cx="1450" cy="648" r="348"/></g></svg></div>
  <header class="brand">${brandHeading}</header>
  <nav class="system-nav" aria-label="系统导航">
    <button data-action="search"><span class="nav-glyph">⌕</span> ARCHIVE INDEX <span class="key">/</span></button>
    <button data-action="saved" aria-label="查看收藏档案" title="收藏档案">＋ SAVED <span id="saved-count">00</span></button>
    <button class="settings-button" type="button" data-action="settings" aria-label="${settingsLabel}" title="${settingsLabel}" aria-haspopup="dialog">${settingsIcon}</button>
    <div class="library-hud-links">${routeLinks()}</div>
  </nav>
  <button id="skip" class="skip" data-action="skip">ENTER SYSTEM <span>↗</span></button>
  <section id="boot" class="boot" aria-label="系统启动">
    <div class="access-text">ACCESS</div>
    <div class="boot-logo">${archiveLogo}</div>
    <div class="auth-status"><span>▪</span> <span id="auth-message"></span><i></i></div>
    <div class="scan"><svg viewBox="0 0 1920 1080" aria-hidden="true"><g fill="none" stroke="#080a08" stroke-width="2" stroke-linecap="round"><path/><path stroke="#fff"/><path/><path/><path/><path/><circle class="orbit-dot" r="8" fill="#ed821b" stroke="none"/><circle class="orbit-dot" r="8" fill="#ed821b" stroke="none"/><circle class="scan-core" cx="960" cy="540" r="5" fill="#080a08" stroke="none"/></g></svg><span>PERMISSION AUTHORIZED</span></div>
  </section>
  <svg id="inspection-marks" viewBox="0 0 1920 1080" aria-hidden="true"><path id="inspection-lines"/><g id="inspection-corners"></g><circle id="inspection-point" r="1.8"/></svg>
  <div id="inspection-text" aria-hidden="true">ARCHIVE ACCESS:<strong>PUBLIC ARCHIVE</strong></div>
  <div id="archive-logo-slot" hidden>
    <button class="logo-replay archive-shelf-logo" type="button" inert data-logo-replay aria-label="${isEnglish ? "Replay the GDX Archive logo" : "重播 GDX 档案馆标志动效"}">${archiveLogo}</button>
  </div>
  <section id="archive-ui" class="archive-ui" aria-label="档案选择">
    <div class="archive-callout">
      <div class="film-file-caption"><div class="eyebrow">INTERNAL DATABASE <span>／</span> <span id="archive-category">机构档案</span></div><button class="file-title" data-action="open">FILE NUMBER: <span id="selected-id">X-<span id="selected-code">001</span></span><span class="file-open">↗</span></button><div class="callout-rule"><i></i></div><div class="file-summary"><span id="selected-title">GameDevXLib</span><span id="selected-clearance">STUDY NOTES</span></div></div>
      <article class="selected-record" aria-labelledby="record-heading">
        <div class="record-index"><span id="record-category"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path id="record-kind-seal"/></svg><span id="record-kind"></span></span><span id="record-accession"></span></div>
        <h2 id="record-heading"></h2>
        <p class="record-credit"><span>来源</span><a id="record-source"></a></p>
        <div class="record-actions"><button class="read-file" data-action="open">档案速览 <span aria-hidden="true">→</span></button><a id="record-full" referrerpolicy="same-origin">阅读全文 <span aria-hidden="true">↗</span></a></div>
      </article>
      <nav class="column-navigation spine-index" aria-label="${isEnglish ? "Archive categories" : "档案栏目"}">
        <button type="button" class="spine-step" data-spine-step="-1" aria-label="${isEnglish ? "Scroll categories left" : "向左滚动栏目"}">‹</button>
        <div class="spine-pages"></div>
        <button type="button" class="spine-step" data-spine-step="1" aria-label="${isEnglish ? "Scroll categories right" : "向右滚动栏目"}">›</button>
      </nav>
    </div>
    <div id="hover-label" class="hover-label" hidden></div>
    <div class="archive-counter"><span class="tiny-label">ARCHIVE / SELECT</span><div><span id="selected-number">01</span><i>/</i><span class="count-total">12</span></div></div>
    <div class="archive-navigation"><button data-action="prev" aria-label="上一个档案">↑</button><div id="file-ticks" class="file-ticks"></div><button data-action="next" aria-label="下一个档案">↓</button></div>
    <div class="archive-hint"><kbd>←</kbd> <kbd>→</kbd> 切换列 <span>／</span> <kbd>↑</kbd> <kbd>↓</kbd> 前后档案 <span>／</span> <kbd>ENTER</kbd> 读取</div>
  </section>
  <section id="detail-ui" class="detail-ui" aria-label="档案内容" hidden>
    <button class="back-button" data-action="back">← <span>ARCHIVE OVERVIEW</span><small>ESC</small></button>
    <div class="object-caption"><span id="object-id">NO.001</span><div>INTERNAL DATABASE</div><small>DRAG TO INSPECT <span>↔</span></small><button class="viewer-open" data-action="model-viewer">360° 查看文档模型 <span>↗</span></button></div>
    <article id="detail-content" class="detail-content"></article>
  </section>
  <div class="powered">POWERED BY <b>GAMEDEVXLIB</b><i></i></div>
  <footer class="system-footer"><span><i class="status-light"></i> SESSION AUTHORIZED${isWallpaper ? '<button type="button" class="three-toggle" data-action="toggle-three" aria-pressed="true" title="卸载三维模型，保留 2D 界面">3D 开启</button>' : ""}</span><span><a class="profile-link" href="https://github.com/X-Believer/" target="_blank" rel="noopener noreferrer">SHUYANG XING</a> <i>／</i> <span id="clock">00:00:00</span></span><nav class="mobile-library-links" aria-label="资料导航">${routeLinks(true)}</nav><div class="system-footer-actions"><button data-action="replay" title="重播启动流程" aria-label="重播启动流程"><span class="wide-replay-label">REINITIALIZE ↗</span><span class="compact-replay-label">${isEnglish ? "Replay" : "重播"} ↗</span></button>${isWallpaper ? "" : homeLink}</div></footer>
  <div id="modal-root"></div><div id="toast" class="toast" role="status"></div>
`;

$("#boot-background").insertAdjacentHTML(
  "beforeend",
  '<div class="boot-white"></div>',
);
const bootSequence = new BootSequence($("#stage"));
$("#viewport").insertAdjacentHTML(
  "beforeend",
  '<button class="mobile-entry" data-action="skip">进入档案 <span>→</span></button>',
);

type Mode = "boot" | "archive" | "detail";
let mode: Mode = "boot",
  selected = 0,
  bootStart = 0,
  lastStep = "",
  ready = false;
let modal: "search" | "saved" | "settings" | null = null,
  searchQuery = "",
  filter = "全部档案";
let activeTab = "overview";
const reviewParams = new URLSearchParams(location.search);
const interactiveLocation = !isWallpaper && !reviewParams.has("time") &&
  !reviewParams.has("freeze") && reviewParams.get("review") !== "1" &&
  [null, "archive", "detail"].includes(reviewParams.get("scene"));
const pendingReloadKey = "gdx-archive-pending-reload";
function initialRecord() {
  if (!interactiveLocation) return null;
  try {
    const pending = JSON.parse(sessionStorage.getItem(pendingReloadKey) ?? "null");
    sessionStorage.removeItem(pendingReloadKey);
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (navigation?.type === "reload" && pending?.url === location.href && typeof pending.id === "string")
      return pending.id;
  } catch { /* The address alone restores a settled selection. */ }
  return reviewParams.get("record");
}
const requestedRecord = initialRecord();
let locationTimer: ReturnType<typeof setTimeout> | undefined;

function writeArchiveLocation() {
  if (!interactiveLocation || mode === "boot" || document.documentElement.hasAttribute("data-music-reading")) return;
  const url = new URL(location.href);
  const id = records[selected].id;
  if (url.searchParams.get("scene") === "archive" && url.searchParams.get("record") === id) return;
  url.searchParams.set("scene", "archive");
  url.searchParams.set("record", id);
  history.replaceState(history.state, "", url);
  window.dispatchEvent(new Event("gdx:reader-location"));
}

function rememberSelection() {
  if (!interactiveLocation || mode === "boot") return;
  // Store a discrete selection immediately; a held arrow or wheel burst only
  // needs the first and the final record in this history entry.
  if (locationTimer === undefined) writeArchiveLocation();
  else clearTimeout(locationTimer);
  locationTimer = setTimeout(() => {
    locationTimer = undefined;
    writeArchiveLocation();
  }, 180);
}

if (interactiveLocation) {
  const beforeReading = (event: Event) => {
    if ((event.target as Element).closest?.('a[referrerpolicy="same-origin"]')) writeArchiveLocation();
  };
  for (const event of ["click", "auxclick", "contextmenu"]) {
    document.addEventListener(event, beforeReading, true);
  }
  window.addEventListener("pagehide", () => {
    if (locationTimer === undefined || mode === "boot") return;
    const id = records[selected].id;
    if (new URL(location.href).searchParams.get("record") === id) return;
    // Reload can commit its destination before pagehide. Only that exact,
    // immediately reloaded entry may consume this tab-local pending selection.
    try { sessionStorage.setItem(pendingReloadKey, JSON.stringify({url: location.href, id})); } catch {}
    writeArchiveLocation();
  });
}
let frozenTime =
  reviewParams.get("freeze") === "1"
    ? Number(reviewParams.get("time") ?? 0)
    : null;
if (reviewParams.get("review") === "1") {
  $("#stage").dataset.review = "true";
  window.addEventListener("message", (event) => {
    if (
      event.origin !== location.origin ||
      event.source !== window.parent ||
      event.data?.type !== "rhine-review-frame"
    )
      return;
    const t = Number(event.data.time);
    if (!Number.isFinite(t) || t < 0 || t >= 35) return;
    frozenTime = t;
    if (ready && mode !== "boot") setMode("boot");
  });
}
let toastTimer: ReturnType<typeof setTimeout>;
let previousFocus: HTMLElement | null = null;
const quickViewFade = 160;
const shelfLogo = $(".archive-shelf-logo");
const shelfLogoTransition = new SurfaceTransition(
  $("#archive-logo-slot"),
  undefined,
  quickViewFade,
  quickViewFade,
);
const detailTransition = new SurfaceTransition(
  $("#detail-ui"),
  undefined,
  quickViewFade,
  quickViewFade,
);
const tabTransition = new ContentTransition();
let modalTransition: SurfaceTransition | undefined;
let modalClosing = false;
let modalSiblings: { node: HTMLElement; inert: boolean }[] = [];
let pendingDetailFocus = false;
let bookmarkFeedback: Animation | undefined;
function readLocal<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null") ?? fallback;
  } catch {
    return fallback;
  }
}
const saved = new Set<string>(savedEntries());
const storedPrefs = readLocal<
  Partial<{
    quality: boolean;
    rendering: RenderQuality;
    superPerformance: boolean;
  }>
>(terminalSettingsKey, {});
const siteSettings = readSiteSettings();
const initialMotion = siteSettings.motion;
const initialMotionPreset = motionPresetFor(initialMotion);
const prefs = {
  ...entryAudioPreferences,
  motion: initialMotion,
  motionPreset: initialMotionPreset,
  quality: storedPrefs.quality ?? true,
  superPerformance: storedPrefs.superPerformance ?? false,
  rendering: normalizeQuality(
    storedPrefs.rendering,
    storedPrefs.quality !== false,
  ),
  colorTheme: siteSettings.colorTheme,
};
const motionActive = (key: MotionKey) => motionEnabled(prefs.motion, key);
const motionIsReduced = () =>
  Object.values(prefs.motion).every((value) => !value);
paintTheme(prefs.colorTheme === "dark" ? 1 : 0);
const rollingMotion = {
  duration: 460,
  motionBlur: true,
  animated: motionActive("rollingNumbers"),
};
const updateFooterClock = createRollingClock($("#clock"));
const numberOptions = {
  ...rollingMotion,
  locales: "en-US",
  format: { minimumIntegerDigits: 2, useGrouping: false },
};
const fileCounter = createRollingNumber($("#selected-number"), {
  ...numberOptions,
  value: 1,
});
const spineIndex = $(".spine-index");
const categoryItems = archiveColumns.map((name, lane) => {
  const button = document.createElement("button");
  const title = document.createElement("span");
  const quantity = document.createElement("small");
  const files = columnFiles(lane);
  const shelf = archiveColumnIds[lane];
  const count = records[files[0]].directory ? 0 : files.length;
  const unit = shelf === "arcade" ? (isEnglish ? "games" : "款") :
    shelf === "portfolio" ? (isEnglish ? (count === 1 ? "project" : "projects") : "件作品") :
    isEnglish ? "studies" : "篇";
  const quantityText = count + " " + unit;
  button.type = "button";
  button.className = "spine-tab";
  button.dataset.lane = String(lane);
  if (["game-appreciation", "portfolio", "arcade", "algorithms"].includes(shelf)) button.dataset.shelf = shelf;
  if (shelf === "arcade") button.dataset.arcadeShelf = "";
  button.setAttribute("aria-label", isEnglish ? name + ", " + quantityText : name + "，" + count + unit);
  // Keep the two parts of the category readable even on a 320px screen.
  const split = name.match(/^(.*?)(教程|面试|精读|年鉴|路线)$/);
  if (split?.[1]) {
    const suffix = document.createElement("span");
    suffix.textContent = split[2];
    title.append(split[1], document.createElement("wbr"), suffix);
  } else title.textContent = name;
  quantity.textContent = quantityText;
  button.append(title, quantity);
  return button;
});
const categoryCarousel = mountCategoryCarousel(spineIndex, categoryItems,
  () => motionActive("surfaceTransitions"));
let arcadeSession: ReturnType<typeof import("./arcade.js").mountArcade> | undefined;
const codeOptions = {
  ...numberOptions,
  format: { minimumIntegerDigits: 3, useGrouping: false },
  value: 1,
};
const textOptions = {
  ...rollingMotion,
  animated: motionActive("rollingText"),
  transition: "direct" as const,
  stagger: "none" as const,
};
const selectionTitle = createRollingText($("#selected-title"), {
  ...textOptions,
  text: $("#selected-title").textContent ?? "",
});
const categoryTitle = createRollingText($("#archive-category"), {
  ...textOptions,
  text: $("#archive-category").textContent ?? "",
});
const clearanceTitle = createRollingText($("#selected-clearance"), {
  ...textOptions,
  text: $("#selected-clearance").textContent ?? "",
});
const rollingTitles = [
  selectionTitle,
  categoryTitle,
  clearanceTitle,
];
const selectedCode = createRollingNumber($("#selected-code"), codeOptions);
let musicSuppressed = false;
// The persistent Spotify toolbar owns background music inside its reading frame.
const inReadingPlayer = window.frameElement?.id === "reading";
function configureAudio() {
  audio.configure({ ...prefs, music: prefs.music && !musicSuppressed && !inReadingPlayer });
}
configureAudio();
let started = false;
const loading = $("#loading");
// The entry screen uses the actual viewport, including portrait phones; the
// reference animation still uses its calibrated 1920 x 1080 stage.
$("#viewport").append(loading);
$("#stage").inert = true;
$(".mobile-entry").inert = true;
let audioPreview = false,
  audioPreviewRequest = 0;
let scene: ArchiveScene | undefined;
let threeState: "on" | "closing" | "off" | "loading" = "on";
let resumeCell: { lane: number; row: number } | undefined;
let resumeSelection = -1;
let viewer: ModelViewer | undefined;
const accessLog: { id: string; time: string }[] = [];
const columnMemory = archiveColumns.map((_, lane) => columnFiles(lane)[0]);
function recordAccess() {
  accessLog.unshift({
    id: records[selected].id,
    time: new Date().toLocaleTimeString("en-GB"),
  });
}
function saveAudioPrefs() {
  if (!isWallpaper) {
    const {sound, music, soundVolume, musicVolume} = prefs;
    writeSiteSettings({sound, music, soundVolume, musicVolume});
  }
  configureAudio();
}
function superPerformanceEnabled() {
  return isWallpaper
    ? wallpaperHost()?.properties.superperformance?.value === true
    : prefs.superPerformance;
}
function effectiveRenderQuality() {
  return superPerformanceEnabled() ? superPerformanceQuality : prefs.rendering;
}
function savePrefs() {
  if (!isWallpaper) {
    const {colorTheme, motion, quality, rendering, superPerformance} = prefs;
    writeSiteSettings({colorTheme, motion, quality, rendering, superPerformance});
  }
  configureAudio();
  applyTerminalPrefs();
}
function applyTerminalPrefs() {
  if (!motionActive("rollingText"))
    rollingTitles.forEach((title) => title.finish());
  if (!motionActive("rollingNumbers"))
    [fileCounter, selectedCode].forEach((counter) =>
      counter.finish(),
    );
  if (!motionActive("surfaceTransitions")) {
    shelfLogoTransition.finish();
    detailTransition.finish();
    modalTransition?.finish();
    tabTransition.finish();
    bookmarkFeedback?.cancel();
  }
  scene?.setMotion(prefs.motion);
  syncTheme();
  scene?.setSuperPerformance(superPerformanceEnabled());
  viewer?.setSuperPerformance(superPerformanceEnabled());
  scene?.setQuality(effectiveRenderQuality());
  viewer?.setQuality(effectiveRenderQuality());
  viewer?.setMotion(prefs.motion);
  syncQualityUI(prefs.rendering);
  updateQualitySummary();
  fileCounter.update({
    animated: motionActive("rollingNumbers") && mode === "archive",
  });
  rollingTitles.forEach((title) =>
    title.update({
      animated: motionActive("rollingText") && mode === "archive",
    }),
  );
  selectedCode.update({
    animated: motionActive("rollingNumbers") && mode === "archive",
  });
  $("#stage").classList.toggle("reduce-motion", motionIsReduced());
  $("#stage").classList.toggle(
    "reduce-surfaces",
    !motionActive("surfaceTransitions"),
  );
  workbench?.setMotion(prefs.motion);
  updateFooterClock(new Date(), motionActive("rollingNumbers"));
  syncWallpaperBackground();
}
let previousLayout = "";
function fit() {
  const stage = $("#stage");
  const viewport = $("#viewport");
  const coarse = matchMedia("(pointer: coarse)").matches;
  const reference =
    reviewParams.has("time") || reviewParams.get("review") === "1";
  const { width, height, scale, kind } =
    mode === "boot" && !reference
      ? openingLayout(viewport.clientWidth, viewport.clientHeight)
      : viewportLayout(
          viewport.clientWidth,
          viewport.clientHeight,
          coarse,
          mode === "boot",
        );
  stage.style.width = `${width}px`;
  stage.style.height = `${height}px`;
  stage.style.transform = `translate(-50%, -50%) scale(${scale})`;
  stage.dataset.layout = kind;
  stage.dataset.touch = String(coarse);
  viewport.dataset.mobileBoot = String(
    mode === "boot" && (coarse || viewport.clientWidth < 1100),
  );
  stage.style.setProperty("--stage-scale", String(scale));
  if (!isWallpaper && (kind === "desktop" || kind === "compact" || kind === "portrait")) {
    // Counteract the desktop stage transform for text users need to read.
    stage.style.setProperty("--terminal-min-text", String(11 / scale) + "px");
  } else stage.style.removeProperty("--terminal-min-text");
  stage.style.setProperty("--opening-width", `${width}px`);
  stage.style.setProperty("--opening-height", `${height}px`);
  stage.style.setProperty(
    "--opening-scan-scale",
    String(Math.min(1, width / 1920)),
  );
  stage.dataset.openingPortrait = String(width < height);
  // The software keyboard resizes dialogs without recomposing the 3D scene.
  const visible = window.visualViewport;
  const stageTop = (viewport.clientHeight - height * scale) / 2;
  stage.style.setProperty(
    "--modal-top",
    `${Math.max(0, (visible?.offsetTop ?? 0) - stageTop) / scale}px`,
  );
  stage.style.setProperty(
    "--modal-height",
    `${Math.min(height, (visible?.height ?? viewport.clientHeight) / scale)}px`,
  );
  $("#viewport").style.setProperty("--scale", String(scale));
  const marks = document.querySelector("#inspection-marks");
  marks?.setAttribute("viewBox", `0 0 ${width} ${height}`);
  const layoutKey = JSON.stringify([
    width,
    height,
    scale,
    kind,
    devicePixelRatio,
  ]);
  if (layoutKey !== previousLayout) {
    previousLayout = layoutKey;
    scene?.resize();
    viewer?.resize();
  }
  updateQualitySummary();
  // Re-measure line covers and tab underline after wrapping changes.
  requestAnimationFrame(() => {
    documentDecryption.refresh();
    const tab = document.querySelector<HTMLElement>(
      ".detail-tabs button.active",
    );
    const indicator = document.querySelector<HTMLElement>(".tab-indicator");
    if (tab && indicator)
      indicator.style.transform = `translateX(${tab.offsetLeft}px) scaleX(${tab.offsetWidth})`;
  });
}
window.addEventListener("resize", fit);
window.visualViewport?.addEventListener("resize", fit);
window.visualViewport?.addEventListener("scroll", fit);
matchMedia("(pointer: coarse)").addEventListener("change", fit);
fit();
// Eight ticks fit the native HUD at every viewport size. Slide this window
// along the logical lane; arrows and search can reach every article.
$("#file-ticks").innerHTML = '<button type="button" hidden></button>'.repeat(8);
const fileTicks = [
  ...$("#file-ticks").querySelectorAll<HTMLButtonElement>("button"),
];

const homeFullscreen = document.querySelector<HTMLElement>(".home-fullscreen");

function setArchiveAudioScene(scene: Mode) {
  audio.setScene(scene === "detail" && !isWallpaper ? "archive" : scene);
}

function setMode(next: Mode) {
  if (workbench?.enabled && next === "detail") next = "archive";
  const previousMode = mode;
  rollingTitles.forEach((title) =>
    title.update({
      animated: motionActive("rollingText") && next === "archive",
    }),
  );
  if (next !== "archive") {
    rollingTitles.forEach((title) => title.finish());
    $("#hover-label").hidden = true;
  }
  if (next === "detail" && mode !== "detail") recordAccess();
  mode = next;
  syncWallpaperBackground();
  setArchiveAudioScene(next);
  if (next !== "boot" && audioPreview) {
    audioPreview = false;
    audioPreviewRequest++;
    configureAudio();
  }
  $("#stage").dataset.mode = next;
  const fullscreenHost = next === "boot" ? document.body : $(".system-footer-actions");
  if (homeFullscreen && homeFullscreen.parentElement !== fullscreenHost)
    fullscreenHost.insertBefore(homeFullscreen, fullscreenHost.querySelector(":scope > .archive-home"));
  workbench?.syncVisibility();
  if (previousMode !== next) fit();
  $("#boot").inert = next !== "boot";
  $("#boot").setAttribute("aria-hidden", String(next !== "boot"));
  $("#archive-ui").inert =
    next !== "archive" || Boolean(modal) || Boolean(workbench?.enabled);
  $("#archive-ui").setAttribute(
    "aria-hidden",
    String(next !== "archive" || Boolean(workbench?.enabled)),
  );
  $(".system-nav").inert = next === "boot" || Boolean(modal);
  $(".system-footer").inert = next === "boot" || Boolean(modal);
  const reduced = !motionActive("surfaceTransitions");
  shelfLogo.inert = next !== "archive";
  if (previousMode !== next) {
    if (next === "archive") shelfLogoTransition.show(reduced || previousMode === "boot");
    else shelfLogoTransition.hide(reduced || next === "boot");
  }
  if (next === "detail") {
    if (previousMode !== "detail") detailTransition.show(reduced);
  } else if (
    previousMode === "detail" ||
    (next === "boot" && !$("#detail-ui").hidden)
  ) {
    pendingDetailFocus = false;
    arcadeSession?.dispose();
    arcadeSession = undefined;
    tabTransition.cancel();
    detailTransition.hide(reduced || next === "boot");
    if (!modal && next === "archive")
      $(".read-file").focus({ preventScroll: true });
  }
  $("#detail-ui").inert = next !== "detail" || Boolean(modal);
  scene?.setMode(next === "boot" ? "hidden" : next);
  if (next !== "boot") {
    bootSequence.reset();
    $(".file-title").firstChild!.textContent = "FILE NUMBER: ";
    $("#stage").dataset.boot = "done";
  }
  if (next === "detail" && previousMode !== "detail") {
    renderDetail();
    pendingDetailFocus = true;
    if (!scene) {
      $("#detail-content").style.opacity = "1";
      $("#detail-content").style.translate = "0 0";
      $("#detail-content").inert = false;
    }
  }
}
function select(index: number, navigation?: ArchiveNavigation) {
  selected = (index + records.length) % records.length;
  columnMemory[fileLocation(selected).lane] = selected;
  rememberSelection();
  if (mode === "detail") setMode("archive");
  activeTab = "overview";
  scene?.select(selected, navigation);
  updateSelection(navigation);
  const columnMove =
    navigation && "axis" in navigation && navigation.axis === "lane";
  audio.play(
    columnMove ? "column" : "tick",
    columnMove ? navigation.direction * 0.45 : 0,
  );
}
function stepFile(direction: number) {
  const files = columnFiles(fileLocation(selected).lane);
  if (files.length < 2) return;
  select(
    files[(files.indexOf(selected) + direction + files.length) % files.length],
    { axis: "row", direction },
  );
}
function stepColumn(direction: number) {
  const lane = fileLocation(selected).lane;
  const next = wrap(lane + direction, archiveColumns.length);
  select(columnMemory[next], { axis: "lane", direction });
}
function updateSelection(navigation?: ArchiveNavigation) {
  const r = records[selected];
  const { lane } = fileLocation(selected);
  const files = columnFiles(lane);
  $(".selected-record").dataset.lane = String(lane);
  $("#record-kind").textContent = r.kindLabel || r.kind;
  $("#record-kind-seal").setAttribute("d", editionPath(r.kind));
  $("#record-accession").textContent = "GDX / " + String(selected + 1).padStart(3, "0");
  $("#record-heading").textContent = r.title;
  const sourceLink = $<HTMLAnchorElement>("#record-source");
  sourceLink.href = r.source;
  const sourceHost = sourceLink.hostname.replace(/^www\./, "");
  sourceLink.textContent = !r.lead ? sourceHost : r.lead + " · " + sourceHost;
  const fullArticle = $<HTMLAnchorElement>("#record-full");
  fullArticle.hidden = !r.href;
  if (r.href) fullArticle.href = r.href;
  else fullArticle.removeAttribute("href");
  const action = r.directory ? (isEnglish ? "View portfolio" : "查看作品集") :
    isEnglish ? "Read full study" : "阅读全文";
  fullArticle.firstChild!.textContent = action + " ";
  fullArticle.setAttribute("aria-label", action + " · " + r.title);
  selectionTitle.update({
    text: r.title,
    animated: motionActive("rollingText") && mode === "archive",
  });
  clearanceTitle.update({
    text: r.clearance,
    animated: motionActive("rollingText") && mode === "archive",
  });
  categoryTitle.update({
    text: r.category,
    animated: motionActive("rollingText") && mode === "archive",
  });
  const direction =
    navigation && "axis" in navigation
      ? navigation.direction > 0
        ? "up"
        : "down"
      : "auto";
  selectedCode.update({
    value: selected + 1,
    animated: motionActive("rollingNumbers") && mode === "archive",
    direction,
  });
  fileCounter.update({
    value: files.indexOf(selected) + 1,
    animated: motionActive("rollingNumbers") && mode === "archive",
    direction:
      navigation && "axis" in navigation && navigation.axis === "row"
        ? direction
        : "auto",
  });
  $(".count-total").textContent = String(files.length).padStart(2, "0");
  categoryItems.forEach((button, index) => {
    button.setAttribute("aria-pressed", String(index === lane));
  });
  categoryCarousel.select(lane);
  const firstTick = Math.max(0, Math.min(files.indexOf(selected) - 3, files.length - fileTicks.length));
  fileTicks.forEach((button, slot) => {
    const index = files[firstTick + slot];
    button.hidden = index === undefined;
    if (button.hidden) return;
    const record = records[index];
    button.dataset.select = String(index);
    button.setAttribute("aria-label", `选择档案 ${record.id} ${record.title}`);
    button.title = `${record.id} · ${record.title}`;
    button.classList.toggle("selected", index === selected);
    button.setAttribute("aria-pressed", String(index === selected));
  });
  $("#saved-count").textContent = String(saved.size).padStart(2, "0");
}
function replayBoot(forcePreview = false) {
  if (!ready) return;
  closeModal(() => replayBootAfterModal(forcePreview));
}
function replayBootAfterModal(forcePreview: boolean) {
  if (interactiveLocation) {
    clearTimeout(locationTimer);
    locationTimer = undefined;
    const url = new URL(location.href);
    if (url.searchParams.has("record")) {
      url.searchParams.delete("record");
      url.searchParams.delete("scene");
      history.replaceState(history.state, "", url);
      window.dispatchEvent(new Event("gdx:reader-location"));
    }
  }
  bootStart = performance.now() / 1000 - 1.76;
  frozenTime = null;
  lastStep = "";
  setMode(!motionActive("boot") && !forcePreview ? "archive" : "boot");
  audio.restartBoot();
  scene?.select(0);
  selected = 0;
  updateSelection();
  if (!forcePreview) audio.play("ui-tick");
}
function openFile() {
  if (!ready) return;
  closeModal(() => {
    setMode("detail");
    audio.play("open");
  });
}
function syncReadingList() {
  saved.clear();
  for (const id of savedEntries()) saved.add(id);
  $("#saved-count").textContent = String(saved.size).padStart(2, "0");
  const button = $<HTMLButtonElement>('[data-action="bookmark"]');
  if (button) {
    const added = saved.has(records[selected].id);
    button.querySelector("[data-saved-icon]")!.textContent = added ? "✓" : "＋";
    button.querySelector("[data-saved-label]")!.textContent = added ? "已收藏" : "收藏";
    button.setAttribute("aria-pressed", String(added));
  }
  if (modal === "saved" || modal === "search") renderResults();
}

function toggleSaved() {
  const id = records[selected].id;
  try {
    toggleReadingList(id);
  } catch {
    notify("浏览器未能保存阅读清单。");
    return;
  }
  syncReadingList();
  const button = $<HTMLButtonElement>('[data-action="bookmark"]');
  bookmarkFeedback?.cancel();
  if (motionActive("surfaceTransitions"))
    bookmarkFeedback = button.animate(
      [{ color: "#fff2cf" }, { color: "inherit" }],
      { duration: 220, easing: "ease-out" },
    );
  audio.play("confirm");
  notify(saved.has(id) ? "档案已加入收藏" : "已取消收藏");
}
function renderSpecialDetail(panel: HTMLElement, record: ArchiveRecord) {
  const header = `
      <header class="preview-header">
        <div class="preview-section"><span>${escapeHtml(record.category)}</span><span>${escapeHtml(record.department)}</span></div>
        <h2 id="preview-title">${escapeHtml(record.title)}</h2>
      </header>`;
  panel.innerHTML = record.game
    ? `<div id="archive-arcade" aria-labelledby="preview-title">
        <div class="preview-scroll">
          ${header}
          <div class="arcade-placeholder">
            <p class="arcade-load-status" role="status">${isEnglish ? "Loading game…" : "正在载入小游戏…"}</p>
            <div class="arcade-load-actions">
              <button type="button" class="preview-save" data-action="back">${isEnglish ? "Back to tapes" : "返回磁带"}</button>
              <button type="button" class="preview-full" data-action="retry-game" hidden>${isEnglish ? "Retry" : "重试"}</button>
            </div>
          </div>
        </div>
      </div>`
    : `<div class="preview-scroll">
        ${header}
        <p class="preview-abstract">${escapeHtml(record.abstract)}</p>
      </div>
      ${record.directory && record.href
        ? `<div class="preview-actions"><a class="preview-full" href="${escapeHtml(record.href)}">${isEnglish ? "View portfolio" : "查看作品集"} <span aria-hidden="true">↗</span></a></div>`
        : ""}`;
  documentDecryption.reset(panel, true);
  if (record.game) void loadGame($("#archive-arcade"), record.game);
}
async function loadGame(host: HTMLElement, game: string) {
  const status = host.querySelector<HTMLElement>(".arcade-load-status")!;
  const retry = host.querySelector<HTMLButtonElement>('[data-action="retry-game"]')!;
  retry.hidden = true;
  status.textContent = isEnglish ? "Loading game…" : "正在载入小游戏…";
  try {
    const { mountArcade } = await import("./arcade.js");
    if (mode !== "detail" || !host.isConnected) return;
    arcadeSession = mountArcade(host, game);
    if (document.activeElement === $("#detail-content") && !modal) arcadeSession.focus();
  } catch (cause) {
    if (mode !== "detail" || !host.isConnected) return;
    console.error(cause);
    status.textContent = isEnglish ? "The game could not load." : "小游戏未能载入。";
    retry.hidden = false;
  }
}
function renderDetail() {
  tabTransition.cancel();
  const r = records[selected];
  $("#object-id").textContent = "NO." + String(selected + 1).padStart(3, "0");
  const panel = $("#detail-content");
  panel.dataset.lane = String(fileLocation(selected).lane);
  panel.toggleAttribute("data-game-preview", Boolean(r.game));
  panel.setAttribute("aria-labelledby", "preview-title");
  panel.tabIndex = -1;
  if (r.game || r.directory) {
    renderSpecialDetail(panel, r);
    return;
  }
  const source = new URL(r.source).hostname.replace(/^www\./, "");
  const year = /^\d{4}$/.test(r.date) && !r.department.includes(r.date) ? " · " + r.date : "";
  panel.innerHTML = `
  <div class="preview-scroll">
    <header class="preview-header">
      <div class="preview-section"><span>${escapeHtml(r.category)}</span><span>${escapeHtml(r.department + year)}</span></div>
      <h2 id="preview-title">${escapeHtml(r.title)}</h2>
      <dl class="preview-byline">
        ${!r.lead ? "" : `<div><dt>相关人物</dt><dd>${escapeHtml(r.lead)}</dd></div>`}
        <div><dt>资料来源</dt><dd><a class="preview-primary-source" href="${escapeHtml(r.source)}" target="_blank" rel="noopener">${escapeHtml(r.sourceLabel || source)} <span aria-hidden="true">↗</span></a></dd></div>
      </dl>
    </header>
    <div class="detail-tabs" role="tablist" aria-label="档案内容"><button id="tab-overview" class="active" role="tab" aria-controls="tab-panel" aria-selected="true" data-tab="overview">选读</button><button id="tab-notes" role="tab" aria-controls="tab-panel" aria-selected="false" data-tab="notes">研读摘记</button><button id="tab-history" role="tab" aria-controls="tab-panel" aria-selected="false" data-tab="history">访问记录</button><i class="tab-indicator" aria-hidden="true"></i></div>
    <div id="tab-panel" class="tab-panel" role="tabpanel">${overview()}</div>
  </div>
  <div class="preview-actions">
    <a class="preview-full" referrerpolicy="same-origin" href="${escapeHtml(r.href ?? "")}" aria-label="阅读全文 ${escapeHtml(r.title)}">阅读全文 <span aria-hidden="true">↗</span></a>
    <button class="preview-save" data-action="bookmark"><span data-saved-icon aria-hidden="true">${saved.has(r.id) ? "✓" : "＋"}</span><span data-saved-label>${saved.has(r.id) ? "已收藏" : "收藏"}</span></button>
    <span class="preview-status">${escapeHtml(r.clearance)}</span>
  </div>`;
  $('[data-action="bookmark"]').setAttribute(
    "aria-pressed",
    String(saved.has(r.id)),
  );
  documentDecryption.reset(
    $("#detail-content"),
    !motionActive("documentReveal") ||
      !scene ||
      scene.decryptionFrame.phase === "clear",
  );
  setTab(activeTab, false);
}
function overview() {
  const r = records[selected];
  const passage = r.passages[0];
  const links = r.headings.slice(0, 2).map(heading =>
    `<li><a referrerpolicy="same-origin" href="${escapeHtml(heading.href)}">${escapeHtml(heading.text)} <span aria-hidden="true">↗</span></a></li>`,
  );
  const outline = `<p class="preview-abstract">${escapeHtml(r.abstract)}</p>${links.length
    ? `<nav class="preview-chapters" aria-label="跳至正文章节"><strong>跳至章节</strong><ul>${links.join("")}</ul></nav>`
    : ""}`;
  if (!passage) return outline;
  const short = passage.text.length <= 96 ? passage.text :
    passage.text.slice(0, 96).match(/^.*[。！？](?:[”」])?/u)?.[0] || passage.text.slice(0, 95) + "…";
  const citation = passage.citation;
  return `<div class="preview-extract">
    ${citation ? `<div class="preview-reference"><span>本段出处</span><a href="${escapeHtml(citation.href)}" target="_blank" rel="noopener">${escapeHtml(citation.label)} <span aria-hidden="true">↗</span></a></div>` : ""}
    <p>${escapeHtml(short)}</p>
    <a class="preview-passage" referrerpolicy="same-origin" href="${escapeHtml(passage.href)}" aria-label="在正文中读这一段，${escapeHtml(passage.heading || r.title)}">
      <strong>${escapeHtml(passage.heading || "从首段读起")}</strong><span aria-hidden="true">↗</span>
    </a>
  </div><details class="preview-outline"><summary>文章摘要与章节</summary>${outline}</details>`;
}
function setTab(tab: string, sound = true) {
  if (sound && tab === activeTab) return;
  activeTab = tab;
  document.querySelectorAll("[data-tab]").forEach((b) => {
    const active = (b as HTMLElement).dataset.tab === tab;
    b.classList.toggle("active", active);
    b.setAttribute("aria-selected", String(active));
    b.setAttribute("tabindex", active ? "0" : "-1");
  });
  const r = records[selected];
  const tabButton = $<HTMLButtonElement>(`[data-tab="${tab}"]`);
  const indicator = $(".tab-indicator");
  indicator.style.transition =
    sound && motionActive("surfaceTransitions") ? "" : "none";
  indicator.style.transform = `translateX(${tabButton.offsetLeft}px) scaleX(${tabButton.offsetWidth})`;
  $("#tab-panel").setAttribute("aria-labelledby", tabButton.id);
  $("#tab-panel").innerHTML =
    tab === "overview"
      ? overview()
      : tab === "notes"
        ? `<ol class="research-notes">${r.passages.map((p, i) => `<li><span>${String(i + 1).padStart(2, "0")}</span><div><a referrerpolicy="same-origin" href="${escapeHtml(p.href)}">${escapeHtml(p.heading || r.title)} ↗</a><p>${escapeHtml(p.text)}</p></div></li>`).join("")}</ol>`
        : `${accessLog
            .filter((entry) => entry.id === r.id)
            .slice(0, 4)
            .map(
              (entry) =>
                `<div class="log-row"><time>${entry.time}</time><span>打开档案</span></div>`,
            )
            .join(
              "",
            )}`;
  $("#tab-panel").scrollTop = 0;
  documentDecryption.refresh();
  if (sound) {
    tabTransition.reveal($("#tab-panel"), !motionActive("surfaceTransitions"));
    audio.play("ui-tick");
  }
}
function notify(message: string) {
  clearTimeout(toastTimer);
  $("#toast").textContent = message;
  $("#toast").classList.add("visible");
  toastTimer = setTimeout(() => $("#toast").classList.remove("visible"), 2600);
}

function openModal(kind: NonNullable<typeof modal>) {
  if (!ready) return;
  if (!modal) {
    arcadeSession?.pause();
    previousFocus = document.activeElement as HTMLElement;
    modalSiblings = [...$("#stage").children]
      .filter(
        (node): node is HTMLElement =>
          node instanceof HTMLElement && node.id !== "modal-root",
      )
      .map((node) => ({ node, inert: node.inert }));
    modalSiblings.forEach(({ node }) => (node.inert = true));
  }
  modalClosing = false;
  modal = kind;
  searchQuery = "";
  filter = "全部档案";
  audio.play("page-open");
  renderModal();
}
function closeModal(afterClose?: () => void) {
  if (!modal) {
    afterClose?.();
    return;
  }
  if (modalClosing) return;
  modalClosing = true;
  audio.play("page-close");
  modalTransition!.hide(!motionActive("surfaceTransitions"), () => {
    modal = null;
    modalClosing = false;
    $("#modal-root").replaceChildren();
    modalTransition = undefined;
    modalSiblings.forEach(({ node, inert }) => (node.inert = inert));
    modalSiblings = [];
    $("#archive-ui").inert = mode !== "archive" || Boolean(workbench?.enabled);
    $("#detail-ui").inert = mode !== "detail";
    previousFocus?.focus({ preventScroll: true });
    afterClose?.();
  });
}
function renderModal() {
  if (!modal) return;
  modalTransition?.dispose();
  $("#modal-root").innerHTML =
    `<div class="modal-backdrop"><section class="terminal-modal ${modal === "settings" ? "settings-modal" : ""}" role="dialog" aria-modal="true" aria-label="${modal === "settings" ? "系统设置" : modal === "saved" ? "收藏档案" : "档案检索"}"><div class="modal-top"><span>GAMEDEVXLIB / ${modal === "settings" ? "SYSTEM PREFERENCES" : "ARCHIVE DIRECTORY"}</span><button data-action="close-modal" aria-label="关闭窗口">CLOSE <span>×</span></button></div>${modal === "settings" ? settingsMarkup() : `<h2>${modal === "saved" ? "SAVED ARCHIVES" : "ARCHIVE INDEX"}<small>${modal === "saved" ? "收藏档案" : "内部档案检索"}</small></h2><div class="search-field"><span>⌕</span><input id="archive-search" type="search" autocomplete="off" placeholder="检索标题、人物、术语或档案编号" aria-label="检索档案"/><span class="key">ESC</span></div><div class="category-filters">${categories.map((c, i) => `<button data-filter="${escapeHtml(c)}" class="${i === 0 ? "active" : ""}">${escapeHtml(c)}</button>`).join("")}</div><div class="result-header"><span>FILE / 档案</span><span>SUBJECT / 学科</span><span>ACCESS</span></div><div id="search-results" class="search-results"></div><div class="modal-bottom"><span id="result-count"></span><span class="modal-route-links"><a id="full-search" href="${sitePath("library/")}">全文检索 ↗</a><a href="${sitePath("?mode=lite")}">轻量目录 ↗</a></span></div>`}</section></div>`;
  const backdrop = $(".modal-backdrop");
  backdrop.hidden = true;
  modalTransition = new SurfaceTransition(backdrop, $(".terminal-modal"));
  modalTransition.show(!motionActive("surfaceTransitions"));
  if (modal === "settings") updateQualitySummary();
  if (modal !== "settings") {
    renderResults();
    requestAnimationFrame(() => {
      if (backdrop.isConnected && !modalClosing) $("#archive-search").focus();
    });
  } else
    requestAnimationFrame(() => {
      if (backdrop.isConnected && !modalClosing)
        $('[data-action="close-modal"]').focus();
    });
  $("#modal-root")
    .querySelector(".modal-backdrop")
    ?.addEventListener("click", (e) => {
      if (e.target === e.currentTarget) closeModal();
    });
}
function displayCode(index: number) {
  return "X-" + String(index + 1).padStart(3, "0");
}
function renderResults() {
  const fullSearch = $<HTMLAnchorElement>("#full-search");
  if (fullSearch) fullSearch.href = sitePath("library/") + (searchQuery ? "?q=" + encodeURIComponent(searchQuery) : "");
  const results = records
    .map((r, i) => ({ r, i }))
    .filter(
      ({ r, i }) =>
        (modal !== "saved" || saved.has(r.id)) &&
        (filter === "全部档案" || r.category === filter) &&
        (matchesRhineQuery(r, searchQuery) || (searchQuery.trim().length > 0 && displayCode(i) === searchQuery.trim().toUpperCase())),
    );
  $("#search-results").innerHTML = results.length
    ? results
        .map(
          ({ r, i }) =>
            `<button class="result-row" data-result="${i}"><span class="result-name"><b>${displayCode(i)}</b><span>${escapeHtml(r.title)}<small>${escapeHtml(r.en)}</small></span>${saved.has(r.id) ? "<i>＋</i>" : ""}</span><span>${escapeHtml(r.department)}</span><span>READ <i>↗</i></span></button>`,
        )
        .join("")
    : `<div class="empty-results"><span>∅</span><strong>${modal === "saved" && !searchQuery ? "尚无收藏档案" : "没有匹配的档案"}</strong><p>${modal === "saved" && !searchQuery ? "打开档案后，点击「收藏」即可加入阅读清单。" : "尝试其他名称、档案编号，或切换资料分类。"}</p><button data-action="reset-search">${modal === "saved" ? "查看全部档案 →" : "重置检索 →"}</button></div>`;
  $("#result-count").textContent =
    `${String(results.length).padStart(2, "0")} RECORDS FOUND`;
}
function updateQualitySummary() {
  const summary = document.querySelector("#quality-summary");
  if (!summary) return;
  if (!scene) {
    summary.textContent = "3D 已关闭 · 三维模型与渲染资源已释放";
    return;
  }
  const canvas = scene.renderer.domElement;
  const metrics = JSON.parse(
    canvas.parentElement?.dataset.renderQuality ?? "{}",
  );
  summary.textContent = `${superPerformanceEnabled() ? "超级性能模式已启用 · 画质设置暂被覆盖，关闭后恢复 · " : ""}实际渲染 ${canvas.width} × ${canvas.height} · ${effectiveRenderQuality().antialias === "smaa" ? "SMAA" : "原始抗锯齿"} · 纹理 ${metrics.anisotropy ?? 1}×${metrics.limited ? " · 已达到缓冲上限" : ""}`;
}
function motionPreferenceNoteMarkup() {
  const preset = prefs.motionPreset;
  const allEnabled = Object.values(prefs.motion).every(Boolean);
  return `<div id="motion-preference-note" class="motion-preference-note"><p>${motionSummary(prefs.motion)}</p><span>预设：${preset === "full" ? "完整动画" : preset === "reduced" ? "减少动画" : "自定义"} · 选择会保存在本站</span>${allEnabled ? "" : '<button data-action="enable-motion">启用完整动画并重播 ↻</button>'}</div>`;
}
function settingsMarkup() {
  const backupLink = isWallpaper ? "" : `<a class="settings-sync-link" href="${sitePath("sync/")}">${isEnglish ? "Backup &amp; sync" : "备份与同步"} <span aria-hidden="true">↗</span></a>`;
  return `<h2>SYSTEM SETTINGS<small>终端偏好设置</small></h2><p class="settings-intro">SHUYANG XING <span>·</span> SESSION AUTHORIZED</p>${backupLink}${isWallpaper ? '<p class="wallpaper-settings-note">每次启动都会读取 Wallpaper Engine 中的设置。在此修改仅对当前运行生效，无法持久保存；如需保留，请在 Wallpaper Engine 的壁纸属性中调整。</p>' : ""}<div class="settings-list">${themeSettingsMarkup(prefs.colorTheme === "dark")}${!isWallpaper ? `<label><div><strong>SUPER PERFORMANCE</strong><span>降低三维画质和渲染分辨率，保留完整动效；关闭后恢复原画质</span></div><input type="checkbox" data-pref="superPerformance" ${prefs.superPerformance ? "checked" : ""}/><i class="toggle"></i></label>` : ""}${workbench?.settingsMarkup() ?? ""}${audioSettingsMarkup(prefs)}</div>${motionPreferenceNoteMarkup()}${motionSettingsMarkup(prefs.motion, prefs.motionPreset)}${qualityMarkup(prefs.rendering)}<div class="settings-shortcuts">${isWallpaper ? "<span>DESKTOP CONTROLS</span><p>拖动阵列或点击界面按钮浏览档案。桌面模式下，方向键与滚轮可能无法传入壁纸。</p>" : "<span>KEYBOARD CONTROLS</span><p><kbd>←</kbd><kbd>→</kbd> 切列 <kbd>↑</kbd><kbd>↓</kbd> 选档 <kbd>ENTER</kbd> 读取 <kbd>/</kbd> 检索 <kbd>ESC</kbd> 返回</p>"}</div><div class="settings-bottom">${!isWallpaper ? `<button type="button" data-fullscreen-toggle><span data-fullscreen-label>${fullscreenLabel(isEnglish, pageIsFullscreen())}</span></button>` : ""}<button data-action="restart">REINITIALIZE SYSTEM <span>↻</span></button></div><div class="modal-bottom"><span>ANALYSIS OS / 1.0 · 使用 MiSans 字体（小米） <a href="${assetUrl("fonts/MiSans-license.pdf")}" target="_blank" rel="noopener">字体许可</a></span><span>POWERED BY GAMEDEVXLIB</span></div>`;
}

document.addEventListener("input", (e) => {
  const slider = e.target as HTMLInputElement;
  if (slider.dataset.quality) {
    const output = document.querySelector<HTMLOutputElement>(
      `[data-quality-output="${slider.dataset.quality}"]`,
    );
    if (output) output.value = `${slider.value}%`;
  }
  const volume = e.target as HTMLInputElement;
  if (
    volume.closest(".settings-modal") &&
    (volume.dataset.volume === "musicVolume" || volume.dataset.volume === "soundVolume")
  ) {
    prefs[volume.dataset.volume] = Number(volume.value) / 100;
    volume
      .closest("label")
      ?.querySelector("output")
      ?.replaceChildren(`${volume.value}%`);
    saveAudioPrefs();
  }
  if ((e.target as HTMLElement).id === "archive-search") {
    searchQuery = (e.target as HTMLInputElement).value;
    renderResults();
  }
});
document.addEventListener("change", (e) => {
  const el = e.target as HTMLInputElement;
  if (el.id === "quality-preset" && Object.hasOwn(qualityPresets, el.value)) {
    prefs.rendering = { ...qualityPresets[el.value as QualityPreset] };
    savePrefs();
  } else if (el.dataset.quality) {
    const key = el.dataset.quality as keyof RenderQuality;
    prefs.rendering = normalizeQuality({
      ...prefs.rendering,
      [key]: key === "antialias" ? el.value : Number(el.value),
    });
    savePrefs();
  }
  if (el.dataset.pref && el.closest(".settings-modal")) {
    const key = el.dataset.pref;
    if (
      key === "sound" ||
      key === "music" ||
      key === "quality" ||
      key === "superPerformance"
    )
      prefs[key] = el.checked;
    if (key === "sound" || key === "music") saveAudioPrefs();
    else savePrefs();
    audio.play("confirm");
  }
  if (el.dataset.motion && el.closest(".settings-modal")) {
    const key = el.dataset.motion as MotionKey;
    prefs.motion[key] = el.checked;
    prefs.motionPreset = motionPresetFor(prefs.motion);
    savePrefs();
    const motionRoot = $("#motion-settings");
    const advancedOpen =
      motionRoot.querySelector<HTMLDetailsElement>(".motion-advanced")?.open ??
      false;
    const settingsPanel = motionRoot.closest<HTMLElement>(".settings-modal");
    const scrollTop = settingsPanel?.scrollTop ?? 0;
    motionRoot.outerHTML = motionSettingsMarkup(
      prefs.motion,
      prefs.motionPreset,
    );
    $("#motion-preference-note").outerHTML = motionPreferenceNoteMarkup();
    $("#motion-settings").querySelector<HTMLDetailsElement>(
      ".motion-advanced",
    )!.open = advancedOpen;
    requestAnimationFrame(() => {
      if (settingsPanel) settingsPanel.scrollTop = scrollTop;
      document
        .querySelector<HTMLInputElement>(`[data-motion="${key}"]`)
        ?.focus({ preventScroll: true });
    });
    notify(
      key === "boot"
        ? "开场设置将在下次重播时生效"
        : el.checked
          ? "已启用此动画"
          : "已关闭此动画",
    );
    audio.play("confirm");
  }
});
function syncTheme() {
  scene?.setTheme(prefs.colorTheme === "dark", !motionActive("surfaceTransitions") || !started);
  for (const button of document.querySelectorAll<HTMLElement>("[data-color-theme]")) {
    button.setAttribute("aria-pressed", String(button.dataset.colorTheme === prefs.colorTheme));
  }
}
watchSiteSettings((next: SiteSettings) => {
  if (isWallpaper) return;
  const motionChanged = (Object.keys(next.motion) as MotionKey[]).some(key => next.motion[key] !== prefs.motion[key]);
  const themeChanged = prefs.colorTheme !== next.colorTheme;
  const audioChanged = prefs.sound !== next.sound || prefs.music !== next.music ||
    prefs.soundVolume !== next.soundVolume || prefs.musicVolume !== next.musicVolume;
  if (!audioChanged && !themeChanged && !motionChanged) return;
  Object.assign(prefs,next,{motionPreset:motionPresetFor(next.motion)});
  if (audioChanged) configureAudio();
  if (motionChanged) applyTerminalPrefs();
  else if (themeChanged) syncTheme();
  const settings = document.querySelector(".settings-modal");
  if (!settings) return;
  for (const input of settings.querySelectorAll<HTMLInputElement>("input[data-volume],input[data-pref],input[data-motion]")) {
    const volume = input.dataset.volume as "soundVolume" | "musicVolume";
    const option = input.dataset.pref;
    if (volume) {
      input.value = String(Math.round(next[volume] * 100));
      input.closest("label")?.querySelector("output")?.replaceChildren(input.value + "%");
    } else if (option === "music" || option === "sound") input.checked = next[option];
    else if (input.dataset.motion) input.checked = next.motion[input.dataset.motion as MotionKey];
  }
  for (const preset of settings.querySelectorAll<HTMLElement>("[data-preset]"))
    preset.setAttribute("aria-pressed",String(preset.dataset.preset === prefs.motionPreset));
  if (motionChanged) settings.querySelector("#motion-preference-note")!.outerHTML = motionPreferenceNoteMarkup();
});
document.addEventListener("click", (e) => {
  const themeButton = (e.target as Element).closest<HTMLElement>(
    ".settings-modal [data-color-theme]",
  );
  if (themeButton) {
    prefs.colorTheme =
      themeButton.dataset.colorTheme === "dark" ? "dark" : "light";
    savePrefs();
    return;
  }
  if (!started) return;
  if (modalClosing) return;
  const el = (e.target as Element).closest<HTMLElement>("button");
  if (!el) return;
  if (el.dataset.action === "motion-preset" && el.closest(".settings-modal")) {
    const preset = el.dataset.preset;
    if (preset !== "full" && preset !== "reduced") return;
    prefs.motionPreset = preset;
    prefs.motion = preset === "full" ? fullMotion() : reducedMotion();
    savePrefs();
    renderModal();
    requestAnimationFrame(() =>
      document
        .querySelector<HTMLButtonElement>(
          `[data-action="motion-preset"][data-preset="${prefs.motionPreset}"]`,
        )
        ?.focus({ preventScroll: true }),
    );
    audio.play("confirm");
    return;
  }
  if (el.dataset.select) {
    select(Number(el.dataset.select));
    return;
  }
  if (el.dataset.result) {
    const index = Number(el.dataset.result);
    closeModal(() => {
      select(index);
      openFile();
    });
    return;
  }
  if (el.dataset.filter) {
    filter = el.dataset.filter;
    document
      .querySelectorAll("[data-filter]")
      .forEach((b) =>
        b.classList.toggle(
          "active",
          (b as HTMLElement).dataset.filter === filter,
        ),
      );
    renderResults();
    return;
  }
  if (el.dataset.tab) {
    setTab(el.dataset.tab);
    return;
  }
  const action = el.dataset.action;
  if (action === "toggle-three") {
    void toggleThree();
    return;
  }
  if (action === "sound-preview") audio.play("confirm");
  if (action === "retry-game" && mode === "detail" && records[selected].game)
    void loadGame($("#archive-arcade"), records[selected].game!);
  if (action === "skip") {
    setMode("archive");
    audio.play("confirm");
  }
  if (action === "prev") stepFile(-1);
  if (action === "next") stepFile(1);
  if (el.dataset.lane !== undefined) {
    const lane = Number(el.dataset.lane);
    const forward = wrap(lane - fileLocation(selected).lane, archiveColumns.length);
    if (forward) {
      const direction = forward > archiveColumns.length / 2 ? forward - archiveColumns.length : forward;
      select(columnMemory[lane], { axis: "lane", direction });
    }
  }
  if (action === "open") openFile();
  if (action === "model-viewer" && mode === "detail" && scene) {
    const activeScene = scene;
    const record = records[selected];
    arcadeSession?.pause();
    // Safari does not always focus a button when it is tapped. Capture the
    // actual opener so closing the modal reliably restores the right control.
    el.focus({ preventScroll: true });
    viewer ??= new ModelViewer(
      $("#stage"),
      () => {
        setArchiveAudioScene(mode);
        audio.play("page-close");
      },
      (sound) => audio.play(sound === "tick" ? "ui-tick" : sound),
    );
    audio.setScene("viewer");
    viewer.setSuperPerformance(superPerformanceEnabled());
    viewer.setQuality(effectiveRenderQuality());
    viewer.setMotion(prefs.motion);
    scene.finishDecryption();
    viewer.open(
      record.id,
      record.title,
      () => activeScene.createAssemblyModel(record.id),
      !motionActive("viewerNavigation"),
    );
    audio.play("page-open");
  }
  if (action === "back") {
    setMode("archive");
    audio.play("back");
  }
  if (action === "search" || action === "saved" || action === "settings") {
    el.focus({ preventScroll: true });
    openModal(action);
  }
  if (action === "close-modal") closeModal();
  if (action === "bookmark") toggleSaved();
  if (action === "reset-search") {
    modal = "search";
    searchQuery = "";
    filter = "全部档案";
    renderModal();
  }
  if (action === "replay" || action === "restart") {
    replayBoot();
  }
  if (action === "enable-motion") {
    prefs.motion = fullMotion();
    prefs.motionPreset = "full";
    savePrefs();
    replayBoot();
  }
});
document.addEventListener("keydown", (e) => {
  if (!started || (e.target as Element)?.closest?.(".music-dock")) return;
  if (viewer?.isOpen) return;
  if (playground?.active && !modal) {
    if (e.key === "Escape") {
      e.preventDefault();
      playground.stop();
    } else if (
      [
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "Enter",
        "/",
      ].includes(e.key) &&
      !(e.target instanceof HTMLButtonElement)
    )
      e.preventDefault();
    return;
  }
  if (modalClosing) {
    e.preventDefault();
    return;
  }
  const typing = e.target instanceof HTMLInputElement;
  if (e.key === "Escape") {
    if (modal) closeModal();
    else if (mode === "detail" || (mode === "boot" && ready)) {
      const sound = mode === "detail" ? "back" : "ui-tick";
      setMode("archive");
      audio.play(sound);
    }
    return;
  }
  if (modal && e.key === "Tab") {
    const focusables = [
      ...$("#modal-root").querySelectorAll<HTMLElement>(
        'a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),summary,[tabindex="0"]',
      ),
    ];
    const visible = focusables.filter(
      (el) =>
        el.tabIndex >= 0 &&
        !el.matches(":disabled") &&
        el.getClientRects().length > 0,
    );
    const first = visible[0],
      last = visible.at(-1);
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last?.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first?.focus();
    }
    return;
  }
  if (typing || modal || !ready) return;
  if (
    (e.target as HTMLElement).dataset.tab &&
    ["ArrowLeft", "ArrowRight"].includes(e.key)
  ) {
    e.preventDefault();
    const tabs = ["overview", "notes", "history"];
    setTab(
      tabs[(tabs.indexOf(activeTab) + (e.key === "ArrowRight" ? 1 : 2)) % 3],
    );
    $<HTMLButtonElement>(`[data-tab="${activeTab}"]`).focus();
    return;
  }
  if (e.key === "/") {
    e.preventDefault();
    if (mode === "boot") setMode("archive");
    openModal("search");
  }
  if (e.key === "Home" && isGamepadEvent(e) && mode === "archive" && !modal) {
    e.preventDefault();
    openModal("saved");
  }
  if (["ArrowLeft", "ArrowRight"].includes(e.key) && mode !== "boot") {
    e.preventDefault();
    stepColumn(e.key === "ArrowLeft" ? -1 : 1);
  }
  if (["ArrowUp", "ArrowDown"].includes(e.key) && mode !== "boot") {
    e.preventDefault();
    stepFile(e.key === "ArrowUp" ? -1 : 1);
  }
  if (
    e.key === "Enter" &&
    (document.activeElement === document.body ||
      document.activeElement?.id === "detail-content" ||
      ["prev", "next"].includes(
        (document.activeElement as HTMLElement)?.dataset.action ?? "",
      ) ||
      (document.activeElement as HTMLElement)?.dataset.select)
  ) {
    e.preventDefault();
    if (mode === "boot") setMode("archive");
    else if (mode === "archive") openFile();
  }
});

const ease = (t: number) => {
  t = Math.max(0, Math.min(1, t));
  return t * t * (3 - 2 * t);
};
function bootFrame(t: number) {
  if (isWallpaper && !scene && frozenTime === null && t >= 21.9) {
    setMode("archive");
    return undefined;
  }
  if (
    isWallpaper &&
    frozenTime === null &&
    t >= ARRAY_OPENING_END &&
    !openingShowsDetail(
      wallpaperHost()?.properties.openingdetail?.value,
      !!workbench?.enabled,
    )
  ) {
    setMode("archive");
    return undefined;
  }
  audio.updateBoot(t, frozenTime !== null);
  const motion = bootSequence.update(t);
  if (workbench?.enabled && frozenTime === null) {
    const end = openingShowsDetail(
      wallpaperHost()?.properties.openingdetail?.value,
      true,
    )
      ? 35
      : ARRAY_OPENING_END;
    if (t > end - 0.35)
      $(".powered").style.opacity = String(1 - ease((t - end + 0.35) / 0.35));
  }
  let step: string = motion.step;
  if (t >= 22) {
    step = "array";
  }
  if (t >= 25.68) {
    step = "select";
  }
  if (t >= 28.3) {
    step = "inspect";
  }
  if (step !== lastStep) {
    $("#stage").dataset.boot = step;
    lastStep = step;
  }
  $(".file-title").firstChild!.textContent =
    step === "array"
      ? "SELECTING FILES...".slice(0, Math.max(0, Math.floor((t - 21.94) * 18)))
      : "FILE NUMBER: ";
  $("#stage").style.setProperty(
    "--entry-opacity",
    String(ease((t - 21.9) / 0.13)),
  );
  $(".callout-rule").style.transform = `scaleX(${ease((t - 22.08) / 0.9)})`;
  const reveal = ease((t - 22) / 0.4),
    lift = ease((t - 26) / 1.8),
    zoom = 0.55 * ease((t - 27.3) / 1.65) + 0.45 * ease((t - 29.0) / 5.0);
  if (t >= 35) {
    setMode("detail");
    return undefined;
  }
  return { reveal, lift, zoom, time: t };
}

const inspectionOverlay = new InspectionOverlay();
const documentDecryption = new DocumentDecryption();
// A newly opened archive can introduce another font shard. Re-measure its
// redaction lines after font swap while retaining the current reveal progress.
document.fonts.addEventListener("loadingdone", () =>
  documentDecryption.refresh(),
);

let lastTime = 0,
  frameCount = 0,
  frameStart = performance.now(),
  fps = 0;
function frame(ms: number) {
  if (!wallpaperFrame(ms)) {
    requestAnimationFrame(frame);
    return;
  }
  const root = document.documentElement;
  if (document.hidden || root.hasAttribute("data-music-reading")) {
    requestAnimationFrame(frame);
    return;
  }
  workbench?.tick();
  const time = ms / 1000;
  const theme = scene?.themeAmount ?? (prefs.colorTheme === "dark" ? 1 : 0);
  paintTheme(theme);
  viewer?.setTheme(theme);
  playground?.tick(time);
  const cinema =
    mode === "boot" && ready
      ? bootFrame(frozenTime ?? openingSourceTime(time - bootStart))
      : undefined;
  wallpaperEffects?.update(
    time,
    motionIsReduced(),
    motionActive("pointerParallax"),
  );
  // The calibrated 2D opening fully covers the scene until array entry.
  if (!viewer?.isOpen && (!cinema || cinema.time >= 21.9))
    scene?.update(time, cinema);
  viewer?.update(time);
  if (threeState === "closing" && scene?.presentationHidden) releaseThree();
  playground?.position();
  if (scene && mode === "detail") {
    documentDecryption.update(
      time,
      scene.decryptionFrame,
      !motionActive("documentReveal"),
    );
    $("#detail-content").style.opacity = String(scene.detailVisibility);
    $("#detail-content").style.translate =
      `0 ${(1 - scene.detailVisibility) * 18}px`;
    $("#detail-content").inert = scene.detailVisibility < 0.1;
    if (
      pendingDetailFocus &&
      scene.detailVisibility >= 0.1 &&
      !modal &&
      !viewer?.isOpen
    ) {
      if (arcadeSession) arcadeSession.focus();
      else $("#detail-content").focus({ preventScroll: true });
      pendingDetailFocus = false;
    }
  }
  $("#stage").style.setProperty(
    "--detail-shade",
    String(mode === "boot" ? 0 : (scene?.detailVisibility ?? 0)),
  );
  const currentScene = scene;
  if (currentScene)
    inspectionOverlay.render(
      currentScene.decryptionFrame,
      (x, y) => currentScene.projectCard(x, y),
      Boolean(cinema),
      motionActive("modelDecryption"),
    );
  if (Math.floor(time) !== lastTime) {
    lastTime = Math.floor(time);
    updateFooterClock(new Date(), motionActive("rollingNumbers"));
  }
  frameCount++;
  if (ms - frameStart > 1000) {
    fps = (frameCount * 1000) / (ms - frameStart);
    frameStart = ms;
    frameCount = 0;
    $("#three-scene").dataset.fps = String(Math.round(fps));
    $("#three-scene").dataset.renderStats = JSON.stringify(
      scene?.getStats() ?? { loaded: false, drawCalls: 0, triangles: 0 },
    );
  }
  requestAnimationFrame(frame);
}
function bindScene(scene: ArchiveScene, cell?: { lane: number; row: number }) {
  scene.select(selected, cell ? { cell } : undefined);
  scene.onSelect = (i, cell) => {
    if (mode !== "archive" || modal || viewer?.isOpen) return;
    select(i, cell ? { cell } : undefined);
  };
  scene.onNavigate = (axis, direction) => {
    if (mode !== "archive" || modal || viewer?.isOpen) return;
    if (axis === "lane") stepColumn(direction);
    else stepFile(direction);
  };
  scene.onHover = (i) => {
    const label = $("#hover-label");
    label.hidden = i === null;
    if (i !== null) label.textContent = displayCode(i) + " / " + records[i].title;
  };
}
function syncThreeButton() {
  $("#stage").dataset.threeState = threeState;
  syncWallpaperBackground();
  const button = document.querySelector<HTMLButtonElement>(
    '[data-action="toggle-three"]',
  );
  if (!button) return;
  button.textContent =
    threeState === "loading"
      ? "3D 载入中…"
      : threeState === "closing"
        ? "3D 关闭中…"
        : threeState === "off"
          ? "3D 关闭"
          : "3D 开启";
  button.disabled = threeState === "loading";
  button.setAttribute("aria-pressed", String(threeState === "on"));
  button.title =
    threeState === "off"
      ? "重新载入三维模型"
      : threeState === "closing"
        ? "取消关闭，恢复三维画面"
        : "卸载三维模型，保留 2D 界面";
}
function releaseThree() {
  if (!scene) return;
  resumeCell = { ...scene.getStats().selectedCell };
  resumeSelection = selected;
  viewer?.dispose();
  viewer = undefined;
  scene.dispose();
  scene = undefined;
  if (mode === "detail") {
    $("#detail-content").style.opacity = "1";
    $("#detail-content").style.translate = "0 0";
    $("#detail-content").inert = false;
    documentDecryption.reset($("#detail-content"), true);
  }
  threeState = "off";
  syncThreeButton();
  $("#hover-label").hidden = true;
  delete $("#three-scene").dataset.renderQuality;
  updateQualitySummary();
}
async function toggleThree() {
  if (!isWallpaper || !ready || threeState === "loading") return;
  if (threeState === "closing") {
    scene?.setPresentationVisible(true, !motionActive("surfaceTransitions"));
    threeState = "on";
    syncThreeButton();
    return;
  }
  if (scene) {
    playground?.stop();
    threeState = "closing";
    syncThreeButton();
    scene.setPresentationVisible(false, !motionActive("surfaceTransitions"));
    if (!motionActive("surfaceTransitions")) releaseThree();
    return;
  }
  threeState = "loading";
  syncThreeButton();
  let next: ArchiveScene | undefined;
  try {
    next = new ArchiveScene($("#three-scene"));
    next.renderer.domElement.style.opacity = "0";
    next.setPresentationVisible(false, true);
    await next.load();
    next.setMode(mode === "detail" ? "detail" : "archive");
    bindScene(next, resumeSelection === selected ? resumeCell : undefined);
    next.revealImmediately();
    scene = next;
    scene.setTheme(prefs.colorTheme === "dark", true);
    scene.setArchiveCoverage(
      wallpaperHost()?.properties.archivecoverage?.value === "extra",
    );
    savePrefs();
    scene.setPresentationVisible(true, !motionActive("surfaceTransitions"));
    threeState = "on";
    syncThreeButton();
  } catch (error) {
    next?.dispose();
    scene = undefined;
    threeState = "off";
    syncThreeButton();
    notify("三维模型载入失败，请点击 3D 关闭重试。");
    console.error(error);
  }
}

export async function prepareTerminal() {
  try {
    if (isWallpaper) await window.rhineWallpaperPropertiesReady;
    if (
      !isWallpaper ||
      wallpaperHost()?.properties.load3donstartup?.value !== false
    ) {
      scene = new ArchiveScene($("#three-scene"));
      scene.setTheme(prefs.colorTheme === "dark", true);
      scene.setArchiveCoverage(
        wallpaperHost()?.properties.archivecoverage?.value === "extra",
      );
    } else {
      threeState = "off";
      syncThreeButton();
    }
    await Promise.all([
      scene?.load(),
      loadBootWebfonts(),
      // With unicode-range faces, preload the opening's actual characters,
      // not every font shard. Other archive text loads on demand.
      document.fonts.load(
        "300 20px MiSans",
        "ACCESS PERMISSION AUTHORIZED",
      ),
      document.fonts.load(
        "400 20px MiSans",
        sitePath("").endsWith("/en/") ? "Archive terminal access granted, record number 0123456789 SHUYANG XING" : "身份信息确认请求已接收开始处理权限验证通过欢迎访问GameDevXLib内部资料档案编号保密级别商业区选择档案：0123456789 SHUYANG XING",
      ),
      document.fonts.load(
        "600 20px MiSans",
        "SYNTHESIZE INFORMATION ANALYSIS OS",
      ),
      document.fonts.load(
        "700 20px MiSans",
        "GAMEDEVXLIB SHUYANG XING",
      ),
    ]);
    if (scene) bindScene(scene);
    if (!isWallpaper) Object.assign(prefs, entryAudioPreferences);
    savePrefs();
    ready = true;
    select(Math.max(0, records.findIndex(record => record.id === requestedRecord)));
    if (scene && !isWallpaper && interactiveLocation && frozenTime === null) {
      // The access screen still covers the canvas. Draw the same set of passes
      // as the upcoming shot so shaders, targets and buffers are ready at the cut.
      const time = performance.now() / 1000;
      const showBoot = motionActive("boot") && !requestedRecord &&
        !reviewParams.has("scene");
      scene.update(time, showBoot ? { time: 22.3, reveal: 1, lift: 0, zoom: 0 } : undefined);
      window.dispatchEvent(new Event("gdx-rhine-prewarmed"));
    }
    window.dispatchEvent(new CustomEvent("gdx-rhine-ready"));
    if (isWallpaper) {
      // CEF allows automatic audio; never block the visual on audio policy or decoding.
      await Promise.race([
        audio.unlock(),
        new Promise((resolve) => setTimeout(resolve, 3000)),
      ]);
    }
  } catch (error) {
    scene?.dispose();
    scene = undefined;
    throw error;
  }
}
export function completeStartup(silent: boolean, restoreEntryFocus: boolean) {
  if (started || !ready) return;
  started = true;
  if (silent) {
    prefs.sound = false;
    prefs.music = false;
    saveAudioPrefs();
  }
  audio.releaseEntry();
  audio.restartBoot();
  const fade = motionActive("boot") ? 600 : 0;
  bootStart =
    performance.now() / 1000 -
    (reviewParams.has("time") ? Number(reviewParams.get("time")) : 1.76);
  if (!reviewParams.has("time")) bootStart += fade / 1000;
  setMode("boot");
  if (
    reviewParams.get("scene") === "archive" || requestedRecord !== null ||
    (!motionActive("boot") && !reviewParams.has("time"))
  )
    setMode("archive");
  if (reviewParams.get("scene") === "detail") setMode("detail");
  if (requestedRecord !== null && mode === "archive") writeArchiveLocation();
  if (isWallpaper && wallpaperHost()?.properties.boot?.value === false)
    setMode("archive");
  $("#stage").inert = false;
  $(".mobile-entry").inert = false;
  loading.classList.add("loaded");
  loading.inert = true;
  setTimeout(() => {
    const restoreFocus =
      loading.contains(document.activeElement) ||
      document.activeElement === document.body;
    loading.remove();
    if (restoreEntryFocus && restoreFocus) {
      const skip = $("#skip");
      const target =
        mode === "boot"
          ? skip.getClientRects().length
            ? skip
            : $(".mobile-entry")
          : $(".read-file");
      target.focus({ preventScroll: true });
    }
  }, fade);
  requestAnimationFrame(frame);
}
watchList(syncReadingList);
updateSelection();
const customBackground = isWallpaper
  ? new WallpaperBackground($("#stage"), notify)
  : undefined;
function syncWallpaperBackground(retry = false) {
  customBackground?.update(
    wallpaperHost()?.properties ?? {},
    mode !== "boot" && (threeState === "off" || threeState === "loading"),
    !motionActive("surfaceTransitions"),
    retry,
  );
}
if (isWallpaper) {
  const apply = (properties: WallpaperProperties) => {
    const theme = properties.colortheme?.value;
    if (theme === "light" || theme === "dark") prefs.colorTheme = theme;
    scene?.setArchiveCoverage(
      properties.archivecoverage?.value === "extra" ||
        wallpaperHost()?.properties.archivecoverage?.value === "extra",
    );
    for (const key of ["sound", "music"] as const)
      if (typeof properties[key]?.value === "boolean")
        prefs[key] = properties[key].value as boolean;
    if (typeof properties.reduced?.value === "boolean") {
      prefs.motion = properties.reduced.value ? reducedMotion() : fullMotion();
      prefs.motionPreset = motionPresetFor(prefs.motion);
    }
    for (const key of ["soundVolume", "musicVolume"] as const) {
      const value = properties[key.toLowerCase()]?.value;
      if (typeof value === "number" && Number.isFinite(value))
        prefs[key] = Math.max(0, Math.min(1, value / 100));
    }
    const qualityProperties = { ...wallpaperHost()?.properties, ...properties };
    if (
      Object.keys(properties).some(
        (key) => key === "renderquality" || key.startsWith("quality"),
      )
    )
      prefs.rendering = wallpaperQuality(qualityProperties, prefs.rendering);
    savePrefs();
    if (
      properties.customwallpaperfile ||
      properties.customwallpaper?.value === true
    )
      syncWallpaperBackground(true);
    if (properties.boot?.value === false && started && mode === "boot")
      setMode("archive");
    // Keep an already-open settings surface in sync without replacing focused controls.
    document
      .querySelectorAll<HTMLInputElement>("[data-pref]")
      .forEach((input) => {
        const key = input.dataset.pref as
          "sound" | "music" | "quality" | "superPerformance";
        if (key in prefs) input.checked = prefs[key];
      });
    document
      .querySelectorAll<HTMLInputElement>("[data-motion]")
      .forEach((input) => {
        input.checked = prefs.motion[input.dataset.motion as MotionKey];
      });
    document
      .querySelectorAll<HTMLElement>('[data-action="motion-preset"]')
      .forEach((button) => {
        button.setAttribute(
          "aria-pressed",
          String(button.dataset.preset === prefs.motionPreset),
        );
      });
    const note = document.querySelector("#motion-preference-note");
    if (note) note.outerHTML = motionPreferenceNoteMarkup();
    for (const key of ["soundVolume", "musicVolume"] as const) {
      const input = document.querySelector<HTMLInputElement>(
        `[data-volume="${key}"]`,
      );
      if (input) {
        input.value = String(Math.round(prefs[key] * 100));
        input
          .closest("label")
          ?.querySelector("output")
          ?.replaceChildren(`${input.value}%`);
      }
    }
  };
  window.addEventListener("rhine-wallpaper-properties", (event) =>
    apply((event as CustomEvent<WallpaperProperties>).detail),
  );
  let pausedAt: number | undefined;
  const pause = () => {
    const paused = wallpaperHost()?.paused ?? false;
    if (paused && pausedAt === undefined) pausedAt = performance.now();
    if (!paused && pausedAt !== undefined) {
      if (started && mode === "boot")
        bootStart += (performance.now() - pausedAt) / 1000;
      pausedAt = undefined;
    }
    audio.setHostPaused(paused);
  };
  window.addEventListener("rhine-wallpaper-pause", pause);
  apply(wallpaperHost()?.properties ?? {});
  pause();
}
if (isWallpaper) {
  workbench = new Workbench(
    $("#stage"),
    () => {
      if (ready && mode !== "boot") setMode("archive");
    },
    (lane) => {
      if (ready && !modal) select(columnMemory[lane]);
    },
  );
  workbench.setMotion(prefs.motion);
  playground = new ArchivePlayground(
    $("#stage"),
    () => scene,
    () => ({
      enabled: !!workbench?.enabled && mode === "archive" && ready,
      paused:
        Boolean(modal) ||
        modalClosing ||
        Boolean(wallpaperHost()?.paused) ||
        document.hidden,
      reduced: motionIsReduced(),
    }),
    (value) => {
      musicSuppressed = value;
      configureAudio();
    },
    () => audio.play("tick"),
  );
  wallpaperEffects = new WallpaperEffects($("#stage"), () => scene);
  document.addEventListener("click", (event) => {
    const button = (event.target as Element).closest<HTMLElement>(
      "[data-workbench-mode]",
    );
    if (button)
      closeModal(() => {
        workbench!.setEnabled(button.dataset.workbenchMode === "workbench");
      });
  });
}
enableGamepad();
const ARCHIVE_HINT: Record<"keyboard" | "gamepad", string> = {
  keyboard: `<kbd>←</kbd> <kbd>→</kbd> 切换列 <span>／</span> <kbd>↑</kbd> <kbd>↓</kbd> 前后档案 <span>／</span> <kbd>ENTER</kbd> 读取`,
  gamepad: `<kbd>LS</kbd> <kbd>DP</kbd> 切换列 / 前后档案 <span>／</span> <kbd>A</kbd> 读取`,
};
onInputDevice((device) => {
  const hint = document.querySelector(".archive-hint");
  if (hint) hint.innerHTML = ARCHIVE_HINT[device];
});
// Deterministic review controls: the running application, never a video surrogate.
Object.assign(window, {
  rhine: {
    // The review button supplies a real user activation. Preferences stay local to this preview.
    playBootPreview: async (music = false) => {
      if (!ready || !navigator.userActivation.isActive) return false;
      const request = ++audioPreviewRequest;
      audioPreview = true;
      audio.configure({ ...prefs, sound: true, music });
      const unlocked = await audio.unlock();
      if (request !== audioPreviewRequest) return false;
      if (!unlocked) {
        audioPreview = false;
        configureAudio();
        return false;
      }
      replayBoot(true);
      return true;
    },
    seek: (t: number) => {
      setMode("boot");
      bootStart = performance.now() / 1000 - t;
      lastStep = "";
    },
    archive: () => setMode("archive"),
    detail: () => openFile(),
    select: (i: number) => select(i),
    stats: () => ({
      ...scene?.getStats(),
      threeState,
      fps: Math.round(fps),
      mode,
      ready,
      startup: started ? "started" : (loading.dataset.entry ?? "loading"),
      motion: { reduced: motionIsReduced(), preset: prefs.motionPreset },
      bootTime:
        mode === "boot"
          ? started
            ? (frozenTime ?? openingSourceTime(performance.now() / 1000 - bootStart)) + 5
            : 6.76
          : null,
      selected: records[selected].id,
      saved: [...saved],
      audio: audio.stats(),
      wallpaper: isWallpaper ? wallpaperHost() : null,
    }),
  },
});
if (import.meta.hot) import.meta.hot.dispose(() => audio.dispose());
