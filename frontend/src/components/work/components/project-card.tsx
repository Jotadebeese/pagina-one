import React from "react";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "../types";

interface ProjectCardProps {
  project: ProjectItem;
  visitLiveLabel: string;
}

/**
 * Displays a single shipped project card with stack tags and external preview link.
 */
export default function ProjectCard({
  project,
  visitLiveLabel,
}: ProjectCardProps) {
  return (
    <article className="border-border-color flex flex-col justify-between space-y-6 rounded-lg border bg-white p-6 sm:p-8">
      <div className="space-y-4">
        <span className="font-mono text-xs text-[#716860]">{project.tag}</span>
        <h2 className="text-foreground text-2xl font-semibold">
          {project.title}
        </h2>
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

      <div className="border-border-color border-t border-dashed pt-4">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground hover:text-utils-scent-orange inline-flex items-center gap-1.5 font-mono text-xs font-semibold underline underline-offset-4 transition-colors"
        >
          {visitLiveLabel}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}
