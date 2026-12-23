"use client";

import { createContext, useContext } from "react";
import { getTexts, type Lang } from "@/lib/texts";

const Current = createContext<Lang>("it");

/** Tells client components the page's language; server components get it as a prop. */
export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <Current value={lang}>{children}</Current>;
}

export const useLang = () => useContext(Current);
export const useTexts = () => getTexts(useLang());
