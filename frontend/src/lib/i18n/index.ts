import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache";
import { getSiteUrl } from "@/lib/seo";
import {
  defaultLocale,
  isValidLocale,
  locales,
  localizePath,
  type Locale,
} from "./config";
import { enDictionary } from "./dictionaries/en";
import { thDictionary } from "./dictionaries/th";
import type { Dictionary } from "./types";

export { defaultLocale, isValidLocale, locales, localizePath };
export type { Locale };
export type { Dictionary } from "./types";

/**
 * Emits canonical and bilingual hreflang alternates for Next.js Metadata.
 */
export function buildLocaleAlternates(locale: Locale, path: string = "/") {
  const baseUrl = getSiteUrl();
  const enPath = localizePath("en", path);
  const thPath = localizePath("th", path);

  return {
    canonical: `${baseUrl}${localizePath(locale, path)}`,
    languages: {
      en: `${baseUrl}${enPath}`,
      th: `${baseUrl}${thPath}`,
      "x-default": `${baseUrl}${enPath}`,
    },
  };
}

/**
 * Resolves the server-only dictionary for a locale using Next.js 16 "use cache".
 */
export async function getDictionary(locale: Locale): Promise<Dictionary> {
  "use cache";
  cacheTag(CACHE_TAGS.SITE_COPY, `site-copy-${locale}`);
  cacheLife("max");

  return locale === "th" ? thDictionary : enDictionary;
}
