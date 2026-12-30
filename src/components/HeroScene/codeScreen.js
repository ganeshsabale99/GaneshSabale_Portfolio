/*
 * Draws the editor window that is mapped onto the screen in the hero artwork.
 * Each line of code is a list of [token type, text] pairs.
 */
const FILES = [
  {
    name: "server.ts",
    code: [
      [["key", "const "], ["", "app = "], ["fn", "express"], ["", "();"]],
      [],
      [["", "app."], ["fn", "get"], ["", "("], ["str", '"/api/projects"'], ["", ", "], ["key", "async "], ["", "(req, res) "], ["key", "=> "], ["", "{"]],
      [["key", "  const "], ["", "projects = "], ["key", "await "], ["", "getProjects();"]],
      [["prop", "  res"], ["fn", ".json"], ["", "({ success: "], ["fn", "true"], ["", ", "], ["fn", "data"], ["", ": projects });"]],
      [["", "});"]],
    ],
  },
  {
    name: "routes.ts",
    code: [
      [["key", "export const "], ["fn", "getProjects"], ["", " = () "], ["key", "=>"]],
      [["", "  prisma.project."], ["fn", "findMany"], ["", "({"]],
      [["fn", "    where"], ["", ": { live: "], ["key", "true"], ["", " },"]],
      [["fn", "    orderBy"], ["", ": { createdAt: "], ["str", '"desc"'], ["", " },"]],
      [["fn", "    include"], ["", ": { techStack: "], ["key", "true"], ["", " },"]],
      [["", "  });"]],
    ],
  },
];

const COLORS = {
  "": "#eaf1ff",
  key: "#d77bf5",
  fn: "#5fdcf2",
  str: "#ffe14d",
  prop: "#ff8a70",
};

// drawing size; the canvas itself is a power of two so it can be mipmapped
const WIDTH = 970;
const HEIGHT = 540;
const CHAR_SECONDS = 0.055;
const HOLD_SECONDS = 3;

const fileLength = (file) =>
  file.code.reduce((sum, line) => sum + line.reduce((n, token) => n + token[1].length, 0), 0);

export function createCodeScreen() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  // the colours of the chosen background, see css/backgrounds.css
  const style = getComputedStyle(document.documentElement);
  const screenColor = style.getPropertyValue("--code-screen").trim() || "#0a1233";
  const tabsColor = style.getPropertyValue("--code-tabs").trim() || "#0f1b43";
  let file = 0;
  let clock = 0;
  let drawn = "";

  function draw(count, cursorOn) {
    ctx.setTransform(canvas.width / WIDTH, 0, 0, canvas.height / HEIGHT, 0, 0);
    ctx.fillStyle = screenColor;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    ctx.fillStyle = tabsColor;
    ctx.fillRect(0, 0, WIDTH, 92);
    ctx.fillStyle = "rgba(150, 180, 230, 0.16)";
    ctx.fillRect(0, 91, WIDTH, 2);

    ["#ff5f57", "#febc2e", "#28c840"].forEach((color, i) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(46 + i * 42, 47, 13, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    ctx.font = '500 31px "IBM Plex Sans", Arial, sans-serif';
    FILES.forEach((item, i) => {
      const x = 205 + i * 262;
      if (i === file) {
        ctx.fillStyle = screenColor;
        ctx.fillRect(x, 0, 262, 93);
        ctx.fillStyle = "#35c5f5";
        ctx.fillRect(x, 86, 262, 7);
      }
      ctx.fillStyle = i === file ? "#ffffff" : "#8ea0cc";
      ctx.fillText(item.name, x + 131, 48);
    });
    ctx.font = "700 36px Consolas, Menlo, monospace";
    ctx.fillStyle = "#eaf1ff";
    ctx.fillText("</>", 890, 47);

    ctx.textAlign = "left";
    ctx.font = "33px Consolas, Menlo, Monaco, monospace";
    let left = count;
    let cursor = null;
    FILES[file].code.forEach((line, i) => {
      const y = 146 + i * 63;
      ctx.fillStyle = "#7f91c0";
      ctx.fillText(String(i + 1), 40, y);
      let x = 100;
      line.forEach(([type, text]) => {
        if (left <= 0) return;
        const part = text.slice(0, left);
        left -= text.length;
        ctx.fillStyle = COLORS[type];
        ctx.fillText(part, x, y);
        x += ctx.measureText(part).width;
        cursor = [x, y];
      });
    });
    if (cursorOn) {
      const [x, y] = cursor || [100, 146];
      ctx.fillStyle = "#5fdcf2";
      ctx.fillRect(x + 4, y - 20, 4, 38);
    }
  }

  return {
    canvas,
    /* Moves the typing on by dt seconds. */
    advance(dt) {
      clock += dt;
      const total = fileLength(FILES[file]);
      if (clock > total * CHAR_SECONDS + HOLD_SECONDS) {
        file = (file + 1) % FILES.length;
        clock = 0;
      }
      const count = Math.min(total, Math.floor(clock / CHAR_SECONDS));
      const typing = count < total;
      const cursorOn = typing || Math.floor(clock * 2) % 2 === 0;
      const state = `${file}|${count}|${cursorOn}`;
      const changed = state !== drawn;
      if (changed) draw(count, cursorOn);
      drawn = state;
      return { changed, typing };
    },
    drawFinished() {
      draw(fileLength(FILES[file]), false);
    },
  };
}
