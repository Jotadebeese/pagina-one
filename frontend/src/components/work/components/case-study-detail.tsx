import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import CTAButton from "@/components/common/cta-button";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { WorkDictionary } from "@/lib/i18n/types";
import type { ProjectItem } from "../types";

interface CaseStudyDetailProps {
  locale: Locale;
  dict: WorkDictionary;
  project: ProjectItem;
}

/**
 * Deep-dive technical case study view detailing constraints, architecture,
 * engineering decisions, and commercial outcomes.
 */
export default function CaseStudyDetail({
  locale,
  dict,
  project,
}: CaseStudyDetailProps) {
  return (
    <article className="mx-auto max-w-4xl space-y-12 px-4 py-14 sm:px-6 sm:py-20">
      <div className="space-y-6">
        <Link
          href={localizePath(locale, "/work")}
          className="inline-flex items-center gap-2 font-mono text-xs text-[#5c544d] underline underline-offset-4 transition-colors hover:text-[#181411]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {dict.detail.backToWork}
        </Link>

        <div className="border-border-color space-y-4 border-b border-dashed pb-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#716860]">
            <span className="bg-utils-scent-orange h-2 w-2 rounded-full" />
            <span>{project.tag}</span>
            <span>·</span>
            <span>{project.clientLocation}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>

          <h1 className="text-foreground text-3xl font-extralight sm:text-5xl">
            {project.title}
          </h1>

          <p className="text-base leading-relaxed text-[#5c544d] sm:text-lg">
            {project.summary}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <CTAButton
              href={localizePath(locale, "/contact")}
              variant="primary"
              size="sm"
            >
              {dict.detail.startSimilarProject}
            </CTAButton>

            {project.url && (
              <CTAButton
                href={project.url}
                external
                variant="secondary"
                size="sm"
              >
                {dict.visitLive}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </CTAButton>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="border-border-color space-y-3 rounded-lg border bg-white p-6">
          <h2 className="font-mono text-xs tracking-wider text-[#716860] uppercase">
            {dict.detail.challengeTitle}
          </h2>
          <p className="text-sm leading-relaxed text-[#5c544d]">
            {project.challenge}
          </p>
        </section>

        <section className="border-border-color space-y-3 rounded-lg border bg-white p-6">
          <h2 className="font-mono text-xs tracking-wider text-[#716860] uppercase">
            {dict.detail.architectureTitle}
          </h2>
          <p className="text-sm leading-relaxed text-[#5c544d]">
            {project.architecture}
          </p>
        </section>
      </div>

      <section className="border-border-color space-y-4 rounded-lg border bg-white p-6 sm:p-8">
        <h2 className="font-mono text-xs tracking-wider text-[#716860] uppercase">
          {dict.detail.decisionsTitle}
        </h2>
        <ul className="space-y-3 text-sm leading-relaxed text-[#5c544d]">
          {project.decisions.map((decision) => (
            <li key={decision} className="flex items-start gap-3">
              <span className="bg-utils-scent-orange mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
              <span>{decision}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <section className="border-border-color space-y-4 rounded-lg border bg-white p-6 md:col-span-2">
          <h2 className="font-mono text-xs tracking-wider text-[#716860] uppercase">
            {dict.detail.outcomesTitle}
          </h2>
          <ul className="space-y-3 text-sm leading-relaxed text-[#5c544d]">
            {project.outcomes.map((outcome) => (
              <li key={outcome} className="flex items-start gap-2.5">
                <CheckCircle2 className="text-utils-scent-orange mt-0.5 h-4 w-4 shrink-0" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </section>

        <aside className="border-border-color bg-utils-scent-gray-01/25 space-y-4 rounded-lg border border-dashed p-6">
          <h2 className="font-mono text-xs tracking-wider text-[#716860] uppercase">
            {dict.detail.techStackTitle}
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border-border-color rounded border bg-white px-2.5 py-1 font-mono text-xs text-[#181411]"
              >
                {tech}
              </span>
            ))}
          </div>
        </aside>
      </div>
    </article>
  );
}
