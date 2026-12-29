/*
 * Soft page scrolling: the mouse wheel glides to a stop, and links ease to their section.
 * Touch, trackpads, the keyboard and the scrollbar keep the browser's own scrolling.
 */

let frame = null;
let target = 0;
let position = 0;

const reduced = () =>
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const limit = () =>
  document.documentElement.scrollHeight - window.innerHeight;

function stop() {
  cancelAnimationFrame(frame);
  frame = null;
}

function run(step) {
  let last = performance.now();
  const next = (now) => {
    const more = step(Math.min(now - last, 50));
    last = now;
    frame = more ? requestAnimationFrame(next) : null;
  };
  stop();
  frame = requestAnimationFrame(next);
}

/* true when something under the mouse, such as a menu, can scroll by itself */
function scrollsInside(element) {
  for (let el = element; el && el !== document.body; el = el.parentElement) {
    if (
      el.scrollHeight > el.clientHeight + 1 &&
      /auto|scroll/.test(getComputedStyle(el).overflowY)
    ) {
      return el !== document.documentElement;
    }
  }
  return false;
}

let wheeling = false;

function onWheel(event) {
  const lines = event.deltaMode === 1;
  const delta = lines ? event.deltaY * 40 : event.deltaY;
  const trackpad = !lines && Math.abs(delta) < 50;
  if (
    event.defaultPrevented ||
    event.ctrlKey ||
    event.shiftKey ||
    event.deltaMode === 2 ||
    trackpad ||
    scrollsInside(event.target)
  ) {
    stop();
    wheeling = false;
    return;
  }

  event.preventDefault();
  if (!wheeling || frame === null) {
    position = window.pageYOffset;
    target = position;
  }
  target = Math.max(0, Math.min(target + delta, limit()));
  if (wheeling && frame !== null) return; // already gliding: it will follow the new target

  wheeling = true;
  run((elapsed) => {
    position += (target - position) * (1 - Math.exp(-elapsed / 110));
    const done = Math.abs(target - position) < 0.5;
    if (done) position = target;
    window.scrollTo(0, position);
    if (done) wheeling = false;
    return !done;
  });
}

function cancel() {
  stop();
  wheeling = false;
}

export function scrollToElement(element) {
  const top = () =>
    Math.min(
      element.getBoundingClientRect().top + window.pageYOffset,
      limit()
    );
  wheeling = false;
  if (reduced()) {
    stop();
    window.scrollTo(0, top());
    return;
  }
  const start = window.pageYOffset;
  const duration = Math.min(1300, 600 + Math.abs(top() - start) * 0.18);
  let time = 0;
  run((elapsed) => {
    time = Math.min(time + elapsed / duration, 1);
    const eased = time < 0.5 ? 4 * time ** 3 : 1 - (2 - 2 * time) ** 3 / 2;
    window.scrollTo(0, start + (top() - start) * eased);
    return time < 1;
  });
}

export default function smoothScroll() {
  if (reduced()) return;
  window.addEventListener("wheel", onWheel, { passive: false });
  // the visitor always wins over a running animation
  window.addEventListener("touchstart", cancel, { passive: true });
  window.addEventListener("keydown", cancel);
  window.addEventListener("mousedown", cancel);
}
