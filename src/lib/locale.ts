import { createIsomorphicFn } from "@tanstack/react-start";
import { getCookie } from "@tanstack/react-start/server";

export const locales = ["kk", "ru"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "ru";
export const localeNames: Record<Locale, string> = { kk: "Қаз", ru: "Рус" };

const LOCALE_COOKIE = "course-locale";
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

export function parseLocale(value: string | null | undefined): Locale {
  return value === "kk" || value === "ru" ? value : defaultLocale;
}

export function localeFromCookieHeader(header: string): Locale {
  const match = header.match(new RegExp(`(?:^|;\\s*)${LOCALE_COOKIE}=([^;]*)`));
  return parseLocale(match?.[1]);
}

// A cookie rather than localStorage: the server has to know the language to render
// the page in it, otherwise Kazakh readers would see a flash of Russian on every load.
export const getLocale = createIsomorphicFn()
  .server((): Locale => parseLocale(getCookie(LOCALE_COOKIE)))
  .client((): Locale => localeFromCookieHeader(document.cookie));

// The language lesson text can be read in: the site's two languages, plus English for the
// lessons that have a translation (module 1). English covers the lesson, not the whole site.
export type ContentLocale = Locale | "en";

const LESSON_LANG_COOKIE = "lesson-lang";

// Whether the reader chose English for lessons that have it. A cookie, like the site language,
// so the server renders the lesson in English without a flash.
export const getLessonEnglish = createIsomorphicFn()
  .server((): boolean => getCookie(LESSON_LANG_COOKIE) === "en")
  .client((): boolean => new RegExp(`(?:^|;\\s*)${LESSON_LANG_COOKIE}=en(?:;|$)`).test(document.cookie));

export function saveLessonEnglish(english: boolean): void {
  document.cookie = english
    ? `${LESSON_LANG_COOKIE}=en; path=/; max-age=${ONE_YEAR_SECONDS}; samesite=lax`
    : `${LESSON_LANG_COOKIE}=; path=/; max-age=0; samesite=lax`;
}

export function saveLocale(locale: Locale): void {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${ONE_YEAR_SECONDS}; samesite=lax`;
  document.documentElement.lang = locale;
}
