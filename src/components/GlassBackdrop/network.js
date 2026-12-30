/*
 * The moving background: linked points with light pulses running between them,
 * two rings with orbiting lights, and faint code symbols.
 *
 * Every canvas shows the same scene, fixed to the screen, so it carries on
 * unbroken from the hero into the sections below.
 */

const LINK_DISTANCE = 140;
const MOUSE_DISTANCE = 190;
const SYMBOLS = ["</>", "{ }", "=>", "( )", "[ ]", "&&", "//", "async", "const"];
const RINGS = [
  { x: 0.78, y: 0.62, r: 0.42, speed: 0.05 },
  { x: 0.12, y: 0.2, r: 0.3, speed: -0.07 },
];

const canvases = new Set();
/* x, y glide after the real mouse at toX, toY; power fades from 0 to 1 */
const mouse = { x: 0, y: 0, toX: 0, toY: 0, active: false, power: 0 };
let width = 0;
let height = 0;
let points = [];
let symbols = [];
let pulses = [];
let links = [];
let time = 0;
/* "r, g, b" of the lines and of the bright dots, see css/backgrounds.css */
let lines = "";
let lights = "";
let extras = true; // the rings and the code symbols
let background = null;
let frame = null;
let last = null;

const between = (min, max) => min + Math.random() * (max - min);
const still = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function createScene() {
  const phone = width < 768;
  const count = phone ? 26 : Math.min(120, Math.round((width * height) / 11500));
  points = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: between(-14, 14),
    vy: between(-14, 14),
    radius: between(1, 2.4),
    alpha: between(0.3, 0.7),
  }));
  symbols = Array.from({ length: phone ? 4 : 10 }, (_, i) => ({
    text: SYMBOLS[i % SYMBOLS.length],
    x: Math.random() * width,
    y: Math.random() * height,
    size: between(15, 26),
    rise: between(6, 14),
    phase: between(0, 6),
  }));
  pulses = [];
}

function findLinks() {
  links = [];
  for (let i = 0; i < points.length; i += 1) {
    for (let j = i + 1; j < points.length; j += 1) {
      const distance = Math.hypot(
        points[i].x - points[j].x,
        points[i].y - points[j].y
      );
      if (distance < LINK_DISTANCE) {
        links.push({
          from: points[i],
          to: points[j],
          strength: 1 - distance / LINK_DISTANCE,
        });
      }
    }
  }
}

function move(seconds) {
  time += seconds;

  const glide = 1 - Math.exp(-seconds * 9);
  mouse.x += (mouse.toX - mouse.x) * glide;
  mouse.y += (mouse.toY - mouse.y) * glide;
  mouse.power += ((mouse.active ? 1 : 0) - mouse.power) * (1 - Math.exp(-seconds * 4));

  points.forEach((point) => {
    point.x += point.vx * seconds;
    point.y += point.vy * seconds;
    if (mouse.active) {
      // lean gently towards the mouse, but never pile up on it
      const dx = mouse.x - point.x;
      const dy = mouse.y - point.y;
      const distance = Math.hypot(dx, dy);
      if (distance < MOUSE_DISTANCE && distance > 70) {
        point.x += (dx / distance) * 16 * seconds;
        point.y += (dy / distance) * 16 * seconds;
      }
    }
    if (point.x < -20) point.x = width + 20;
    if (point.x > width + 20) point.x = -20;
    if (point.y < -20) point.y = height + 20;
    if (point.y > height + 20) point.y = -20;
  });

  symbols.forEach((symbol) => {
    symbol.y -= symbol.rise * seconds;
    if (symbol.y < -30) {
      symbol.y = height + 30;
      symbol.x = Math.random() * width;
    }
  });

  findLinks();

  if (links.length && pulses.length < 9 && Math.random() < seconds * 3) {
    const link = links[Math.floor(Math.random() * links.length)];
    pulses.push({ from: link.from, to: link.to, progress: 0 });
  }
  pulses.forEach((pulse) => {
    pulse.progress += seconds * 0.9;
  });
  pulses = pulses.filter(
    ({ from, to, progress }) =>
      progress < 1 &&
      Math.hypot(from.x - to.x, from.y - to.y) < LINK_DISTANCE * 1.2
  );
}

