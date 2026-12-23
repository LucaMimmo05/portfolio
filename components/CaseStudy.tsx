import { ViewTransition } from "react";
import Link from "next/link";
import CurrentProject from "@/components/CurrentProject";
import Reveal from "@/components/Reveal";
import Screens, { Shot } from "@/components/Screens";
import { TechIcon } from "@/components/icons";
import { linkLabel, projects, type Project } from "@/data/projects";
import { hexToRgb } from "@/lib/liquid";
import { casePath } from "@/lib/site";
import { getTexts, type Lang } from "@/lib/texts";

const tintVars = ([bright, dark]: Project["tint"]) => ({ "--ca": bright, "--cb": dark }) as React.CSSProperties;

/** Colour behind the reading sections: the project's dark shade with a third of the bright one. */
function groundOf([bright, dark]: Project["tint"]) {
  const a = hexToRgb(dark);
  const b = hexToRgb(bright);
  return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * 0.3).toString(16).padStart(2, "0")).join("");
}

export default function CaseStudy({ lang, project }: { lang: Lang; project: Project }) {
  const texts = getTexts(lang);
  const t = texts.projectPage;
  const c = texts.projects[project.key];
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const bright = project.tint[0];
  const ground = groundOf(project.tint);
  const screen = (k: number) => ({ src: `/img/c/${project.image}-${k}.webp`, alt: c.gallery[k] });
  const more = c.gallery.slice(2);

  const desktop = (lazy: boolean) => (
    <div className="fr">
      <span className="ba">{project.host}</span>
      <img
        src={`/img/f-${project.image}.webp`}
        srcSet={`/img/f-${project.image}-s.webp 1200w, /img/f-${project.image}.webp 2400w, /img/f-${project.image}-l.webp 3600w`}
        sizes="(min-width:1240px) 1180px,94vw"
        width="2400"
        height="1500"
        alt={c.gallery[0]}
        loading={lazy ? "lazy" : "eager"}
        decoding="async"
      />
    </div>
  );
  const phone = (alt: string, lazy: boolean) => (
    <img src={`/img/c/${project.image}-c.webp`} alt={alt} width="780" height="1688" loading={lazy ? "lazy" : "eager"} decoding="async" />
  );

  return (
    <Screens>
      <CurrentProject index={index} />
      <Reveal selector=".case .rv" />
      <main className="case" style={tintVars(project.tint)}>
        <section className="ch tn" id="top" data-liquid={bright}>
          <div>
            <p className="q">{c.status}</p>
            <h1>{project.title}</h1>
            <p className="ds">{c.desc}</p>
            <div className="row">
              {project.links.map((l, i) => (
                <a key={l.href} className={i ? "btn o" : "btn"} href={l.href}>
                  {linkLabel(texts, project, l.kind)}
                </a>
              ))}
            </div>
          </div>
          <ViewTransition name={`screen-${project.slug}`} share="morph" default="none">
            {desktop(false)}
          </ViewTransition>
          {/* A wide screen is unreadable on a phone: there it shows the phone version */}
          <div className="dv">{phone(c.gallery[0], false)}</div>
        </section>

        <section className="ct" data-liquid={ground}>
          <h2>{t.story}</h2>
          <p className="cx">{c.context}</p>
          <ol className="st" style={{ "--n": c.story.length === 4 ? 2 : 3 } as React.CSSProperties}>
            {c.story.map((s) => (
              <li key={s.title} className="rv">
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="ct ov rv" aria-label={t.overview} data-liquid={ground}>
          <p className="ot">{c.overview}</p>
          <ul className="tg">
            {project.tags.map((tag) => (
              <li key={tag}>
                <TechIcon name={tag} />
                {tag === "API REST" ? texts.skills.restApi : tag}
              </li>
            ))}
          </ul>
        </section>

        <section className="ct rl" data-liquid={ground}>
          <div className="rv">
            <div className="tn">
              <Shot {...screen(1)} host={project.host} />
            </div>
            <p className="fc">{c.gallery[1]}</p>
          </div>
          <div>
            <h2>{t.role}</h2>
            <p className="ro">{c.role}</p>
            <ul>
              {c.highlights.map((h) => (
                <li key={h.label}>
                  <h3>{h.label}</h3>
                  <p>{h.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="dd tn" data-liquid={bright}>
          <h2>{t.devices}</h2>
          <div className="de rv">
            {desktop(true)}
            <div className="dv t">
              <img
                src={`/img/c/${project.image}-t.webp`}
                alt={`${project.title} ${t.tablet}`}
                width="1100"
                height="1467"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="dv c">{phone(`${project.title} ${t.mobile}`, true)}</div>
          </div>
        </section>

        {more.length > 0 && (
          <section className="ct" data-liquid={ground}>
            <h2>{t.gallery}</h2>
            <ul className="gl">
              {more.map((alt, i) => (
                <li key={alt} className="rv">
                  <Shot {...screen(i + 2)} />
                  <p className="fc">{alt}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="nx tn" style={tintVars(next.tint)} data-liquid={next.tint[0]}>
          <p className="q">{t.nextProject}</p>
          <h2>{next.title}</h2>
          <Link className="btn" href={casePath(lang, next.slug)}>
            {texts.work.cta}
          </Link>
        </section>
      </main>
    </Screens>
  );
}
