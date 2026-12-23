"use client";

import { useEffect, useRef, useState, ViewTransition } from "react";
import Link from "next/link";
import { Arrow } from "@/components/icons";
import { linkLabel, projects } from "@/data/projects";
import { carousel, prefersStill } from "@/lib/motion";
import { casePath } from "@/lib/site";
import { useLang, useTexts } from "@/lib/lang";

const N = projects.length;
/** Place of project i when `at` is in the middle: -1 left, 0 centre, 1 right. */
const offset = (i: number, at: number) => ((i - at + N + 1) % N) - 1;

/** Carousel: one project in the middle, the other two behind it. The background takes the project's colour. */
export default function Projects() {
  const lang = useLang();
  const texts = useTexts();
  const t = texts.work;
  const [{ at, before }, setShown] = useState(() => ({ at: carousel.at, before: carousel.at }));
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLAnchorElement | null)[]>([]);
  const drag = useRef<{ from: number | null; dx: number; moved: boolean }>({ from: null, dx: 0, moved: false });
  const p = projects[at];

  const go = (n: number) => {
    const next = (n + N) % N;
    if (next !== at) setShown({ at: next, before: at });
    // If the section is halfway up the screen, using it brings it back whole
    const el = section.current!;
    if (Math.abs(el.getBoundingClientRect().top) > 4) el.scrollIntoView();
  };

  useEffect(() => {
    carousel.at = at;
    if (at === before || prefersStill()) return;
    const from = offset(at, before) * 48;
    [...heading.current!.children].forEach((x, i) =>
      x.animate(
        { opacity: [0, 1], transform: [`translateX(${from}px)`, "none"] },
        { duration: 700, delay: i * 70, easing: "cubic-bezier(.32,.72,0,1)", fill: "backwards" },
      ),
    );
  }, [at, before]);

  // Dragging goes on outside the stage, so it listens to the whole window
  const latestGo = useRef(go);
  useEffect(() => {
    latestGo.current = go;
  });
  useEffect(() => {
    const d = drag.current;
    const el = stage.current!;
    const move = (e: PointerEvent) => {
      if (d.from === null) return;
      d.dx = e.clientX - d.from;
      if (!d.moved && Math.abs(d.dx) > 8) {
        d.moved = true;
        el.classList.add("drag");
      }
      if (d.moved) el.style.setProperty("--dx", `${d.dx * 0.6}px`);
    };
    const drop = (e: PointerEvent) => {
      if (d.from === null) return;
      d.from = null;
      el.classList.remove("drag");
      el.style.setProperty("--dx", "0px");
      if (d.moved && e.type === "pointerup" && Math.abs(d.dx) > 48) latestGo.current(carousel.at + (d.dx < 0 ? 1 : -1));
      // The click that ends a drag must not open the project
      setTimeout(() => (d.moved = false));
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", drop);
    window.addEventListener("pointercancel", drop);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", drop);
      window.removeEventListener("pointercancel", drop);
    };
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const step = e.key === "ArrowRight" ? 1 : -1;
    const onCard = cards.current.includes(document.activeElement as HTMLAnchorElement);
    go(at + step);
    if (onCard) cards.current[(at + step + N) % N]?.focus({ preventScroll: true });
  };

  return (
    <section
      id="work"
      ref={section}
      data-liquid={p.tint[0]}
      style={{ "--ca": p.tint[0], "--cb": p.tint[1] } as React.CSSProperties}
      onKeyDown={onKeyDown}
    >
      <h2>{t.label}</h2>
      <div className="pn" ref={heading} aria-live="polite">
        <h3>{p.title}</h3>
        <p>{texts.projects[p.key].short}</p>
      </div>
      <div
        className="prs"
        ref={stage}
        onPointerDown={(e) => {
          if (e.button) return;
          drag.current = Object.assign(drag.current, { from: e.clientX, dx: 0, moved: false });
        }}
      >
        {projects.map((q, i) => {
          const o = offset(i, at);
          const far = Math.abs(o - offset(i, before)) > 1;
          return (
            <ViewTransition key={q.slug} name={`screen-${q.slug}`} share="morph" default="none">
              <Link
                ref={(el) => {
                  cards.current[i] = el;
                }}
                className={far ? "pr far" : "pr"}
                href={casePath(lang, q.slug)}
                data-o={o}
                tabIndex={o ? -1 : 0}
                draggable={false}
                aria-label={`${o ? t.show : t.cta} ${q.title}`}
                style={{ "--b": q.tint[1] } as React.CSSProperties}
                onClick={(e) => {
                  if (drag.current.moved) e.preventDefault();
                  else if (o) {
                    e.preventDefault();
                    go(i);
                  }
                }}
              >
                <picture>
                  <source media="(max-width:760px) and (orientation:portrait)" srcSet={`/img/f-${q.image}-m.webp`} />
                  <img
                    src={`/img/f-${q.image}.webp`}
                    srcSet={`/img/f-${q.image}-s.webp 1200w, /img/f-${q.image}.webp 2400w, /img/f-${q.image}-l.webp 3600w`}
                    sizes="min(64vw,1180px)"
                    width="2400"
                    height="1500"
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    alt=""
                  />
                </picture>
                <img className="b" src={`/img/f-${q.image}-b.webp`} width="1200" height="1231" alt="" loading="lazy" decoding="async" draggable={false} />
              </Link>
            </ViewTransition>
          );
        })}
      </div>
      <div className="pc">
        <div className="ar">
          <button className="btn o pv" type="button" aria-label={t.prev} onClick={() => go(at - 1)}>
            <Arrow />
          </button>
          <div className="dots">
            {projects.map((q, i) => (
              <button key={q.slug} type="button" aria-label={q.title} aria-current={i === at} onClick={() => go(i)} />
            ))}
          </div>
          <button className="btn o nxt" type="button" aria-label={t.next} onClick={() => go(at + 1)}>
            <Arrow />
          </button>
        </div>
        <div className="row">
          <Link className="btn go" href={casePath(lang, p.slug)} aria-label={`${t.cta} ${p.title}`}>
            {t.cta}
          </Link>
          <a className="btn o site" href={p.links[0].href}>
            {linkLabel(texts, p, p.links[0].kind)}
          </a>
        </div>
      </div>
    </section>
  );
}
