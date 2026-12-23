"use client";

import { useEffect, useRef, useState } from "react";
import { TechIcon } from "@/components/icons";
import { prefersStill } from "@/lib/motion";
import { useTexts } from "@/lib/lang";
import type { Texts } from "@/lib/texts";

const WIDE = "(min-width:901px)";

/**
 * Wide screens: names on the left, the panel on the right shows the chosen one (hover, focus or click).
 * Narrow screens: cards that open with a tap, each on its own so the page doesn't jump.
 */
export default function Experience() {
  const t = useTexts().experience;
  const [current, setCurrent] = useState(0);
  const [opened, setOpened] = useState<readonly number[]>([0]);
  const [wide, setWide] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const query = matchMedia(WIDE);
    const sync = () => setWide(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => {
      query.removeEventListener("change", sync);
      clearTimeout(timer.current);
    };
  }, []);

  const toggle = (i: number, button: HTMLElement) => {
    const panel = button.nextElementSibling as HTMLElement;
    const from = panel.offsetHeight;
    setOpened((all) => (all.includes(i) ? all.filter((n) => n !== i) : [...all, i]));
    if (prefersStill()) return;
    requestAnimationFrame(() => {
      panel.getAnimations().forEach((a) => a.id === "height" && a.cancel());
      panel.animate({ height: [`${from}px`, `${panel.offsetHeight}px`] }, { id: "height", duration: 500, easing: "cubic-bezier(.32,.72,0,1)" });
    });
  };

  const item = (entry: (Texts["experience"]["work"] | Texts["experience"]["edu"])[number], i: number) => {
    const open = opened.includes(i);
    return (
      <li key={entry.name} className={[current === i && "on", open && "ap"].filter(Boolean).join(" ") || undefined}>
        <button
          type="button"
          aria-controls={`experience-${i}`}
          aria-expanded={wide ? current === i : open}
          onClick={(e) => (matchMedia(WIDE).matches ? setCurrent(i) : toggle(i, e.currentTarget))}
          onFocus={() => matchMedia(WIDE).matches && setCurrent(i)}
          onPointerEnter={(e) => {
            if (e.pointerType !== "mouse" || !matchMedia(WIDE).matches) return;
            // A short wait, so the mouse can cross the names on its way to the panel
            clearTimeout(timer.current);
            timer.current = setTimeout(() => setCurrent(i), 140);
          }}
          onPointerLeave={() => clearTimeout(timer.current)}
        >
          {entry.name}
          <small>{entry.period}</small>
          <i aria-hidden="true" />
        </button>
        <div className="d" id={`experience-${i}`}>
          <span className="w">{entry.period}</span>
          <b>{entry.role}</b>
          <p className="t">{entry.text}</p>
          {entry.tags.length > 0 && (
            <ul>
              {entry.tags.map((tag) => (
                <li key={tag}>
                  <TechIcon name={tag} />
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </div>
      </li>
    );
  };

  return (
    <section id="experience" data-liquid="#143aab">
      <h2 className="big2">{t.title}</h2>
      <div className="xp">
        <h3>{t.jobs}</h3>
        <ol>{t.work.map(item)}</ol>
        <h3>{t.studies}</h3>
        <ol>{t.edu.map((e, i) => item(e, i + t.work.length))}</ol>
      </div>
    </section>
  );
}
