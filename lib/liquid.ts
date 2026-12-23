/**
 * The liquid colour, drawn on small canvases that CSS scales up, so it needs no WebGL.
 * `createBackground` is the one fixed ground behind every page, `createName` the colour inside the name in the footer.
 */
type Rgb = readonly [number, number, number];
/** A colour plus how much of it stays flat: 0 is all liquid, 1 is a solid colour. */
type Stop = readonly [number, number, number, number];

export const hexToRgb = (h: string): Rgb => [
  parseInt(h.slice(1, 3), 16),
  parseInt(h.slice(3, 5), 16),
  parseInt(h.slice(5, 7), 16),
];

const NIGHT = hexToRgb("#0a0d14");
const FRAME_MS = 30;

const NOISE = typeof window === "undefined" ? new Float32Array(0) : Float32Array.from({ length: 4096 }, () => Math.random());

/** Seconds of movement since the page opened, starting from an already mixed state. */
const time = (now: number, speed: number, still: boolean) => (still ? 40 : 40 + ((now + 4e4) / 1000) * speed);

/** Smooth value noise on a repeating 64x64 table. */
function noise(x: number, y: number) {
  const i = Math.floor(x);
  const j = Math.floor(y);
  let a = x - i;
  let b = y - j;
  a = a * a * a * (a * (a * 6 - 15) + 10);
  b = b * b * b * (b * (b * 6 - 15) + 10);
  const p = (j & 63) << 6;
  const q = ((j + 1) & 63) << 6;
  const k = i & 63;
  const l = (i + 1) & 63;
  const top = NOISE[p | k] + (NOISE[p | l] - NOISE[p | k]) * a;
  const bottom = NOISE[q | k] + (NOISE[q | l] - NOISE[q | k]) * a;
  return top + (bottom - top) * b;
}

const twoNoises = (x: number, y: number) => noise(x, y) * 0.68 + noise(x * 1.9 + 7.3, y * 1.9 + 7.3) * 0.32;

function smoothstep(a: number, b: number, v: number) {
  v = (v - a) / (b - a);
  v = v < 0 ? 0 : v > 1 ? 1 : v;
  return v * v * (3 - 2 * v);
}

/**
 * Draws the ground on a grid of about 6000 points. Every row takes the colour of the section in front of it,
 * read from `data-liquid` ("#rrggbb", or "black" for the footer), and between sections the colours mix.
 */