function dot(ctx, x, y, radius, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function line(ctx, from, to, color) {
  ctx.strokeStyle = color;
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(to.x, to.y);
  ctx.stroke();
}

function readColors() {
  const root = document.documentElement;
  const chosen = root.getAttribute("data-background");
  if (lines && chosen === background) return;
  background = chosen;
  const style = getComputedStyle(root);
  lines = style.getPropertyValue("--network-lines").trim() || "110, 185, 255";
  extras = style.getPropertyValue("--network-extras").trim() !== "0";
  lights = style.getPropertyValue("--network-lights").trim() || "185, 228, 255";
}

function draw(ctx) {
  ctx.clearRect(0, 0, width, height);
  ctx.lineWidth = 1;

  const size = Math.max(width, height);
  (extras ? RINGS : []).forEach((ring, index) => {
    const x = width * ring.x;
    const y = height * ring.y;
    const radius = size * ring.r;
    ctx.strokeStyle = `rgba(${lines}, 0.22)`;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.stroke();
    [0, 2.1, 4.2].forEach((offset) => {
      const angle = time * ring.speed + offset + index;
      const lx = x + Math.cos(angle) * radius;
      const ly = y + Math.sin(angle) * radius;
      dot(ctx, lx, ly, 7, `rgba(${lines}, 0.18)`);
      dot(ctx, lx, ly, 2.6, `rgb(${lights})`);
    });
  });

  (extras ? symbols : []).forEach((symbol) => {
    const alpha = 0.17 + Math.sin(time * 0.6 + symbol.phase) * 0.07;
    ctx.font = `500 ${symbol.size}px Consolas, Menlo, monospace`;
    ctx.fillStyle = `rgba(${lines}, ${alpha})`;
    ctx.fillText(symbol.text, symbol.x, symbol.y);
  });

  links.forEach(({ from, to, strength }) => {
    line(ctx, from, to, `rgba(${lines}, ${strength * 0.28})`);
  });

  if (mouse.power > 0.01) {
    points.forEach((point) => {
      const near =
        1 - Math.hypot(point.x - mouse.x, point.y - mouse.y) / MOUSE_DISTANCE;
      if (near > 0) line(ctx, point, mouse, `rgba(${lines}, ${
        near * 0.6 * mouse.power
      })`);
    });
  }

  points.forEach((point) => {
    dot(ctx, point.x, point.y, point.radius, `rgba(${lights}, ${point.alpha})`);
  });

  pulses.forEach(({ from, to, progress }) => {
    const x = from.x + (to.x - from.x) * progress;
    const y = from.y + (to.y - from.y) * progress;
    dot(ctx, x, y, 6, `rgba(${lines}, 0.25)`);
    dot(ctx, x, y, 2.2, `rgb(${lights})`);
  });
}

function drawAll(all) {
  readColors();
  canvases.forEach((item) => {
    if (all || item.visible) draw(item.ctx);
  });
}

function step(now) {
  const seconds = Math.min((now - (last || now)) / 1000, 0.05);
  last = now;
  move(seconds);
  drawAll(false);
  frame = requestAnimationFrame(step);
}

/* run only while a canvas is on screen */
function update() {
  const run = !still() && Array.from(canvases).some((item) => item.visible);
  if (run && frame === null) {
    last = null;
    frame = requestAnimationFrame(step);
  } else if (!run && frame !== null) {
    cancelAnimationFrame(frame);
    frame = null;
  }
}

function resize() {
  const [first] = Array.from(canvases);
  if (!first) return;
  const oldWidth = width;
  width = first.canvas.clientWidth;
  height = first.canvas.clientHeight;
  // phones change only the height when the address bar hides: keep the scene then
  if (width !== oldWidth) createScene();
  findLinks();
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvases.forEach(({ canvas, ctx }) => {
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  });
  drawAll(true);
}

function onPointerMove(event) {
  if (event.pointerType !== "mouse") return;
  mouse.toX = event.clientX;
  mouse.toY = event.clientY;
  if (mouse.power < 0.01) {
    mouse.x = mouse.toX;
    mouse.y = mouse.toY;
  }
  mouse.active = true;
}

function onPointerLeave() {
  mouse.active = false;
}

export default function addCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx || !window.IntersectionObserver) return undefined;

  if (!canvases.size) {
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onPointerLeave);
  }
  const item = { canvas, ctx, visible: false };
  canvases.add(item);
  resize();

  const observer = new IntersectionObserver(([entry]) => {
    item.visible = entry.isIntersecting;
    update();
  });
  observer.observe(canvas.parentNode);

  return () => {
    observer.disconnect();
    canvases.delete(item);
    update();
    if (!canvases.size) {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("mouseleave", onPointerLeave);
    }
  };
}
