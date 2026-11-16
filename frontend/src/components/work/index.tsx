import React from "react";
import PageHeader from "@/components/common/page-header";
import type { Locale } from "@/lib/i18n";
import type { WorkDictionary } from "@/lib/i18n/types";
import WorkGrid from "./layouts/work-grid";
import { getProjects } from "./utils/projects-data";

interface WorkViewProps {
  locale: Locale;
  dict: WorkDictionary;
}

export default async function WorkView({ locale, dict }: WorkViewProps) {
  const projects = await getProjects(locale);

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6 sm:py-20">
      <PageHeader
        badgeText={dict.badge}
        titlePrefix={dict.titlePrefix}
        titleBold={dict.titleBold}
        subtitle={dict.subtitle}
      />

      <WorkGrid locale={locale} dict={dict} projects={projects} />
    </div>
  );
}
