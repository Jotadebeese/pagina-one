import type { MetadataRoute } from "next";
import { buildLocaleAlternates, locales, localizePath } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/seo";

const MARKETING_ROUTES = [
  { path: "/", priority: 1.0 },
  { path: "/work", priority: 0.9 },
  { path: "/services", priority: 0.9 },
  { path: "/process", priority: 0.8 },
  { path: "/contact", priority: 0.8 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();

  const entries: MetadataRoute.Sitemap = [];

  for (const route of MARKETING_ROUTES) {
    for (const locale of locales) {
      const alternates = buildLocaleAlternates(locale, route.path);
      entries.push({
        url: `${baseUrl}${localizePath(locale, route.path)}`,
        priority: route.priority,
        changeFrequency: "monthly",
        alternates: {
          languages: alternates.languages,
        },
      });
    }
  }

  return entries;
}
