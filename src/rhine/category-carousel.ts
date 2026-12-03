import { wrap } from "./archive-loop";

export function mountCategoryCarousel(
  navigation: HTMLElement,
  items: HTMLElement[],
  motion: () => boolean,
) {
  const track = navigation.querySelector<HTMLElement>(".spine-pages")!;
  let start = 0;
  let size = 0;
  let active = -1;
  let animation: Animation | undefined;

  function contains(index: number) {
    return wrap(index - start, items.length) < size;
  }

  function render(direction = 0) {
    const focus = document.activeElement;
    const visible = Array.from({ length: size }, (_, offset) =>
      items[wrap(start + offset, items.length)],
    );
    track.style.setProperty("--spine-visible", String(size));
    track.replaceChildren(...visible);
    if (focus instanceof HTMLElement && track.contains(focus))
      focus.focus({ preventScroll: true });
    animation?.cancel();
    if (direction && motion()) {
      animation = track.animate(
        [{ transform: "translateX(" + 14 * direction + "px)", opacity: .55 },
          { transform: "translateX(0)", opacity: 1 }],
        { duration: 170, easing: "ease-out" },
      );
    }
  }

  function scroll(direction: number) {
    start = wrap(start + direction, items.length);
    render(direction);
  }

  function measure() {
    const width = track.clientWidth;
    if (!width) return;
    const count = Math.max(2, Math.min(5, Math.floor((width + 3) / 103)));
    if (size === count) return;
    size = count;
    if (active >= 0 && !contains(active)) start = active;
    render();
  }

  for (const button of navigation.querySelectorAll<HTMLButtonElement>("[data-spine-step]"))
    button.addEventListener("click", () => scroll(Number(button.dataset.spineStep)));

  navigation.addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    const index = items.indexOf(document.activeElement as HTMLElement);
    if (index === -1) return;
    event.preventDefault();
    event.stopPropagation();
    const direction = event.key === "ArrowLeft" ? -1 : 1;
    const next = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 :
      wrap(index + direction, items.length);
    if (!contains(next)) {
      if (event.key === "Home" || event.key === "End") {
        start = next;
        render(direction);
      } else scroll(direction);
    }
    items[next].focus({ preventScroll: true });
  });

  let lastWheel = -Infinity;
  navigation.addEventListener("wheel", event => {
    if (event.ctrlKey) return;
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    if (!delta) return;
    event.preventDefault();
    const now = performance.now();
    if (now - lastWheel < 165) return;
    lastWheel = now;
    scroll(Math.sign(delta));
  }, { passive: false });

  let gesture: { id: number; x: number; y: number } | undefined;
  let swipe = -Infinity;
  track.addEventListener("pointerdown", event => {
    swipe = -Infinity;
    if (event.pointerType === "mouse" || !event.isPrimary) return;
    gesture = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  track.addEventListener("pointercancel", () => { gesture = undefined; });
  track.addEventListener("pointerup", event => {
    if (!gesture || gesture.id !== event.pointerId) return;
    const distance = event.clientX - gesture.x;
    const vertical = event.clientY - gesture.y;
    gesture = undefined;
    if (Math.abs(distance) < 35 || Math.abs(distance) < Math.abs(vertical) * 1.2) return;
    swipe = performance.now();
    scroll(distance < 0 ? 1 : -1);
  });
  track.addEventListener("click", event => {
    if (performance.now() - swipe > 350) return;
    event.preventDefault();
    event.stopPropagation();
  }, { capture: true });

  const observer = new ResizeObserver(measure);
  observer.observe(track);

  return {
    select(index: number) {
      if (active === index) return;
      active = index;
      if (size && !contains(index)) {
        start = index;
        render();
      }
    },
  };
}
