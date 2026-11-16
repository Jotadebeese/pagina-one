import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache";
import type { Locale } from "@/lib/i18n";
import type { ProjectItem } from "../types";

const PROJECTS_BY_LOCALE: Record<Locale, ProjectItem[]> = {
  en: [
    {
      slug: "paradise-pool-villas",
      tag: "HOSPITALITY / WEB PLATFORM",
      title: "Paradise Pool Villas",
      url: "https://paradisepoolvillas.com",
      summary:
        "Modernized web presence and booking-ready hospitality platform tailored for direct inquiries and fast mobile browsing in Thailand.",
      stack: ["Next.js", "PostgreSQL", "Vercel Blob", "Tailwind CSS"],
    },
  ],
  th: [
    {
      slug: "paradise-pool-villas",
      tag: "ธุรกิจที่พัก / เว็บแพลตฟอร์ม",
      title: "Paradise Pool Villas",
      url: "https://paradisepoolvillas.com",
      summary:
        "แพลตฟอร์มเว็บไซต์สำหรับธุรกิจพูลวิลล่า ออกแบบให้โหลดเร็วบนมือถือและรองรับการสอบถามจองตรงในประเทศไทย",
      stack: ["Next.js", "PostgreSQL", "Vercel Blob", "Tailwind CSS"],
    },
  ],
};

/**
 * Returns published agency work items per locale cached with Next.js 16 "use cache",
 * cacheLife("max"), and invalidated on demand via updateTag/revalidateTag.
 */
export async function getProjects(locale: Locale): Promise<ProjectItem[]> {
  "use cache";
  cacheTag(CACHE_TAGS.PROJECTS, `projects-${locale}`);
  cacheLife("max");

  return PROJECTS_BY_LOCALE[locale];
}
