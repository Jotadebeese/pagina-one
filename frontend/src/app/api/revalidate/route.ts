import crypto from "node:crypto";
import { revalidatePath } from "next/cache";
import { CACHE_TAGS, revalidateCacheTag } from "@/lib/cache";

interface RevalidatePayload {
  secret?: string;
  tags?: string[];
  paths?: string[];
}

function secretsMatch(provided: string, expected: string): boolean {
  const providedBuf = Buffer.from(provided);
  const expectedBuf = Buffer.from(expected);
  if (providedBuf.length !== expectedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(providedBuf, expectedBuf);
}

/**
 * Signed webhook endpoint for on-demand cache invalidation.
 * Never exposes time-based polling; purges tags and paths strictly on update.
 */
export async function POST(request: Request) {
  const expectedSecret = process.env.REVALIDATION_SECRET;
  if (!expectedSecret) {
    return Response.json(
      { error: "Revalidation secret is not configured." },
      { status: 500 },
    );
  }

  let body: RevalidatePayload = {};
  try {
    body = (await request.json()) as RevalidatePayload;
  } catch {
    body = {};
  }

  const providedSecret =
    request.headers.get("x-revalidate-secret") || body.secret || "";

  if (!providedSecret || !secretsMatch(providedSecret, expectedSecret)) {
    return Response.json(
      { error: "Invalid revalidation secret." },
      { status: 401 },
    );
  }

  const tags =
    Array.isArray(body.tags) && body.tags.length > 0
      ? body.tags
      : Object.values(CACHE_TAGS);

  const paths =
    Array.isArray(body.paths) && body.paths.length > 0
      ? body.paths
      : ["/en", "/th", "/sitemap.xml", "/llms.txt"];

  for (const tag of tags) {
    revalidateCacheTag(tag);
  }

  for (const path of paths) {
    revalidatePath(path);
  }

  return Response.json({
    revalidated: true,
    tags,
    paths,
  });
}
