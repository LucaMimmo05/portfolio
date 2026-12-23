"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang, useTexts } from "@/lib/lang";
import { localePath, neutralPath } from "@/lib/site";
import { locales } from "@/lib/texts";

const names = { it: "Italiano", en: "English" };

/** The same page in the other language, at the same scroll position. */
export default function LangSwitch() {
  const lang = useLang();
  const t = useTexts().nav;
  const path = neutralPath(usePathname());
  return (
    <nav className="lg" aria-label={t.language}>
      {locales.map((l) => (
        <Link
          key={l}
          href={localePath(l, path)}
          hrefLang={l}
          lang={l}
          scroll={false}
          aria-label={names[l]}
          aria-current={l === lang ? "true" : undefined}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
