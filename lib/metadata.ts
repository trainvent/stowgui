import type { Metadata } from "next";
import { SITE_URL } from "./config";
import { locales, localePath, type Locale } from "./i18n";

export function pageLanguages(path: string) {
  return {
    ...Object.fromEntries(locales.map((locale) => [locale, `${SITE_URL}${localePath(locale, path)}`])),
    ...(path === "/" ? { "x-default": `${SITE_URL}/` } : {}),
  };
}

export function pageMetadata(locale: Locale, path: string, title: string, description?: string): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: localePath(locale, path),
      languages: pageLanguages(path),
    },
    openGraph: { title, description, url: `${SITE_URL}${localePath(locale, path)}`, siteName: "StowGUI", locale },
  };
}
