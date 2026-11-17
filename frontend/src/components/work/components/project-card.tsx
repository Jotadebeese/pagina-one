import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { ProjectItem } from "../types";

interface ProjectCardProps {
  locale: Locale;
  project: ProjectItem;
  viewCaseStudyLabel: string;
  visitLiveLabel: string;
}

/**
 * Displays a shipped project card linking to its internal deep-dive case study
 * and optional live deployment URL.
 */
export default function ProjectCard({
  locale,
  project,
  viewCaseStudyLabel,
  visitLiveLabel,
}: ProjectCardProps) {
  return (
    <article className="border-border-color flex flex-col justify-between space-y-6 rounded-lg border bg-white p-6 transition-colors hover:border-[#181411]/40 sm:p-8">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-[#716860]">{project.tag}</span>
          <span className="border-border-color bg-background/70 rounded border px-2 py-0.5 font-mono text-[11px] text-[#5c544d]">
            {project.year}
          </span>
        </div>

        <div className="space-y-1">
          <h2 className="text-foreground text-2xl font-semibold">
            <Link
              href={localizePath(locale, `/work/${project.slug}`)}
              className="hover:text-utils-scent-orange transition-colors"
            >
              {project.title}
            </Link>
          </h2>
          <p className="font-mono text-xs text-[#716860]">
            {project.clientLocation} · {project.metricBadge}
          </p>
        </div>

        <p className="text-sm leading-relaxed text-[#5c544d]">
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="border-border-color bg-background/60 rounded border px-2 py-0.5 font-mono text-[11px] text-[#5c544d]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="border-border-color flex flex-wrap items-center justify-between gap-4 border-t border-dashed pt-4">
        <Link
          href={localizePath(locale, `/work/${project.slug}`)}
          className="text-foreground hover:text-utils-scent-orange inline-flex items-center gap-1.5 font-mono text-xs font-semibold underline underline-offset-4 transition-colors"
        >
          {viewCaseStudyLabel}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>

        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-[#5c544d] underline underline-offset-4 transition-colors hover:text-[#181411]"
          >
            {visitLiveLabel}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </article>
  );
}
