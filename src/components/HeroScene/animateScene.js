import { createCodeScreen } from "./codeScreen";

/*
 * Brings the flat hero artwork to life with one WebGL shader: it bends small
 * areas of the picture (head, chest, hand, steam), closes the eyelids, and maps
 * a live code editor onto the screen. The artwork itself is never redrawn.
 *
 * All positions below are pixels in scene.jpg (1136 x 612).
 */
const WIDTH = 1136;
const HEIGHT = 612;
// inside of the glowing frame: top left, top right, bottom right, bottom left
const SCREEN = [[569, 131], [1040, 81], [1040, 364], [569, 362]];
// the desk lamp stands in front of the screen
const LAMP = [
  [1011, 296], [1015, 290], [1031, 288], [1050, 297], [1054, 300], [1054, 402],
  [945, 349], [945, 341], [957, 328], [976, 314], [1003, 309],
];

const VERTEX = `
attribute vec2 corner;
varying vec2 at;
void main() {
  at = vec2(corner.x * 0.5 + 0.5, 0.5 - corner.y * 0.5) * vec2(${WIDTH}.0, ${HEIGHT}.0);
  gl_Position = vec4(corner, 0.0, 1.0);
}`;

const FRAGMENT = `
precision highp float;
varying vec2 at;
uniform sampler2D picture, code, lamp;
uniform mat3 toScreen;
uniform float time, blink, typing, down;
uniform vec2 look;

float blob(vec2 p, vec2 center, vec2 radius, float inner, float outer) {
  return 1.0 - smoothstep(inner, outer, length((p - center) / radius));
}
vec3 pictureAt(vec2 p) {
  return texture2D(picture, p / vec2(${WIDTH}.0, ${HEIGHT}.0)).rgb;
}

/*
 * Bends the head towards the laptop; "down" runs from 0 to 1. The whole head
 * moves as one piece and only the neck gives way, so his face stays the same.
 */
vec2 lookDown(vec2 p) {
  float head = down * blob(p, vec2(420.0, 212.0), vec2(88.0, 100.0), 1.0, 1.55);
  vec2 neck = vec2(405.0, 312.0);
  float tilt = 0.12 * head;
  vec2 r = p - vec2(5.0, 10.0) * head - neck;
  return neck + vec2(r.x * cos(tilt) + r.y * sin(tilt), r.y * cos(tilt) - r.x * sin(tilt));
}

/* Rolls an eyeball down and lowers its lid. "p" is in unbent artwork space. */
vec3 eye(vec3 color, vec2 p, vec2 center, vec2 size) {
  vec2 d = (p - center) / size;
  if (abs(d.x) >= 1.0) return color;
  float curve = 1.0 - d.x * d.x;
  float top = center.y - size.y * curve;
  float bottom = center.y + size.y * 0.8 * curve;
  // looking down lowers the lid a little; a blink closes it from there
  float closed = mix(0.3 * down, 1.0, blink);
  float lid = mix(top, bottom, closed);
  float ball = smoothstep(top, top + 1.5, p.y) * (1.0 - smoothstep(bottom - 1.0, bottom + 0.6, p.y));
  ball *= down * (1.0 - smoothstep(0.75, 1.0, abs(d.x)));
  color = mix(color, pictureAt(p - vec2(1.4, 2.4) * ball), step(0.001, ball));
  float inside = smoothstep(top - 2.6, top + 0.8, p.y) * (1.0 - smoothstep(lid - 0.6, lid + 0.6, p.y));
  inside *= smoothstep(1.0, 0.8, abs(d.x));
  // skin tone from the cheek, shaded like the eye socket: darkest in the crease
  float depth = clamp((p.y - top) / (bottom - top), 0.0, 1.0);
  vec3 skin = pictureAt(vec2(p.x, center.y + size.y + 7.0));
  skin *= mix(vec3(0.74, 0.66, 0.64), vec3(0.88, 0.83, 0.81), smoothstep(0.0, 0.7, depth));
  color = mix(color, skin, inside * smoothstep(0.02, 0.2, closed));
  float lash = 1.0 - smoothstep(0.2, 1.7, abs(p.y - lid));
  return mix(color, vec3(0.16, 0.09, 0.08), lash * 0.85 * smoothstep(0.1, 0.5, closed) * smoothstep(0.0, 0.4, curve));
}

void main() {
  vec2 p = lookDown(at);

  // head: turns towards the visitor's pointer around the neck
  float head = blob(p, vec2(415.0, 204.0), vec2(88.0, 100.0), 0.72, 1.45);
  vec2 neck = vec2(420.0, 312.0);
  float tilt = (sin(time * 0.8) * 0.008 + look.x * 0.018) * head;
  vec2 r = p - neck;
  p = neck + vec2(r.x * cos(tilt) + r.y * sin(tilt), r.y * cos(tilt) - r.x * sin(tilt));
  p -= vec2(look.x * 2.2, look.y * 2.4 + sin(time * 1.6) * 0.8) * head;

  // chest: breathing
  float chest = blob(p, vec2(410.0, 385.0), vec2(120.0, 95.0), 0.2, 1.0);
  p += (p - vec2(410.0, 440.0)) * vec2(0.006, 0.012) * chest * (0.5 + 0.5 * sin(time * 1.6));

  // hand: small taps while code is being typed
  float hand = blob(p, vec2(446.0, 500.0), vec2(34.0, 21.0), 0.15, 1.0);
  p.y += hand * typing * (1.6 * sin(time * 17.0) + 1.0 * sin(time * 11.0 + p.x * 0.2));

  // plant and steam
  float plant = blob(p, vec2(907.0, 436.0), vec2(66.0, 40.0), 0.3, 1.0);
  p.x += plant * sin(time * 1.1) * (478.0 - p.y) * 0.025;
  float steam = blob(p, vec2(780.0, 432.0), vec2(30.0, 38.0), 0.4, 1.0);
  p.x += steam * sin(time * 2.0 + p.y * 0.11) * 5.0;

  vec3 color = pictureAt(p);
  // a light page behind the steam and under the desk must not flicker
  float dark = 1.0 - smoothstep(0.55, 0.8, color.r);
  color += color * steam * dark * 0.35 * sin(time * 1.3 + p.y * 0.06);
  color = eye(color, p, vec2(423.7, 219.2), vec2(12.0, 5.0));
  color = eye(color, p, vec2(466.3, 217.3), vec2(9.5, 4.6));

  // live code on the screen, behind the lamp and warmed by it
  vec3 s = toScreen * vec3(at, 1.0);
  vec2 uv = s.xy / s.z;
  vec2 q = abs(uv - 0.5) * vec2(471.0, 257.0) - vec2(471.0, 257.0) * 0.5 + 16.0;
  float edge = length(max(q, 0.0)) - 16.0;
  float on = (1.0 - smoothstep(-0.8, 0.8, edge)) * step(uv.x, 1.0) * step(0.0, uv.x);
  vec3 live = texture2D(code, clamp(uv, 0.0, 1.0), -0.7).rgb;
  live += vec3(0.30, 0.16, 0.08) * exp(-length(at - vec2(985.0, 365.0)) / 45.0);
  color = mix(color, live, on * (1.0 - texture2D(lamp, at / vec2(${WIDTH}.0, ${HEIGHT}.0)).r));

  // light: the lamp and the strip under the desk breathe very slightly
  color *= 1.0 + 0.05 * dark * sin(time * 1.4) * smoothstep(560.0, 590.0, at.y);
  gl_FragColor = vec4(color, 1.0);
}`;

