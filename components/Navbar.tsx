"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LangSwitch from "@/components/LangSwitch";
import { Arrow, Logo } from "@/components/icons";
import { projects } from "@/data/projects";
import { casePath, localePath, neutralPath, sections, site, type Section } from "@/lib/site";
import { useLang, useTexts } from "@/lib/lang";

export default function Navbar() {
  const pathname = neutralPath(usePathname());
  const slug = pathname.startsWith("/work/") ? pathname.split("/")[2] : null;
  return projects.some((p) => p.slug === slug) ? <CaseBar slug={slug!} /> : <SiteBar onHome={pathname === "/"} />;
}

/** Bar of the case studies: the three projects in the middle, close on the right. */
function CaseBar({ slug }: { slug: string }) {
  const lang = useLang();
  const t = useTexts().nav;
  const current = projects.find((p) => p.slug === slug);
  return (
    <header className="cb" style={{ "--ca": current?.tint[0] } as React.CSSProperties}>
      <div>
        <Link className="logo" href={localePath(lang)} aria-label={t.logoHome}>
          <Logo />
        </Link>
        <nav className="pj" aria-label={t.caseStudies}>
          {projects.map((p) => (
            <Link key={p.slug} href={casePath(lang, p.slug)} aria-current={p.slug === slug ? "page" : undefined}>
              {p.title}
            </Link>
          ))}
        </nav>
        <div className="rt">
          <LangSwitch />
          <Link className="mb x" href={localePath(lang, "/#work")} aria-label={t.closeCase}>
            <span className="tx" aria-hidden="true">
              {t.close}
            </span>
            <span className="ic" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
}

function SiteBar({ onHome }: { onHome: boolean }) {
  const lang = useLang();
  const texts = useTexts();
  const t = texts.nav;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<Section | null>(null);
  const [hovered, setHovered] = useState<Section | null>(null);
  const [scrolledMenu, setScrolledMenu] = useState(false);
  const header = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const island = useRef<HTMLElement>(null);
  const pill = useRef<HTMLElement>(null);
  const wasOpen = useRef(false);
  const lit = hovered ?? active;

  // Section on screen
  useEffect(() => {
    if (!onHome) return;
    const sync = () => {
      let now: Section | null = null;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.45) now = id;
      }
      setActive(now);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, [onHome]);

  // A pill slides under the entry with the mouse on it, then goes back to the current section
  useLayoutEffect(() => {
    const p = pill.current!;
    const list = island.current!;
    const place = () => {
      const a = lit && list.querySelector<HTMLElement>(`[data-id="${lit}"]`);
      p.style.opacity = a ? "1" : "0";
      if (!a) return;
      p.style.width = `${a.offsetWidth}px`;
      p.style.transform = `translateX(${a.offsetLeft}px)`;
    };
    place();
    const resize = new ResizeObserver(place);
    resize.observe(list);
    return () => resize.disconnect();
  }, [lit]);

  /** Puts the circle's centre on the button; returns the radius that covers the screen from there. */
  const centre = useCallback(() => {
    // Empty for a moment while changing page with the menu open
    if (!button.current || !menu.current) return 0;
    const r = button.current.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    menu.current.style.setProperty("--ox", `${x}px`);
    menu.current.style.setProperty("--oy", `${y}px`);
    return Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 2;
  }, []);

  useLayoutEffect(() => {
    if (open === wasOpen.current) return;
    wasOpen.current = open;
    const root = document.documentElement;
    // The scrollbar goes away with the menu open: the bar keeps its place
    header.current!.style.right = open ? `${innerWidth - root.clientWidth}px` : "";
    root.style.overflow = open ? "hidden" : "";
    if (open) {
      menu.current!.style.setProperty("--rm", `${centre()}px`);
      menu.current!.scrollTop = 0;
    }
    root.classList.toggle("menu", open);
    document.querySelectorAll<HTMLElement>("main,footer").forEach((el) => (el.inert = open));
  }, [open, centre]);

  // While it opens or closes, the circle follows the button if the bar changes width
  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const follow = () => {
      centre();
      if (performance.now() - start < 1500) frame = requestAnimationFrame(follow);
    };
    follow();
    if (!open) return () => cancelAnimationFrame(frame);

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onResize = () => menu.current?.style.setProperty("--rm", `${centre()}px`);
    const focus = setTimeout(() => {
      if (!menu.current?.contains(document.activeElement)) menu.current?.querySelector<HTMLElement>(".big a")?.focus({ preventScroll: true });
    }, 350);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(focus);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, centre]);

  // Leaving for a case study from the open menu: give the page back its scroll
  useLayoutEffect(
    () => () => {
      const root = document.documentElement;
      root.classList.remove("menu");
      root.style.overflow = "";
      document.querySelectorAll<HTMLElement>("main,footer").forEach((el) => (el.inert = false));
    },
    [],
  );

  const close = () => setOpen(false);
  /** From the menu the page jumps to the section behind the closing circle. */
  const jump = (e: React.MouseEvent, id: Section) => {
    close();
    const el = document.getElementById(id);
    if (!el || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    window.history.replaceState(null, "", `#${id}`);
    // After the scroll lock is released
    requestAnimationFrame(() => el.scrollIntoView({ behavior: "instant" }));
  };

  return (
    <>
      <header ref={header}>
        <div className="bar">
          <Link className="logo" href={localePath(lang, onHome ? "/#top" : "/")} onClick={close} aria-label={t.logoTop}>
            <Logo />
          </Link>
          <nav ref={island} className="isl" aria-label={t.sections} onPointerLeave={() => setHovered(null)}>
            <i ref={pill} aria-hidden="true" />
            {sections.map((id) => (
              <Link
                key={id}
                href={localePath(lang, `/#${id}`)}
                data-id={id}
                className={lit === id ? "lit" : undefined}
                aria-current={active === id ? "true" : undefined}
                onPointerEnter={() => setHovered(id)}
                onFocus={() => setHovered(id)}
                onBlur={() => setHovered(null)}
              >
                {t[id]}
              </Link>
            ))}
          </nav>
          <div className="rt">
            <LangSwitch />
            <button
              ref={button}
              className="mb"
              type="button"
              aria-expanded={open}
              aria-controls="menu"
              aria-label={open ? t.closeMenu : t.openMenu}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="tx" aria-hidden="true">
                <span>
                  <b>{t.menu}</b>
                  <b>{t.close}</b>
                </span>
              </span>
              <span className="ic" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menu}
        id="menu"
        inert={!open}
        className={scrolledMenu ? "sc" : undefined}
        onScroll={(e) => setScrolledMenu(e.currentTarget.scrollTop > 8)}
      >
        <div className="fade" />
        <div className="mg">
          <nav aria-label={t.menu}>
            <ul className="big">
              {sections.map((id, i) => (
                <li key={id}>
                  <Link href={localePath(lang, `/#${id}`)} style={{ "--i": i } as React.CSSProperties} onClick={(e) => jump(e, id)}>
                    {t[id]}
                    <span aria-hidden="true">
                      <Arrow />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="sd">
            <div>
              <p>{t.caseStudies}</p>
              <ul className="cs">
                {projects.map((p) => (
                  <li key={p.slug}>
                    <Link href={casePath(lang, p.slug)}>
                      <img src={`/img/h-${p.image}.webp`} width="480" height="283" alt="" loading="lazy" />
                      <span>
                        <b>{p.title}</b>
                        <small>{texts.projects[p.key].subtitle}</small>
                      </span>
                      <Arrow />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="ft">
              <ul>
                <li>
                  <a href={site.github} rel="me">GitHub</a>
                </li>
                <li>
                  <a href={site.linkedin} rel="me">LinkedIn</a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`}>Email</a>
                </li>
              </ul>
              <a className="btn o" href={site.cv}>
                {texts.cv}
              </a>
            </div>
          </div>
        </div>
        <div className="sp" />
      </div>
    </>
  );
}
