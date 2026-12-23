import HeroStack from "@/components/HeroStack";
import HeroWork from "@/components/HeroWork";
import { site } from "@/lib/site";
import { getTexts, type Lang } from "@/lib/texts";

export default function Hero({ lang }: { lang: Lang }) {
  const texts = getTexts(lang);
  const t = texts.hero;
  return (
    <section className="hero panel" id="top" aria-label={t.label} data-liquid="#0f225e">
      <div className="foot">
        <h1>
          <span className="ln">
            <span>{t.hello}</span>
          </span>{" "}
          <span className="ln">
            <span>
              {t.build}{" "}
              <span className="nb sw">
                <HeroWork label={t.seeWork} /> <span>{t.apps}</span>
              </span>
            </span>
          </span>{" "}
          <span className="ln">
            <span>
              <span className="nb">
                {t.from} <HeroStack />
              </span>{" "}
              {t.to}
            </span>
          </span>
        </h1>
        <div>
          <p>{texts.role}</p>
          <div className="row">
            <a className="btn" href="#contact">
              {t.cta}
            </a>
            <a className="btn o" href={site.cv}>
              {texts.cv}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