export function createBackground(canvas: HTMLCanvasElement, still: boolean) {
  const ctx = canvas.getContext("2d", { alpha: false })!;
  let w = 0;
  let h = 0;
  let image: ImageData | undefined;
  let pushX = new Float32Array(0);
  let pushY = new Float32Array(0);
  let glow = new Float32Array(0);
  let rows = new Float32Array(0);
  let lastX: number | undefined;
  let lastY = 0;
  let last = 0;
  // Colour each section is showing now: changing project fades it instead of jumping
  const shown = new Map<Element, Stop>();

  function colourRows(blend: number, height: number) {
    const points: [y: number, stop: Stop][] = [];
    const sections = document.querySelectorAll<HTMLElement>("[data-liquid]");
    for (const el of shown.keys()) if (!el.isConnected) shown.delete(el);
    sections.forEach((el) => {
      const value = el.dataset.liquid!;
      const target: Stop = value === "black" ? [0, 0, 0, 1] : [...hexToRgb(value), 0];
      const before = shown.get(el) ?? target;
      const stop = target.map((v, n) => before[n] + (v - before[n]) * blend) as unknown as Stop;
      shown.set(el, stop);
      const r = el.getBoundingClientRect();
      const inset = Math.min(r.height * 0.36, height * 0.32);
      if (value === "black") points.push([r.top, stop]);
      else points.push([r.top + inset, stop], [r.bottom - inset, stop]);
    });
    if (!points.length) points.push([0, [...hexToRgb("#0f225e"), 0]]);
    for (let j = 0, k = 0; j < h; j++) {
      const y = ((j + 0.5) / h) * height;
      while (k < points.length - 1 && points[k + 1][0] < y) k++;
      const [y0, a] = points[k];
      const [y1, b] = points[Math.min(k + 1, points.length - 1)];
      const z = y <= y0 || k === points.length - 1 ? 0 : smoothstep(y0, y1, y);
      for (let n = 0; n < 4; n++) rows[j * 4 + n] = a[n] + (b[n] - a[n]) * z;
    }
  }

  function draw(now: number, blend: number) {
    const height = canvas.clientHeight;
    if (!image || !height) return;
    colourRows(blend, height);
    const t = time(now, 0.45, still);
    const scroll = still ? 0 : (window.scrollY / height) * 0.18;
    const d = image.data;
    for (let j = 0, k = 0, q = 0; j < h; j++) {
      const r = rows[j * 4] - NIGHT[0];
      const g = rows[j * 4 + 1] - NIGHT[1];
      const b = rows[j * 4 + 2] - NIGHT[2];
      const flat = rows[j * 4 + 3];
      for (let i = 0; i < w; i++, k++, q += 4) {
        const x = i / h - pushX[k];
        const y = j / h - pushY[k] + scroll;
        const a1 = twoNoises(x * 1.25 + t * 0.045, y * 1.25 + t * 0.03);
        const a2 = twoNoises(x * 1.25 + 5.2 - t * 0.035, y * 1.25 + 1.3 + t * 0.04);
        const f = smoothstep(0.24, 0.88, twoNoises(x * 1.1 + a1 * 1.9 - t * 0.02, y * 1.1 + a2 * 1.9 + t * 0.025));
        const s = smoothstep(0.5, 1, f) * 0.3;
        const light = (1 - Math.exp(-glow[k])) * (0.55 + 0.45 * f);
        let v = Math.min(1, (f + 0.93 * s + 0.4 * light) * 0.78) * 0.42;
        v = flat + (1 - flat) * v;
        d[q] = NIGHT[0] + r * v;
        d[q + 1] = NIGHT[1] + g * v;
        d[q + 2] = NIGHT[2] + b * v;
        d[q + 3] = 255;
      }
    }
    ctx.putImageData(image, 0, 0);
  }

  const resize = new ResizeObserver(() => {
    const W = canvas.clientWidth;
    const H = canvas.clientHeight;
    if (!W || !H) return;
    const k = Math.sqrt(6000 / (W * H));
    const nw = Math.max(2, Math.round(W * k));
    const nh = Math.max(2, Math.round(H * k));
    if (nw !== w || nh !== h || !image) {
      w = canvas.width = nw;
      h = canvas.height = nh;
      image = ctx.createImageData(w, h);
      pushX = new Float32Array(w * h);
      pushY = new Float32Array(w * h);
      glow = new Float32Array(w * h);
      rows = new Float32Array(h * 4);
    }
    draw(performance.now(), 1);
  });
  resize.observe(canvas);

  return {
    /** The pointer nudges the colour around it. */
    push(e: PointerEvent) {
      if (!image) return;
      const x = e.clientX / canvas.clientHeight;
      const y = e.clientY / canvas.clientHeight;
      if (lastX === undefined) {
        lastX = x;
        lastY = y;
        return;
      }
      const dx = x - lastX;
      const dy = y - lastY;
      const l = Math.hypot(dx, dy);
      if (l < 0.006) return;
      lastX = x;
      lastY = y;
      const q = Math.min(0.035, l * 0.35) / l;
      const R = 0.34;
      for (let j = Math.max(0, Math.floor((y - R) * h)); j < Math.min(h, (y + R) * h); j++)
        for (let i = Math.max(0, Math.floor((x - R) * h)); i < Math.min(w, (x + R) * h); i++) {
          const a = i / h - x;
          const b = j / h - y;
          const e2 = Math.exp(-(a * a + b * b) * 38);
          const k = j * w + i;
          pushX[k] = Math.max(-0.3, Math.min(0.3, pushX[k] + dx * q * e2));
          pushY[k] = Math.max(-0.3, Math.min(0.3, pushY[k] + dy * q * e2));
          glow[k] = Math.min(1, glow[k] + e2 * Math.min(0.3, l * 4));
        }
    },
    /** One animation frame, about 30 a second. */
    step(now: number) {
      const dt = now - last;
      if (!image || dt < FRAME_MS) return;
      const s = Math.min(0.1, dt / 1000);
      const k = Math.exp(-s * 1.1);
      last = now;
      for (let i = 0; i < pushX.length; i++) {
        pushX[i] *= k;
        pushY[i] *= k;
        glow[i] *= k;
      }
      draw(now, 1 - Math.exp(-s * 6));
    },
    /** Redraws at once, for people who asked for less motion. */
    now: () => draw(performance.now(), 1),
    stop: () => resize.disconnect(),
  };
}

