import React from "react";
import CTAButton from "@/components/common/cta-button";
import { localizePath, type Locale } from "@/lib/i18n";
import type { WorkDictionary } from "@/lib/i18n/types";
import ProjectCard from "../components/project-card";
import type { ProjectItem } from "../types";

interface WorkGridProps {
  locale: Locale;
  dict: WorkDictionary;
  projects: ProjectItem[];
}

/**
 * Responsive grid of shipped projects alongside the next-project CTA slot.
 */
export default function WorkGrid({ locale, dict, projects }: WorkGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard
          key={project.slug}
          project={project}
          visitLiveLabel={dict.visitLive}
        />
      ))}

      <div className="border-border-color bg-utils-scent-gray-01/25 flex flex-col justify-between space-y-6 rounded-lg border border-dashed p-6 sm:p-8">
        <div className="space-y-2">
          <span className="font-mono text-xs text-[#716860]">
            {dict.nextEyebrow}
          </span>
          <h2 className="text-foreground text-xl font-semibold">
            {dict.nextTitle}
          </h2>
          <p className="text-sm leading-relaxed text-[#5c544d]">
            {dict.nextDescription}
          </p>
        </div>
        <div>
          <CTAButton
            href={localizePath(locale, "/contact")}
            variant="primary"
            size="sm"
          >
            {dict.nextCta}
          </CTAButton>
        </div>
      </div>
    </div>
  );
}
