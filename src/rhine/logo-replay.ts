import { ArchiveLogoMotion, logoFirstFrame, logoLastFrame } from "./archive-logo";

const replays = new WeakMap<HTMLButtonElement, number>();
document.addEventListener("click", (event) => {
  const button = (event.target as Element).closest<HTMLButtonElement>("button[data-logo-replay]");
  if (!button) return;
  const previous = replays.get(button);
  if (previous !== undefined) cancelAnimationFrame(previous);
  const mark = new ArchiveLogoMotion(button.querySelector("svg")!);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const start = performance.now();
  function draw(now: number) {
    const motion = document.documentElement.dataset.surfaceMotion;
    const frame = (motion ? motion === "off" : reduced.matches) ? logoLastFrame :
      Math.min(logoLastFrame, logoFirstFrame + (now-start)*.025);
    mark.draw(frame);
    button.toggleAttribute("data-replaying", frame < logoLastFrame);
    if (frame < logoLastFrame) replays.set(button, requestAnimationFrame(draw));
    else replays.delete(button);
  }
  draw(start);
}, true);