/* Matrix (column-major) taking artwork pixels to 0..1 screen coordinates. */
function screenMatrix([[x0, y0], [x1, y1], [x2, y2], [x3, y3]]) {
  const sx = x0 - x1 + x2 - x3;
  const sy = y0 - y1 + y2 - y3;
  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / det;
  const h = (dx1 * sy - sx * dy1) / det;
  const a = x1 - x0 + g * x1;
  const b = x3 - x0 + h * x3;
  const d = y1 - y0 + g * y1;
  const e = y3 - y0 + h * y3;
  // adjugate of [a b x0; d e y0; g h 1]; the scale cancels out
  return [
    e - y0 * h, y0 * g - d, d * h - e * g,
    x0 * h - b, a - x0 * g, b * g - a * h,
    b * y0 - x0 * e, x0 * d - a * y0, a * e - b * d,
  ];
}

function lampMask() {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext("2d");
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  LAMP.forEach(([x, y]) => ctx.lineTo(x, y));
  ctx.fill();
  return canvas;
}

/*
 * Animates `image` on `canvas`. Returns a function that stops it, or null when
 * WebGL is not available (the plain picture then stays visible).
 */
export default function animateScene(canvas, image, reduced) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
  if (!gl) return null;

  const program = gl.createProgram();
  [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]].forEach(([type, source]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  });
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "corner");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  const uniform = (name) => gl.getUniformLocation(program, name);
  const addTexture = (unit, name, source, mipmap) => {
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mipmap ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    gl.uniform1i(uniform(name), unit);
    const upload = () => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, source);
      if (mipmap) gl.generateMipmap(gl.TEXTURE_2D);
    };
    upload();
    return upload;
  };

  const screen = createCodeScreen();
  if (reduced) screen.drawFinished();
  else screen.advance(0);
  addTexture(0, "picture", image, false);
  addTexture(1, "lamp", lampMask(), false);
  const uploadCode = addTexture(2, "code", screen.canvas, true);
  gl.uniformMatrix3fv(uniform("toScreen"), false, screenMatrix(SCREEN));
  const set = {
    time: uniform("time"),
    blink: uniform("blink"),
    typing: uniform("typing"),
    look: uniform("look"),
    down: uniform("down"),
  };

  let time = 0;
  let typing = 0;
  let nextBlink = 2;
  // he looks ahead for 5 to 10 seconds, then at his laptop for 4, and so on
  let atLaptop = false;
  let nextGlance = 5;
  let down = 0;
  const look = { x: 0, y: 0 };
  const pointer = { x: 0, y: 0, seen: -10 };

  function render(dt) {
    time += dt;
    const code = reduced ? { changed: false, typing: false } : screen.advance(dt);
    if (code.changed) uploadCode();
    const ease = 1 - Math.exp(-4 * dt);
    typing += ((code.typing ? 1 : 0) - typing) * ease * 2;
    if (time > nextGlance) {
      atLaptop = !atLaptop;
      nextGlance = time + (atLaptop ? 4 : 5 + Math.random() * 5);
      nextBlink = time + 0.15; // people blink when they move their eyes
    }
    down = Math.max(0, Math.min(1, down + (atLaptop ? dt : -dt) / 0.9));
    const watching = !atLaptop && time - pointer.seen < 3;
    look.x += ((watching ? pointer.x : 0) - look.x) * ease;
    look.y += ((watching ? pointer.y : 0) - look.y) * ease;
    if (time > nextBlink + 0.2) nextBlink = time + 2.2 + Math.random() * 3;
    const blink = time > nextBlink ? Math.sin(((time - nextBlink) / 0.2) * Math.PI) : 0;

    gl.uniform1f(set.time, time);
    gl.uniform1f(set.blink, reduced ? 0 : blink);
    gl.uniform1f(set.typing, typing);
    gl.uniform2f(set.look, look.x, look.y);
    gl.uniform1f(set.down, down * down * (3 - 2 * down));
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function resize() {
    const ratio = Math.max(1.5, Math.min(window.devicePixelRatio || 1, 2));
    const width = Math.round(canvas.clientWidth * ratio);
    if (!width) return;
    canvas.width = width;
    canvas.height = Math.round((width * HEIGHT) / WIDTH);
    gl.viewport(0, 0, canvas.width, canvas.height);
    render(0);
  }

  /* ---- run only while the scene can be seen ---- */
  let frame = 0;
  let last = 0;
  let visible = true;
  function loop(now) {
    frame = requestAnimationFrame(loop);
    render(Math.min(0.1, Math.max(0, (now - last) / 1000)));
    last = now;
  }
  function update() {
    const run = visible && !document.hidden && !reduced;
    if (run && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(loop);
    } else if (!run && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }
  function onPointer(event) {
    const rect = canvas.getBoundingClientRect();
    const limit = (n) => Math.max(-1, Math.min(1, n));
    pointer.x = limit((event.clientX - rect.left - rect.width * 0.37) / (window.innerWidth * 0.5));
    pointer.y = limit((event.clientY - rect.top - rect.height * 0.35) / (window.innerHeight * 0.5));
    pointer.seen = time;
  }

  let observer;
  if (window.IntersectionObserver) {
    observer = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      update();
    });
    observer.observe(canvas);
  }
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", onPointer, { passive: true });
  document.addEventListener("visibilitychange", update);
  resize();
  update();

  return () => {
    cancelAnimationFrame(frame);
    if (observer) observer.disconnect();
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onPointer);
    document.removeEventListener("visibilitychange", update);
    const lose = gl.getExtension("WEBGL_lose_context");
    if (lose) lose.loseContext();
  };
}
