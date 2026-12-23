"use client";

import { useEffect } from "react";
import { prefersStill } from "@/lib/motion";

/** Raises the elements matching `selector` the first time they enter the screen. Without JavaScript they are simply there. */
export default function Reveal({ selector }: { selector: string }) {
  useEffect(() => {
    if (prefersStill()) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          e.target.animate(
            { transform: ["translateY(36px)", "none"], opacity: [0.2, 1] },
            { duration: 800, easing: "cubic-bezier(.2,.75,.2,1)" },
          );
        }),
      { rootMargin: "0px 0px -6% 0px" },
    );
    document.querySelectorAll(selector).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [selector]);
  return null;
}
