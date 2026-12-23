import { en } from "./en";
import { it } from "./it";

export const locales = ["it", "en"] as const;
export type Lang = (typeof locales)[number];

/** Same shape as the Italian texts, lists of the same length included, with any wording. */
type Translated<T> = T extends string ? string : { readonly [K in keyof T]: Translated<T[K]> };
export type Texts = Translated<typeof it>;

const all: Record<Lang, Texts> = { it, en };

/** Every text on the site, in one language. */
export const getTexts = (lang: Lang) => all[lang];

/** A technology's name in the page's language: only "API REST" changes. */
export const techName = (texts: Texts, name: string) => (name === "API REST" ? texts.skills.restApi : name);

export const hasLocale = (value: string): value is Lang => (locales as readonly string[]).includes(value);
