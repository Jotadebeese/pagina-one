import { revalidateTag, updateTag } from "next/cache";

export const CACHE_TAGS = {
  PROJECTS: "projects",
  CASE_STUDIES: "case-studies",
  SERVICES: "services",
  SITE_COPY: "site-copy",
} as const;

export type CacheTag = (typeof CACHE_TAGS)[keyof typeof CACHE_TAGS];

/**
 * Immediately expires a cache tag inside a Server Action for read-your-own-writes
 * semantics (matching the paradisepoolvillas Next.js 16 pattern).
 */
export function invalidateCacheTag(tag: CacheTag | string): void {
  updateTag(tag);
}

/**
 * Marks a cache tag stale-while-revalidate from Route Handlers / webhooks
 * using the "max" profile.
 */
export function revalidateCacheTag(tag: CacheTag | string): void {
  revalidateTag(tag, "max");
}
