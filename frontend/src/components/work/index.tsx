import React from "react";
import PageHeader from "@/components/common/page-header";
import WorkGrid from "./layouts/work-grid";
import { getProjects } from "./utils/projects-data";

export default async function WorkView() {
  const projects = await getProjects();

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6 sm:py-20">
      <PageHeader
        badgeText="Selected Work"
        titlePrefix="Systems & platforms"
        titleBold="shipped in production."
        subtitle="A focused look at client web platforms and custom software systems."
      />

      <WorkGrid projects={projects} />
    </div>
  );
}
