import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache";
import type { ProjectItem } from "../types";

const STATIC_PROJECTS: ProjectItem[] = [
  {
    slug: "paradise-pool-villas",
    tag: "HOSPITALITY / WEB PLATFORM",
    title: "Paradise Pool Villas",
    url: "https://paradisepoolvillas.com",
    summary:
      "Modernized web presence and booking-ready hospitality platform tailored for direct inquiries and fast mobile browsing in Thailand.",
    stack: ["Next.js", "PostgreSQL", "Vercel Blob", "Tailwind CSS"],
  },
];

/**
 * Returns published agency work items cached with Next.js 16 "use cache",
 * cacheLife("max"), and invalidated on demand via updateTag/revalidateTag.
 */
export async function getProjects(): Promise<ProjectItem[]> {
  "use cache";
  cacheTag(CACHE_TAGS.PROJECTS);
  cacheLife("max");

  return STATIC_PROJECTS;
}
