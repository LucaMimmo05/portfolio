"use client";

import { useEffect, useRef } from "react";
import { LM } from "@/components/icons";

const EASE = "cubic-bezier(.2,.75,.2,1)";

/** Opening, only when the site is first loaded on the homepage: the small logo fills, flies to its place and the light comes on. */
export default function Opening() {
  const load = useRef<HTMLDivElement>(null);
  const number = useRef<HTMLParagraphElement>(null);
  const fly = useRef<SVGSVGElement>(null);
  const fill = useRef<SVGPathElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("wait")) return;
    const flying = fly.current!;
    const filling = fill.current!;
    const count = number.current!;
    const $ = <T extends Element>(s: string) => document.querySelector<T>(s);
    const $$ = (s: string) => [...document.querySelectorAll<HTMLElement>(s)];
    if (!location.hash) window.scrollTo({ top: 0, behavior: "instant" });

    let frame = 0;
    let over = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const place = () => {
      const w = innerWidth < 900 ? 104 : 132;
      const h = (w * 8) / 15.6;
      flying.style.cssText = `left:${(innerWidth - w) / 2}px;top:${(innerHeight - h) / 2}px;width:${w}px;height:${h}px;transform-origin:0 0`;
    };

    const waiting = [
      document.fonts.ready,
      ...$$(".obj img").map((m) => ((m as HTMLImageElement).complete ? null : new Promise((ok) => (m.onload = m.onerror = ok)))),
    ];
    let ready = 0;
    waiting.forEach((w) => Promise.resolve(w).then(() => ready++));

    const finish = () => {
      if (over) return;
      over = true;
      place();
      filling.style.clipPath = "none";
      count.animate({ opacity: [1, 0] }, { duration: 250, fill: "forwards" });
      load.current!.animate({ opacity: [1, 0] }, { duration: 800, delay: 120, easing: "ease-out", fill: "forwards" });
      const a = flying.getBoundingClientRect();
      const b = $("header .logo svg")!.getBoundingClientRect();
      flying.animate(
        { transform: ["none", `translate(${b.left - a.left}px,${b.top - a.top}px) scale(${b.width / a.width})`] },
        { duration: 950, easing: "cubic-bezier(.75,0,.15,1)", fill: "forwards" },
      );
      filling.animate({ fill: ["#5f8dfa", "#fff"] }, { duration: 950, fill: "forwards" });
      $(".sfondo")?.animate({ opacity: [0, 1] }, { duration: 1900, delay: 150, easing: "cubic-bezier(.3,0,.2,1)", fill: "backwards" });
      $$(".hero .ln>span").forEach((x, i) =>
        x.animate({ transform: ["translateY(108%)", "none"] }, { duration: 1000, delay: 650 + i * 110, easing: EASE, fill: "backwards" }),
      );
      // The sentence opens up and makes room for the objects
      $$(".hero .in").forEach((x, i) => {
        const c = getComputedStyle(x);
        x.animate(
          { width: ["0px", c.width], marginInline: ["0px", c.marginLeft], scale: [0, 1], opacity: [0, 1] },
          { duration: 900, delay: 1150 + i * 170, easing: EASE, fill: "backwards" },
        );
      });
      [$(".foot>div"), $(".isl"), $(".mb")].forEach((x, i) =>
        x?.animate(
          { opacity: [0, 1], transform: [`translateY(${i ? -16 : 24}px)`, "none"] },
          { duration: 800, delay: 900, easing: EASE, fill: "backwards" },
        ),
      );
      timers.push(setTimeout(() => root.classList.remove("wait"), 1100));
    };

    const start = performance.now();
    let before = start;
    let p = 0;
    const step = (now: number) => {
      if (over) return;
      const dt = Math.min(0.1, (now - before) / 1000);
      before = now;
      place();
      p = Math.min(now - start > 4500 ? 1 : ready / waiting.length, p + dt * (p > 0.8 ? 0.42 : 0.62));
      filling.style.clipPath = `inset(${(1 - p) * 100}% 0 0 0)`;
      count.textContent = String(Math.round(p * 100));
      if (p >= 1) timers.push(setTimeout(finish, 180));
      else frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    timers.push(setTimeout(finish, 7000));

    return () => {
      over = true;
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
    };
  }, []);

  // Leaving the homepage before the end must not leave the cover on
  useEffect(() => {
    const onLeave = () => document.documentElement.classList.remove("wait");
    window.addEventListener("popstate", onLeave);
    return () => window.removeEventListener("popstate", onLeave);
  }, []);

  return (
    <>
      <div id="load" ref={load} aria-hidden="true">
        <p className="n" ref={number}>
          0
        </p>
      </div>
      <svg id="fly" ref={fly} viewBox="0 0 15.6 8" aria-hidden="true">
        <path d={LM} style={{ fill: "var(--sf)" }} />
        <path d={LM} ref={fill} style={{ fill: "var(--l2)", clipPath: "inset(100% 0 0 0)" }} />
      </svg>
    </>
  );
}
