import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProjectCard from "@/components/work/components/project-card";
import type { ProjectItem } from "@/components/work/types";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { HomeDictionary, WorkDictionary } from "@/lib/i18n/types";
import HomeSection from "../layouts/home-section";

interface FeaturedWorkProps {
  locale: Locale;
  dict: HomeDictionary;
  workDict: WorkDictionary;
  projects: ProjectItem[];
}

/**
 * Bento grid spotlighting Pagina's shipped client systems and engineering case studies.
 */
export default function FeaturedWork({
  locale,
  dict,
  workDict,
  projects,
}: FeaturedWorkProps) {
  return (
    <HomeSection>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <p className="font-mono text-xs tracking-widest text-[#716860] uppercase">
            {dict.featuredWork.eyebrow}
          </p>
          <h2 className="text-foreground text-2xl font-light sm:text-3xl">
            {dict.featuredWork.titlePrefix}{" "}
            <span className="font-semibold">{dict.featuredWork.titleBold}</span>
          </h2>
        </div>

        <Link
          href={localizePath(locale, "/work")}
          className="text-foreground hover:text-utils-scent-orange inline-flex items-center gap-1.5 font-mono text-xs font-semibold underline underline-offset-4 transition-colors"
        >
          {dict.featuredWork.viewAll}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            locale={locale}
            project={project}
            viewCaseStudyLabel={workDict.viewCaseStudy}
            visitLiveLabel={workDict.visitLive}
          />
        ))}
      </div>
    </HomeSection>
  );
}
