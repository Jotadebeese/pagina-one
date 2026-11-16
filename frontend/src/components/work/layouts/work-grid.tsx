import React from "react";
import CTAButton from "@/components/common/cta-button";
import ProjectCard from "../components/project-card";
import type { ProjectItem } from "../types";

interface WorkGridProps {
  projects: ProjectItem[];
}

/**
 * Responsive grid of shipped projects alongside the next-project CTA slot.
 */
export default function WorkGrid({ projects }: WorkGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}

      <div className="border-border-color bg-utils-scent-gray-01/25 flex flex-col justify-between space-y-6 rounded-lg border border-dashed p-6 sm:p-8">
        <div className="space-y-2">
          <span className="font-mono text-xs text-[#716860]">
            YOUR PROJECT NEXT
          </span>
          <h2 className="text-foreground text-xl font-semibold">
            Need a custom system or platform?
          </h2>
          <p className="text-sm leading-relaxed text-[#5c544d]">
            From internal operations dashboards to customer-facing web apps,
            let&apos;s scope what you need built.
          </p>
        </div>
        <div>
          <CTAButton href="/contact" variant="primary" size="sm">
            Get in touch
          </CTAButton>
        </div>
      </div>
    </div>
  );
}
