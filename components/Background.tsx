"use client";

import { useEffect, useRef } from "react";
import { createBackground } from "@/lib/liquid";
import { prefersStill } from "@/lib/motion";

/**
 * The one liquid ground behind every page, plus the two page-wide behaviours that go with it:
 * the bar that knows when the page is at the top, and buttons filling from where the pointer enters.
 */
export default function Background() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const still = prefersStill();
    const liquid = createBackground(ref.current!, still);
    if (still) {
      window.addEventListener("scroll", liquid.now, { passive: true });
      // Without the running animation, redraw when the page or a section's colour changes
      const watch = new MutationObserver(liquid.now);
      watch.observe(document.body, { subtree: true, childList: true, attributeFilter: ["data-liquid"] });
      return () => {
        window.removeEventListener("scroll", liquid.now);
        watch.disconnect();
        liquid.stop();
      };
    }
    let frame = requestAnimationFrame(function loop(now) {
      frame = requestAnimationFrame(loop);
      // Covered by the open menu: rest
      if (!document.documentElement.classList.contains("menu")) liquid.step(now);
    });
    window.addEventListener("pointermove", liquid.push, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", liquid.push);
      liquid.stop();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => document.documentElement.classList.toggle("top", window.scrollY < 40);
    const onPointer = (e: PointerEvent) => {
      const b = e.target instanceof Element ? e.target.closest<HTMLElement>(".btn") : null;
      if (!b || b.contains(e.relatedTarget as Node | null)) return;
      const r = b.getBoundingClientRect();
      b.style.setProperty("--bx", `${e.clientX - r.left}px`);
      b.style.setProperty("--by", `${e.clientY - r.top}px`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerover", onPointer);
    window.addEventListener("pointerout", onPointer);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerover", onPointer);
      window.removeEventListener("pointerout", onPointer);
    };
  }, []);

  return <canvas ref={ref} className="sfondo" aria-hidden="true" />;
}
