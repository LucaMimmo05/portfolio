"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";
import { prefersStill } from "@/lib/motion";

/** Small stack of project screens inside the sentence: it turns once after the opening, then fans out under the mouse. */
export default function HeroWork({ label }: { label: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    if (prefersStill()) return;
    const el = ref.current!;
    let turns = 0;
    const timer = setInterval(() => {
      // During a page change the sentence may already be gone
      if (!el.isConnected) return;
      const r = el.getBoundingClientRect();
      const busy = document.hidden || r.bottom < 0 || el.matches(":hover,:focus-visible") || document.documentElement.classList.contains("wait");
      if (busy) return;
      setTurn(++turns);
      if (turns === 3) clearInterval(timer);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  return (
    <a ref={ref} className="in wk" href="#work" aria-label={label}>
      <span>
        {projects.map((p, i) => (
          <img key={p.slug} data-k={(i + turn * 2) % 3} src={`/img/h-${p.image}.webp`} width="480" height="283" alt="" />
        ))}
      </span>
    </a>
  );
}
