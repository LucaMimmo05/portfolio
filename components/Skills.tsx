"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { icons } from "@/data/icons";
import { skills } from "@/data/skills";
import { prefersStill } from "@/lib/motion";
import { useTexts } from "@/lib/lang";
import { techName } from "@/lib/texts";

/** Wall of logos; a filter brings the chosen group to the front. A tile lights up only under the mouse. */
export default function Skills() {
  const texts = useTexts();
  const t = texts.skills;
  const [group, setGroup] = useState(0);
  const [lit, setLit] = useState<string | null>(null);
  const filters = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLElement>(null);
  const wall = useRef<HTMLUListElement>(null);
  const places = useRef(new Map<Element, [x: number, y: number]>());

  const hit = (s: (typeof skills)[number]) => !group || s.group === group;
  const ordered = [...skills.filter(hit), ...skills.filter((s) => !hit(s))];

  const choose = (n: number) => {
    // Where every tile is now, so it can travel from there to its new place
    places.current = new Map([...wall.current!.children].map((el) => [el, [(el as HTMLElement).offsetLeft, (el as HTMLElement).offsetTop]]));
    setLit(null);
    setGroup(n);
  };

  useLayoutEffect(() => {
    const row = filters.current!;
    const mark = pill.current!;
    const place = () => {
      const b = row.querySelector<HTMLElement>("[aria-pressed=true]")!;
      mark.style.width = `${b.offsetWidth}px`;
      mark.style.transform = `translateX(${b.offsetLeft}px)`;
    };
    place();
    const resize = new ResizeObserver(place);
    resize.observe(row);
    if (!prefersStill())
      for (const [el, [x, y]] of places.current) {
        const dx = x - (el as HTMLElement).offsetLeft;
        const dy = y - (el as HTMLElement).offsetTop;
        if (dx || dy) el.animate({ transform: [`translate(${dx}px,${dy}px)`, "none"] }, { duration: 750, easing: "cubic-bezier(.3,.8,.2,1)" });
      }
    places.current.clear();
    return () => resize.disconnect();
  }, [group]);

  // First time on screen: the tiles rise in a wave and the logos draw themselves
  useEffect(() => {
    if (prefersStill()) return;
    const el = wall.current!;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        [...el.children].forEach((tile, k) => {
          const delay = ((k % 5) + Math.floor(k / 5)) * 85;
          tile.animate(
            { opacity: [0, 1], transform: ["translateY(26px)", "none"] },
            { duration: 650, delay, easing: "cubic-bezier(.2,.75,.2,1)", fill: "backwards" },
          );
          const svg = tile.querySelector("svg")!;
          svg.style.animation = `first 1.5s ${delay + 120}ms cubic-bezier(.75,0,.15,1) backwards`;
          timers.push(setTimeout(() => (svg.style.animation = ""), delay + 1700));
        });
      },
      { rootMargin: "0px 0px -7% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <section id="skills" data-liquid={group ? "#0f2465" : "#143aab"}>
      <div className="hd">
        <h2 className="big2">{t.title}</h2>
        <div className="fl" ref={filters} role="group" aria-label={t.filter}>
          <i ref={pill} aria-hidden="true" />
          {t.groups.map((name, n) => (
            <button key={name} type="button" aria-pressed={n === group} onClick={() => choose(n)}>
              {name}
            </button>
          ))}
        </div>
      </div>
      <ul className={group ? "tk sel" : "tk"} ref={wall}>
        {ordered.map((s) => (
          <li
            key={s.name}
            data-g={s.group}
            className={[!hit(s) && "off", lit === s.name && "lit"].filter(Boolean).join(" ") || undefined}
            onPointerEnter={(e) => e.pointerType === "mouse" && hit(s) && setLit(s.name)}
            onPointerLeave={() => setLit(null)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path pathLength="1" d={icons[s.name]} />
            </svg>
            <b>{techName(texts, s.name)}</b>
            <span>{s.where}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
