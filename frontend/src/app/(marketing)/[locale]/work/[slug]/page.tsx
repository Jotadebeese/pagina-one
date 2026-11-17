import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyDetail from "@/components/work/components/case-study-detail";
import CaseStudySkeleton from "@/components/work/layouts/case-study-skeleton";
import {
  getAllProjectSlugs,
  getProjectBySlug,
} from "@/components/work/utils/projects-data";
import {
  buildLocaleAlternates,
  getDictionary,
  isValidLocale,
  locales,
  localizePath,
} from "@/lib/i18n";
import { buildCaseStudyJsonLd, getSiteUrl } from "@/lib/seo";

export function generateStaticParams() {
  const slugs = getAllProjectSlugs();
  return locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) {
    return {};
  }

  const project = await getProjectBySlug(locale, slug);
  if (!project) {
    return {};
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: buildLocaleAlternates(locale, `/work/${slug}`),
  };
}

async function CaseStudyLoader({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const [dict, project] = await Promise.all([
    getDictionary(locale),
    getProjectBySlug(locale, slug),
  ]);

  if (!project) {
    notFound();
  }

  const jsonLd = buildCaseStudyJsonLd({
    title: project.title,
    description: project.summary,
    url: `${getSiteUrl()}${localizePath(locale, `/work/${project.slug}`)}`,
    datePublished: `${project.year}-01-01`,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CaseStudyDetail locale={locale} dict={dict.work} project={project} />
    </>
  );
}

export default function CaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  return (
    <Suspense fallback={<CaseStudySkeleton />}>
      <CaseStudyLoader params={params} />
    </Suspense>
  );
}
