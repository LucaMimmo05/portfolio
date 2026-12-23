"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { prefersStill } from "@/lib/motion";
import { useTexts } from "@/lib/lang";

const css = (vars: Record<string, string | number>) => vars as React.CSSProperties;
const many = (n: number) => Array.from({ length: n }, (_, i) => i);

/** The three levels of an application; a signal travels from the interface to the database and back. */
export default function About() {
  const t = useTexts().about;
  const list = useRef<HTMLUListElement>(null);
  const [running, setRunning] = useState(false);

  const travel = useCallback(() => {
    if (!prefersStill()) setRunning(true);
  }, []);
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setRunning(false), 3800);
    return () => clearTimeout(timer);
  }, [running]);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        travel();
      },
      { threshold: 0.5 },
    );
    io.observe(list.current!);
    return () => io.disconnect();
  }, [travel]);

  return (
    <section className="about" aria-labelledby="about-title" data-liquid="#143aab">
      <h2 className="big2" id="about-title">
        {t.title}
      </h2>
      <div className="in2">
        <p>{t.p1}</p>
        <p>{t.p2}</p>
      </div>
      <ul ref={list} className={running ? "lv go" : "lv"} onPointerEnter={(e) => e.pointerType === "mouse" && travel()}>
        <li>
          <div className="vz" aria-hidden="true">
            <div className="wn">
              {many(5).map((i) => (
                <i key={i} style={css({ "--k": 4 - i })} />
              ))}
            </div>
          </div>
          <h3>{t.ui.title}</h3>
          <p>{t.ui.body}</p>
        </li>
        <li>
          <div className="vz" aria-hidden="true">
            <div className="ep">
              {many(48).map((i) => (
                <i key={i} style={css({ "--k": i })} />
              ))}
            </div>
          </div>
          <h3>{t.api.title}</h3>
          <p>{t.api.body}</p>
        </li>
        <li>
          <div className="vz" aria-hidden="true">
            <div className="db">
              {[82, 58, 94, 66, 76].map((width, i) => (
                <i key={i} style={css({ "--k2": i })}>
                  <b style={css({ "--k": `${width}%` })} />
                </i>
              ))}
            </div>
          </div>
          <h3>{t.data.title}</h3>
          <p>{t.data.body}</p>
        </li>
      </ul>
    </section>
  );
}
