import type { MetadataRoute } from "next";
import { getAllProjectSlugs } from "@/components/work/utils/projects-data";
import { buildLocaleAlternates, locales, localizePath } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/seo";

const MARKETING_ROUTES = [
  { path: "/", priority: 1.0 },
  { path: "/work", priority: 0.9 },
  { path: "/services", priority: 0.9 },
  { path: "/process", priority: 0.8 },
  { path: "/about", priority: 0.8 },
  { path: "/contact", priority: 0.8 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const projectSlugs = getAllProjectSlugs();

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

  for (const slug of projectSlugs) {
    for (const locale of locales) {
      const path = `/work/${slug}`;
      const alternates = buildLocaleAlternates(locale, path);
      entries.push({
        url: `${baseUrl}${localizePath(locale, path)}`,
        priority: 0.85,
        changeFrequency: "monthly",
        alternates: {
          languages: alternates.languages,
        },
      });
    }
  }

  return entries;
}
