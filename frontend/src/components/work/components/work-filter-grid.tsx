"use client";

import React, { useState } from "react";
import CTAButton from "@/components/common/cta-button";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { WorkDictionary } from "@/lib/i18n/types";
import { cn } from "@/lib/utils";
import type { ProjectCategory, ProjectItem } from "../types";
import ProjectCard from "./project-card";

type FilterValue = "all" | ProjectCategory;

interface WorkFilterGridProps {
  locale: Locale;
  dict: WorkDictionary;
  projects: ProjectItem[];
}

/**
 * Instantaneous client-side category filtering over static build-time case studies
 * wrapped in a semantic <search> landmark for 0ms navigation and $0 server reads.
 */
export default function WorkFilterGrid({
  locale,
  dict,
  projects,
}: WorkFilterGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>("all");

  const filterOptions: { value: FilterValue; label: string }[] = [
    { value: "all", label: dict.categories.all },
    { value: "hospitality", label: dict.categories.hospitality },
    { value: "saas", label: dict.categories.saas },
    { value: "commerce", label: dict.categories.commerce },
    { value: "tools", label: dict.categories.tools },
  ];

  const visibleProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="space-y-8">
      <search aria-label={dict.filterLabel}>
        <div
          role="group"
          aria-label={dict.filterLabel}
          className="flex flex-wrap items-center gap-2"
        >
          {filterOptions.map((option) => {
            const isActive = selectedCategory === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(option.value)}
                className={cn(
                  "cursor-pointer rounded border px-3.5 py-2 font-mono text-xs transition-colors",
                  isActive
                    ? "border-foreground bg-foreground text-background font-semibold"
                    : "border-border-color bg-white text-[#5c544d] hover:border-foreground hover:text-foreground",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </search>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.slug}
            locale={locale}
            project={project}
            viewCaseStudyLabel={dict.viewCaseStudy}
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
    </div>
  );
}
