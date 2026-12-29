/*
 * Soft page scrolling: the mouse wheel and the touchpad glide with a gentle start
 * and stop, and links ease to their section. Touch screens, the keyboard and the
 * scrollbar keep the browser's own scrolling.
 */

/* how tightly the page follows: a lower number is slower and softer */
const WHEEL = 6.5;
const TOUCHPAD = 11;
/* how far one turn of the wheel goes, compared with the browser */
const DISTANCE = 0.85;

let frame = null;
let target = 0;
let position = 0;
let speed = 0; // pixels per second
let pull = WHEEL;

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
  if (
    event.defaultPrevented ||
    event.ctrlKey ||
    event.shiftKey ||
    Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
    scrollsInside(event.target)
  ) {
    return;
  }
  event.preventDefault();

  // the wheel can report pixels, lines or whole pages
  const unit = [1, 40, window.innerHeight * 0.9][event.deltaMode];
  const delta = event.deltaY * unit * DISTANCE;
  pull = event.deltaMode === 0 && Math.abs(event.deltaY) < 50 ? TOUCHPAD : WHEEL;
  if (!wheeling || frame === null) {
    position = window.pageYOffset;
    target = position;
    speed = 0;
  }
  target = Math.max(0, Math.min(limit(), target + delta));
  if (wheeling && frame !== null) return;

  wheeling = true;
  run((elapsed) => {
    // a spring that never overshoots: it speeds up and slows down softly
    const t = elapsed / 1000;
    const gap = position - target;
    const push = (speed + pull * gap) * t;
    const fade = Math.exp(-pull * t);
    position = target + (gap + push) * fade;
    speed = (speed - pull * push) * fade;
    const done = Math.abs(target - position) < 0.5 && Math.abs(speed) < 10;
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
  const duration = Math.min(2000, 900 + Math.abs(top() - start) * 0.25);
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
