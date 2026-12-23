"use client";

import { useEffect, useRef } from "react";
import { prefersStill } from "@/lib/motion";

const FRAMES = 32;
const REST = 16;
const src = (i: number) => `/img/stack/${String(i).padStart(2, "0")}.webp`;

/** Object rendered in Blender: 32 steps of rotation blended into each other. It follows the mouse and rests when idle. */
export default function HeroStack() {
  const box = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersStill()) return;
    const el = box.current!;
    const canvas = el.querySelector("canvas")!;
    const ctx = canvas.getContext("2d")!;
    let stopped = false;
    let raf = 0;
    let resizeTimer: ReturnType<typeof setTimeout>;
    let resize: ResizeObserver | undefined;
    let bitmaps: ImageBitmap[] | undefined;
    let mouseX = 0;
    let mouseAt = -Infinity;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouseX = e.clientX;
      mouseAt = performance.now();
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    (async () => {
      const images = await Promise.all(
        Array.from({ length: FRAMES }, async (_, i) => {
          const m = new Image();
          m.src = src(i);
          await m.decode();
          return m;
        }),
      );
      let size = 0;
      let at = REST;
      let drawn = -1;
      let before = performance.now();
      // The frames get exactly the screen's pixels: resized once, again only if the window or zoom changes
      const fit = async () => {
        const w = Math.min(480, Math.round(el.clientWidth * devicePixelRatio));
        if (!w || w === size) return;
        const next = await Promise.all(images.map((m) => createImageBitmap(m, { resizeWidth: w, resizeHeight: w, resizeQuality: "high" })));
        if (stopped) return next.forEach((b) => b.close());
        bitmaps?.forEach((b) => b.close());
        bitmaps = next;
        size = canvas.width = canvas.height = w;
        drawn = -1;
      };
      await fit();
      if (stopped) return;
      resize = new ResizeObserver(() => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(fit, 250);
      });
      resize.observe(el);

      const step = (now: number) => {
        raf = requestAnimationFrame(step);
        const dt = Math.min(0.05, (now - before) / 1000);
        before = now;
        const r = el.getBoundingClientRect();
        if (!bitmaps || r.bottom < 0 || r.top > innerHeight) return;
        // Always stops on a whole frame, so there are no double edges at rest
        const wanted = now - mouseAt < 3500 ? (mouseX / innerWidth) * (FRAMES - 1) : at;
        const target = Math.max(0, Math.min(FRAMES - 1, Math.round(wanted)));
        at += (target - at) * (1 - Math.exp(-dt * 2));
        if (Math.abs(target - at) < 0.02) at = target;
        if (at === drawn) return;
        drawn = at;
        const a = Math.floor(at);
        const mix = at - a;
        ctx.globalCompositeOperation = "copy";
        ctx.globalAlpha = 1 - mix;
        ctx.drawImage(bitmaps[a], 0, 0);
        if (mix > 0 && a + 1 < FRAMES) {
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = mix;
          ctx.drawImage(bitmaps[a + 1], 0, 0);
        }
      };
      step(before);
      el.classList.add("go");
    })().catch(() => {
      // The still image stays in place
    });

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      resize?.disconnect();
      window.removeEventListener("pointermove", onMove);
      el.classList.remove("go");
      bitmaps?.forEach((b) => b.close());
    };
  }, []);

  return (
    <span ref={box} className="in obj" aria-hidden="true">
      <span>
        <img src={src(REST)} width="480" height="480" alt="" />
        <canvas />
      </span>
    </span>
  );
}
