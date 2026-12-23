"use client";

import { useEffect, useRef } from "react";
import { createName } from "@/lib/liquid";
import { prefersStill } from "@/lib/motion";
import { site } from "@/lib/site";

/** The name across the whole footer, with the liquid colour inside the letters. */
export default function FooterName() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = box.current!;
    const still = prefersStill();
    const name = createName(el, canvas.current!, still);
    let risen = false;
    const io = new IntersectionObserver((entries) => {
      const visible = entries.at(-1)!.isIntersecting;
      name.run(visible);
      if (!visible || risen || still) return;
      risen = true;
      el.querySelectorAll("span").forEach((letter, i) =>
        letter.animate(
          { transform: ["translateY(110%)", "none"] },
          { duration: 1300, delay: i * 55, easing: "cubic-bezier(.32,.72,0,1)", fill: "backwards" },
        ),
      );
    });
    io.observe(el);
    el.addEventListener("pointermove", name.point);
    el.addEventListener("pointerleave", name.leave);
    return () => {
      io.disconnect();
      el.removeEventListener("pointermove", name.point);
      el.removeEventListener("pointerleave", name.leave);
      name.stop();
    };
  }, []);

  return (
    <div className="wm" ref={box} aria-hidden="true">
      <div>
        {[...site.name].map((letter, i) => (
          <span key={i}>{letter === " " ? "\u00a0" : letter}</span>
        ))}
      </div>
      <canvas ref={canvas} />
    </div>
  );
}
