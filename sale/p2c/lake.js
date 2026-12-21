"use strict";

(() => {
  const canvas = document.getElementById("lake");
  const theme = matchMedia("(prefers-color-scheme: dark)");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const cssVar = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const W = 80,
    SURFACE = 54,
    FPS = 24,
    VIEW = 66,
    CX = 40,
    CY = 47,
    BOAT_Y = 47;

  const CAT = [
    ".k..........k.",
    ".kk........kk.",
    ".kak......kak.",
    ".kkkkkkkkkkkk.",
    "kkkkkkkkkkkkkk",
    "kkkkkkkkkkkkkk",
    "kkkkkkkkkkkkkk",
    "kkkkkkppkkkkkk",
    "kkkkkkkkkkkkkk",
    ".kkkkkkkkkkkk.",
    "..kkkkkkkkkk..",
    ".kkkkkkkkkkkk.",
    "kkkkkkkkkkkkkk",
  ];
  const BOAT = [
    "k" + ".".repeat(28) + "k",
    "k".repeat(30),
    ".k" + "a".repeat(26) + "k.",
    "..k" + "k".repeat(24) + "k..",
    "...k" + "k".repeat(22) + "k...",
    "....." + "k".repeat(20) + ".....",
    "......." + "k".repeat(16) + ".......",
  ];
  const FISH = [
    "w.wwwww",
    ".wwggkw",
    ".wwwwww",
    "w.wggww",
    "..wwwww",
    "..w.w.w",
  ];
  const NOTE = ["wwwww", "wgggw", "wwwww", "wggww", "wwwww", "w.w.w"];
  const CLOUD_A = ["...lll.....", ".lllllll...", "lllllllllll"];
  const CLOUD_B = ["..lll...", ".llllll.", "llllllll"];
  const MOON = [".kkk.", "kk...", "k....", "kk...", ".kkk."];
  const STARS = [
    [10, 17],
    [15, 26],
    [27, 16],
    [36, 23],
    [47, 18],
    [70, 28],
    [55, 31],
    [9, 36],
    [62, 15],
    [41, 33],
    [22, 30],
    [72, 20],
  ];
  const TAIL = [
    [
      [0, 0],
      [-1, 0],
      [-2, -1],
      [-3, -2],
      [-3, -3],
      [-2, -4],
    ],
    [
      [0, 0],
      [-1, 0],
      [-2, -1],
      [-3, -2],
      [-4, -3],
      [-4, -4],
    ],
    [
      [0, 0],
      [-1, -1],
      [-2, -2],
      [-2, -3],
      [-1, -4],
      [-1, -5],
    ],
  ];

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function palette() {
    const dark = theme.matches;
    return {
      dark,
      k: cssVar("--fg"),
      e: cssVar("--bg"),
      w: dark ? "#ececec" : "#ffffff",
      g: cssVar("--fg-3"),
      a: cssVar("--accent"),
      r: cssVar("--danger"),
      p: cssVar("--pink"),
      l: cssVar("--line-strong"),
      water: cssVar("--accent-soft"),
    };
  }

  const ctx = canvas.getContext("2d");
  const fishTop = 59, fishSpan = 13;
  let colors = palette();
  let frame = 0, lastDraw = 0;
  let s = 1,
    ox = 0,
    oy = 0;
  const started = performance.now();
  const fish = [0, 1, 2].map((i) => ({
    x: 16 + 22 * i,
    y: fishTop + Math.round((i * fishSpan) / 2),
    speed: rand(3, 6) * (i % 2 ? -1 : 1),
    phase: rand(0, 6),
  }));
  const bubbles = [];
  const timers = { blink: 3, nibble: 6, thought: 1 };
  let blinkUntil = 0,
    nibbleAt = -10,
    thoughtAt = -10;

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width * dpr));
    const height = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const fit = Math.max(width, height) / VIEW;
    s = Math.max(1, Math.ceil(fit));
    ox = Math.floor(width / 2 - CX * s);
    oy = Math.floor(height / 2 - CY * s);
  }

  function px(x, y, color) {
    ctx.fillStyle = color;
    ctx.fillRect(ox + x * s, oy + y * s, s, s);
  }

  function sprite(rows, x, y, flip = false, alpha = 1) {
    ctx.globalAlpha = alpha;
    for (let row = 0; row < rows.length; row++) {
      const line = rows[row];
      for (let col = 0; col < line.length; col++) {
        const key = line[flip ? line.length - 1 - col : col];
        if (key !== ".") px(x + col, y + row, colors[key]);
      }
    }
    ctx.globalAlpha = 1;
  }

  function line(x0, y0, x1, y1, color) {
    x0 = Math.round(x0);
    y0 = Math.round(y0);
    x1 = Math.round(x1);
    y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0),
      dy = -Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1,
      sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    for (;;) {
      px(x0, y0, color);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) {
        err += dy;
        x0 += sx;
      }
      if (e2 <= dx) {
        err += dx;
        y0 += sy;
      }
    }
  }

  function curve(x0, y0, cx, cy, x1, y1, color) {
    let px0 = null,
      py0 = null;
    for (let i = 0; i <= 24; i++) {
      const t = i / 24,
        u = 1 - t;
      const x = Math.round(u * u * x0 + 2 * u * t * cx + t * t * x1);
      const y = Math.round(u * u * y0 + 2 * u * t * cy + t * t * y1);
      if (x !== px0 || y !== py0) px(x, y, color);
      px0 = x;
      py0 = y;
    }
  }

  function surface(x, t) {
    return (
      SURFACE +
      Math.round(
        (Math.sin(x * 0.32 + t * 1.9) * 0.55 +
          Math.sin(x * 0.11 - t * 1.1) * 0.6),
      )
    );
  }

  function drawSky(t) {
    if (colors.dark) {
      STARS.forEach(([x, y], i) => {
        const on = Math.sin(t * (0.8 + (i % 5) * 0.37) + i * 1.7);
        if (on > -0.35) {
          ctx.globalAlpha = on > 0.6 ? 0.9 : 0.45;
          px(x, y, i % 4 === 0 ? colors.a : colors.g);
        }
      });
      ctx.globalAlpha = 1;
      sprite(MOON, 64, 17, false, 0.9);
    }
    const drift = (22 + t * 1.6) % 110;
    const base = colors.dark ? 0.5 : 1;
    const a = Math.round(84 - drift),
      b = Math.round(84 - ((drift + 58) % 110));
    sprite(CLOUD_A, a, 17, false, base);
    sprite(CLOUD_B, b, 27, false, base);
  }

  function underwater(t, draw) {
    ctx.save();
    ctx.beginPath();
    for (let x = 0; x < W; x++) {
      const top = surface(x, t) + 1;
      ctx.rect(ox + x * s, oy + top * s, s, canvas.height);
    }
    ctx.clip();
    draw();
    ctx.restore();
  }

  function drawWater(t) {
    ctx.fillStyle = colors.water;
    for (let x = 0; x < W; x++) {
      const top = surface(x, t) + 1;
      ctx.fillRect(ox + x * s, oy + top * s, s, canvas.height);
    }
    ctx.globalAlpha = 0.55;
    const glints = [
      [8, 60, 3, 2.2],
      [38, 64, 4, -1.6],
      [58, 71, 3, 1.3],
      [20, 75, 2, -2.4],
    ];
    glints.forEach(([x0, y, len, v]) => {
      const x = Math.round((((x0 + t * v) % 96) + 96) % 96) - 8;
      for (let i = 0; i < len; i++) px(x + i, y, colors.a);
    });
    ctx.globalAlpha = 1;
  }

  function drawCrest(t) {
    for (let x = 0; x < W; x++) px(x, surface(x, t), colors.a);
  }

  function drawFish(t, dt) {
    for (const f of fish) {
      f.x += f.speed * dt;
      if (f.speed > 0 && f.x > 88) {
        f.x = -10;
        f.y = Math.round(rand(fishTop, fishTop + fishSpan));
      }
      if (f.speed < 0 && f.x < -10) {
        f.x = 88;
        f.y = Math.round(rand(fishTop, fishTop + fishSpan));
      }
      const y = Math.round(f.y + Math.sin(t * 2 + f.phase) * 1.2);
      sprite(FISH, Math.round(f.x), y, f.speed < 0, 0.92);
      if (Math.random() < dt * 0.35)
        bubbles.push({
          x: Math.round(f.x + (f.speed > 0 ? 6 : 0)),
          y: y - 1,
          born: t,
        });
    }
    for (let i = bubbles.length - 1; i >= 0; i--) {
      const b = bubbles[i];
      const y = Math.round(b.y - (t - b.born) * 6);
      if (y <= surface(b.x, t)) {
        bubbles.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = 0.8;
      px(b.x + Math.round(Math.sin((t - b.born) * 6)), y, colors.w);
      ctx.globalAlpha = 1;
    }
  }

  function eyes(x, y, kind, look) {
    const at = [
      [x + 3, y + 5],
      [x + 9, y + 5],
    ];
    for (const [ex, ey] of at) {
      if (kind === "closed") {
        px(ex, ey + 1, colors.e);
        px(ex + 1, ey + 1, colors.e);
      } else {
        px(ex, ey, colors.e);
        px(ex + 1, ey, colors.e);
        px(ex, ey + 1, colors.e);
        px(ex + 1, ey + 1, colors.e);
        if (kind !== "wide") px(ex + (look > 0 ? 1 : 0), ey + 1, colors.k);
      }
    }
  }

  function drawCat(t, cx, cy, expression, look) {
    const tail =
      TAIL[[0, 1, 0, 2][Math.floor(t * 2.6) % 4]];
    for (const [dx, dy] of tail) px(cx + dx, cy + 11 + dy, colors.k);
    sprite(CAT, cx, cy);
    if (expression === "wide") {
      px(cx + 1, cy - 1, colors.k);
      px(cx + 12, cy - 1, colors.k);
    }
    eyes(cx, cy, expression, look);
    ctx.globalAlpha = 0.85;
    px(cx - 2, cy + 7, colors.g);
    px(cx - 1, cy + 8, colors.g);
    px(cx + 15, cy + 7, colors.g);
    px(cx + 14, cy + 8, colors.g);
    ctx.globalAlpha = 1;
  }

  function drawThought(t, cx, cy) {
    const age = t - thoughtAt;
    if (age < 0 || age > 2.6) return;
    const grow = Math.min(1, age / 0.3);
    px(cx + 14, cy - 1, colors.g);
    if (grow > 0.4) {
      px(cx + 16, cy - 3, colors.g);
      px(cx + 17, cy - 3, colors.g);
      px(cx + 16, cy - 4, colors.g);
      px(cx + 17, cy - 4, colors.g);
    }
    if (grow < 1) return;
    const bx = cx + 17,
      by = cy - 15;
    ctx.fillStyle = colors.e;
    ctx.fillRect(ox + (bx + 1) * s, oy + (by + 1) * s, 11 * s, 9 * s);
    for (let i = 1; i < 12; i++) {
      px(bx + i, by, colors.g);
      px(bx + i, by + 10, colors.g);
    }
    for (let i = 1; i < 10; i++) {
      px(bx, by + i, colors.g);
      px(bx + 12, by + i, colors.g);
    }
    sprite(NOTE, bx + 4, by + 2 + Math.round(Math.sin(t * 5) * 0.5));
  }

  function drawRodAndLine(t, cx, cy, bob) {
    let tipX = 58,
      tipY = 30 + bob;
    let by = surface(63, t) - 1;
    const nibble = t - nibbleAt;
    if (nibble >= 0 && nibble < 1.1) {
      const dip = nibble < 0.25 || (nibble > 0.5 && nibble < 0.7) ? 1 : 0;
      by += dip;
      tipY += dip;
      const r = Math.floor(nibble * 6);
      ctx.globalAlpha = 1 - nibble / 1.1;
      if (r > 1) {
        px(63 - r, surface(63 - r, t), colors.w);
        px(65 + r, surface(65 + r, t), colors.w);
      }
      ctx.globalAlpha = 1;
    }
    line(cx + 12, cy + 10, tipX, tipY, colors.k);
    const slack = 4;
    curve(
      tipX,
      tipY,
      tipX + 4,
      (tipY + by) / 2 + slack,
      64,
      by - 2,
      colors.g,
    );
    px(63, by - 1, colors.r);
    px(64, by - 2, colors.r);
    px(64, by - 1, colors.r);
    px(65, by - 1, colors.r);
    px(63, by, colors.k);
    px(64, by, colors.k);
    px(65, by, colors.k);
  }

  function draw(now) {
    const t = reduce.matches ? 0 : (now - started) / 1000;
    const dt = reduce.matches ? 0 : Math.min(0.1, (now - (lastDraw || now)) / 1000);
    lastDraw = now;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const bob = surface(27, t) - SURFACE;
    const x = 20, y = BOAT_Y - 12 + bob;
    if (t > timers.blink) {
      blinkUntil = t + 0.14;
      timers.blink = t + rand(2.4, 5.2);
    }
    if (t > timers.nibble) {
      nibbleAt = t;
      timers.nibble = t + rand(7, 14);
    }
    if (t > timers.thought) {
      thoughtAt = t;
      timers.thought = t + rand(13, 22);
    }
    let expression = "open";
    if (!reduce.matches && t < blinkUntil) expression = "closed";
    if (t >= nibbleAt && t - nibbleAt < 1.1) expression = "wide";

    drawSky(t);
    drawWater(t);
    underwater(t, () => drawFish(t, dt));
    drawCat(t, x, y, expression, 1);
    sprite(BOAT, 12, BOAT_Y + bob);
    drawCrest(t);
    drawRodAndLine(t, x, y, bob);
    drawThought(t, x, y);
  }

  let visible = false;
  function loop(now) {
    if (now - lastDraw >= 1000 / FPS) draw(now);
    frame = requestAnimationFrame(loop);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    colors = palette();
    resize();
    draw(performance.now());
    if (visible && !document.hidden && !reduce.matches) frame = requestAnimationFrame(loop);
  }
  refresh();
  new ResizeObserver(refresh).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  }).observe(canvas);
  theme.addEventListener("change", refresh);
  reduce.addEventListener("change", refresh);
  document.addEventListener("visibilitychange", refresh);
})();
