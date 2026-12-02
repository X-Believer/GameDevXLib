/** Generate a local-only copy of the built homepage for measuring archive navigation.
 * Run after build. Keep the named HTML file outside any published Pages artifact.
 * Click the benchmark button to run a fixed warm-up, idle window and navigation sweep.
 */
import { readFile, writeFile } from "node:fs/promises";
const output = process.argv[2];
if (!output) throw new Error("Pass an explicit local QA output HTML path.");
const home = await readFile(
  new URL("../dist/index.html", import.meta.url),
  "utf8",
);
function probe() {
  const state = {
    phase: "warmup",
    idle: [],
    navigation: [],
    presses: [],
    scheduler: [],
    gl: null,
    context: "",
    calls: 0,
  };
  const originalContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (...args) {
    const gl = originalContext.apply(this, args);
    if (args[0] === "webgl2" && gl && !state.gl) {
      state.gl = gl;
      const info = gl.getExtension("WEBGL_debug_renderer_info");
      state.context = info
        ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL)
        : gl.getParameter(gl.RENDERER);
      for (const name of [
        "drawElementsInstanced",
        "drawArraysInstanced",
        "drawElements",
        "drawArrays",
      ]) {
        const fn = gl[name].bind(gl);
        gl[name] = (...params) => {
          state.calls++;
          return fn(...params);
        };
      }
    }
    return gl;
  };
  const originalRaf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = (callback) =>
    originalRaf((ts) => {
      const phase = state.phase,
        before = state.calls,
        t0 = performance.now(),
        gesture = state.presses.length - 1;
      callback(ts);
      if (
        (phase === "idle" || phase === "navigation") &&
        state.calls > before
      ) {
        const end = performance.now();
        state[phase].push({
          ts,
          end,
          cpu: end - t0,
          draws: state.calls - before,
          gesture,
        });
      }
    });
  function percentile(values, q) {
    const sorted = [...values].sort((a, b) => a - b);
    return sorted.length
      ? Number(sorted[Math.ceil(q * sorted.length) - 1].toFixed(2))
      : null;
  }
  function stats(items) {
    const elapsed = items.slice(1).map((item, i) => item.ts - items[i].ts);
    return {
      renderedFrames: items.length,
      frameIntervalMedianMs: percentile(elapsed, 0.5),
      frameIntervalP95Ms: percentile(elapsed, 0.95),
      renderCallbackCpuMedianMs: percentile(
        items.map((x) => x.cpu),
        0.5,
      ),
      renderCallbackCpuP95Ms: percentile(
        items.map((x) => x.cpu),
        0.95,
      ),
      drawCalls: percentile(
        items.map((x) => x.draws),
        0.5,
      ),
    };
  }
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  window.addEventListener("load", () => {
    const run = document.createElement("button");
    run.textContent = "开始本机帧时间测量";
    run.style =
      "position:fixed;top:0;right:0;z-index:999;background:white;color:black;padding:8px;";
    document.body.append(run);
    async function sample() {
      run.disabled = true;
      const interrupted = () => {
        if (document.hidden) away = true;
      };
      let away = false;
      document.addEventListener("visibilitychange", interrupted);
      await delay(1800);
      state.phase = "idle";
      function scheduler(ts) {
        if (state.phase === "done") return;
        state.scheduler.push({ ts, phase: state.phase });
        originalRaf(scheduler);
      }
      originalRaf(scheduler);
      await delay(3000);
      state.phase = "navigation";
      for (let i = 0; i < 10; i++) {
        state.presses.push(performance.now());
        document.querySelector('[data-op="next"]').click();
        await delay(900);
      }
      state.phase = "done";
      document.removeEventListener("visibilitychange", interrupted);
      const round = (n) => Number(n.toFixed(2));
      const waits = [],
        intervals = [];
      const presses = state.presses.map((time, i) => {
        const frames = state.navigation.filter((f) => f.gesture === i);
        if (frames.length) waits.push(frames[0].end - time);
        const gaps = frames.slice(1).map((f, j) => f.ts - frames[j].ts);
        intervals.push(...gaps);
        return {
          frames: frames.length,
          firstSubmitMs: frames.length ? round(frames[0].end - time) : null,
          gapP95: percentile(gaps, 0.95),
        };
      });
      const browserFrames = state.scheduler.filter(
        (f) => f.phase === "navigation",
      );
      const browserGaps = browserFrames
        .slice(1)
        .map((f, j) => f.ts - browserFrames[j].ts);
      const result = {
        device: state.context,
        browser: navigator.userAgent,
        viewport: [innerWidth, innerHeight],
        dpr: devicePixelRatio,
        logicalCores: navigator.hardwareConcurrency,
        reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
        backgrounded: away,
        windowFocused: document.hasFocus(),
        idle: stats(state.idle),
        navigation: stats(state.navigation),
        presses,
        firstDrawP50: percentile(waits, 0.5),
        firstDrawP95: percentile(waits, 0.95),
        duringGestureP50: percentile(intervals, 0.5),
        duringGestureP95: percentile(intervals, 0.95),
        schedulerP50: percentile(browserGaps, 0.5),
        schedulerP95: percentile(browserGaps, 0.95),
      };
      const r = document.createElement("pre");
      r.id = "gdx-benchmark";
      r.style =
        "position:fixed;inset:60px 8vw auto;z-index:9999;padding:15px;color:#eef4ef;background:#11181b;white-space:pre-wrap";
      r.textContent = JSON.stringify(result, null, 2);
      document.body.append(r);
      if (location.search === "?local-runner")
        await fetch("./benchmark-result", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(result),
        });
    }
    run.onclick = sample;
    if (location.search === "?local-runner") sample();
  });
}
const instrument = "<script>(" + probe.toString() + ")()</script>";
await writeFile(output, home.replace("<head>", "<head>" + instrument));