const NAME_ROWS = 18;
const NAME_COLOURS: readonly (readonly [at: number, colour: Rgb])[] = [
  [0, hexToRgb("#1230a0")],
  [0.42, hexToRgb("#1a4fe8")],
  [0.76, hexToRgb("#6f9bff")],
  [1, hexToRgb("#e6eeff")],
];

/**
 * The colour inside the footer name: white letters on black, with this canvas multiplied over them,
 * so it only shows in the text. The mouse lightens it where it passes.
 */
export function createName(box: HTMLElement, canvas: HTMLCanvasElement, still: boolean) {
  const ctx = canvas.getContext("2d", { alpha: false })!;
  let w = 0;
  let image: ImageData | undefined;
  let running = false;
  let last = 0;
  let frame = 0;
  let mx = 0;
  let my = 0;
  let light = 0;
  let lightTarget = 0;

  const table = Float32Array.from({ length: 768 }, (_, i) => {
    const v = Math.floor(i / 3) / 255;
    const k = v < NAME_COLOURS[1][0] ? 0 : v < NAME_COLOURS[2][0] ? 1 : 2;
    const [p, a] = NAME_COLOURS[k];
    const [q, b] = NAME_COLOURS[k + 1];
    return a[i % 3] + (b[i % 3] - a[i % 3]) * ((v - p) / (q - p));
  });

  function draw(now: number) {
    if (!image) return;
    const t = time(now, 0.6, still);
    const d = image.data;
    for (let j = 0, q = 0; j < NAME_ROWS; j++)
      for (let i = 0; i < w; i++, q += 4) {
        const x = i / NAME_ROWS;
        const y = j / NAME_ROWS;
        const a = twoNoises(x * 0.62 + t * 0.05, y * 0.8 + t * 0.04);
        const b = twoNoises(x * 0.62 + 5.2 - t * 0.04, y * 0.8 + 1.3 + t * 0.05);
        let v = smoothstep(0.26, 0.86, twoNoises(x * 0.85 + a * 2.1 - t * 0.03, y * 0.62 + b * 2.1 + t * 0.03)) * 0.9;
        if (light > 0.01) v += (1 - v) * 0.75 * light * Math.exp(-((x - mx) ** 2 + (y - my) ** 2) * 3.2);
        const n = Math.floor(v * 255) * 3;
        d[q] = table[n];
        d[q + 1] = table[n + 1];
        d[q + 2] = table[n + 2];
        d[q + 3] = 255;
      }
    ctx.putImageData(image, 0, 0);
  }

  function step(now: number) {
    if (!running) return;
    frame = requestAnimationFrame(step);
    if (now - last < FRAME_MS || document.documentElement.classList.contains("menu")) return;
    const s = Math.min(0.1, (now - last) / 1000);
    last = now;
    light += (lightTarget - light) * (1 - Math.exp(-s * (lightTarget ? 7 : 2.2)));
    draw(now);
  }

  const resize = new ResizeObserver(() => {
    if (!box.clientWidth || !box.clientHeight) return;
    canvas.height = NAME_ROWS;
    w = canvas.width = Math.max(2, Math.round((NAME_ROWS * box.clientWidth) / box.clientHeight));
    image = ctx.createImageData(w, NAME_ROWS);
    draw(performance.now());
  });
  resize.observe(box);

  return {
    /** Runs only while the name is on screen. */
    run(on: boolean) {
      if (still || on === running) return;
      running = on;
      if (on) frame = requestAnimationFrame(step);
      else cancelAnimationFrame(frame);
    },
    point(e: { pointerType: string; clientX: number; clientY: number }) {
      if (still || e.pointerType !== "mouse") return;
      const r = box.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.height;
      my = (e.clientY - r.top) / r.height;
      lightTarget = 1;
    },
    leave() {
      lightTarget = 0;
    },
    stop() {
      running = false;
      cancelAnimationFrame(frame);
      resize.disconnect();
    },
  };
}
