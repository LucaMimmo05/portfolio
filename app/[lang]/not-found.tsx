"use client";

import Link from "next/link";
import { useLang, useTexts } from "@/lib/lang";
import { localePath } from "@/lib/site";

export default function NotFound() {
  const lang = useLang();
  const t = useTexts().notFound;
  return (
    <main className="lost" data-liquid="#0f225e">
      <h1 className="big2">{t.title}</h1>
      <Link className="btn" href={localePath(lang)}>
        {t.cta}
      </Link>
    </main>
  );
}
