import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache";
import { getDictionary, localizePath } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/seo";
import { getProjects } from "@/components/work/utils/projects-data";

async function buildLlmsMarkdown(): Promise<string> {
  "use cache";
  cacheTag(CACHE_TAGS.PROJECTS, CACHE_TAGS.SERVICES, CACHE_TAGS.SITE_COPY);
  cacheLife("max");

  const baseUrl = getSiteUrl();
  const [enDict, projects] = await Promise.all([
    getDictionary("en"),
    getProjects("en"),
  ]);

  const lines: string[] = [
    "# Pagina",
    "",
    `> ${enDict.meta.description}`,
    "",
    "## Overview & Positioning",
    "- Studio: Pagina (linked to https://jotadebeese.com)",
    "- Operating Regions: Thailand (UTC+7 / APAC) & Remote Worldwide (Australia, Europe, US)",
    "- Languages: Bilingual English (/en) & Thai (/th)",
    "- Core Focus: Custom web applications, direct-booking & hospitality platforms, operations dashboards, AI workflows, and client portals.",
    "- Architecture: Static-first Next.js 16 (App Router, cacheComponents) frontend + planned Go (net/http, sqlc, PostgreSQL) backend for on-site AI scoping and the Client Portal (/portal).",
    "",
    "## Key Pages",
    `- [English Home](${baseUrl}${localizePath("en", "/")}): Agency overview, industry wedges, comparison matrix & ROI calculator`,
    `- [Thai Home (ภาษาไทย)](${baseUrl}${localizePath("th", "/")}): ภาพรวมบริการพัฒนาเว็บแอปและระบบเฉพาะทาง`,
    `- [Selected Work](${baseUrl}${localizePath("en", "/work")}): Production client platforms and software systems`,
    `- [Services & Engagement Tiers](${baseUrl}${localizePath("en", "/services")}): Productized web platforms, custom systems, and retainers`,
    `- [Engineering Process](${baseUrl}${localizePath("en", "/process")}): Scope, prototyping, QA, and launch workflow`,
    `- [About Pagina](${baseUrl}${localizePath("en", "/about")}): Principal-led background, principles, and stack`,
    `- [Contact & Project Brief](${baseUrl}${localizePath("en", "/contact")}): Interactive brief builder & direct channels`,
    "",
    "## Service Tiers",
    "- Tier 01 — High-Velocity Web & Direct-Booking Platform (2–3 weeks | 120k–250k THB / ~$3.5k–$7.5k USD)",
    "- Tier 02 — Custom Operations System & SaaS MVP (4–8 weeks | 280k–650k+ THB / ~$8k–$19k+ USD)",
    "- Tier 03 — Technical Partner Retainer (Monthly | 45k–120k THB/mo / ~$1.3k–$3.5k/mo)",
    "",
    `## Case Studies (${projects.length})`,
  ];

  for (const project of projects) {
    const caseStudyUrl = `${baseUrl}${localizePath("en", `/work/${project.slug}`)}`;
    const liveNote = project.url ? ` (Live: ${project.url})` : "";
    lines.push(
      `- [${project.title}](${caseStudyUrl})${liveNote}: ${project.tag} | Stack: ${project.stack.join(", ")} — ${project.summary}`,
    );
  }

  return lines.join("\n");
}

export async function GET() {
  const markdown = await buildLlmsMarkdown();
  return new Response(markdown, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
