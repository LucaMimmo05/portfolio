import type { Metadata } from "next";
import Link from "next/link";
import { texts } from "@/lib/texts";

export const metadata: Metadata = { title: texts.notFound.title };

export default function NotFound() {
  return (
    <main className="lost" data-liquid="#0f225e">
      <h1 className="big2">{texts.notFound.title}</h1>
      <Link className="btn" href="/">
        {texts.notFound.cta}
      </Link>
    </main>
  );
}
