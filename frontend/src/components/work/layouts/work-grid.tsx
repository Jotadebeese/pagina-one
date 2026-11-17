import React from "react";
import type { Locale } from "@/lib/i18n/config";
import type { WorkDictionary } from "@/lib/i18n/types";
import WorkFilterGrid from "../components/work-filter-grid";
import type { ProjectItem } from "../types";

interface WorkGridProps {
  locale: Locale;
  dict: WorkDictionary;
  projects: ProjectItem[];
}

/**
 * Layout wrapper for the filterable case studies grid.
 */
export default function WorkGrid({ locale, dict, projects }: WorkGridProps) {
  return <WorkFilterGrid locale={locale} dict={dict} projects={projects} />;
}
