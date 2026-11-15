import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    tag: "HOSPITALITY / WEB PLATFORM",
    title: "Paradise Pool Villas",
    url: "https://paradisepoolvillas.com",
    summary:
      "Modernized web presence and booking-ready hospitality platform tailored for direct inquiries and fast mobile browsing in Thailand.",
  },
];

export default function WorkView() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6 sm:py-20">
      <div className="border-border-color space-y-3 border-b border-dashed pb-8">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-[#716860] uppercase">
          <span className="bg-utils-scent-orange h-2 w-2 rounded-full" />
          Selected Work
        </div>
        <h1 className="text-foreground text-3xl font-extralight sm:text-5xl">
          Systems &amp; platforms{" "}
          <span className="font-semibold">shipped in production.</span>
        </h1>
        <p className="max-w-2xl text-sm text-[#5c544d] sm:text-base">
          A focused look at client web platforms and custom software systems.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {PROJECTS.map((project) => (
          <article
            key={project.title}
            className="border-border-color flex flex-col justify-between space-y-6 rounded-lg border bg-white p-6 sm:p-8"
          >
            <div className="space-y-3">
              <span className="font-mono text-xs text-[#716860]">
                {project.tag}
              </span>
              <h2 className="text-foreground text-2xl font-semibold">
                {project.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#5c544d]">
                {project.summary}
              </p>
            </div>

            <div className="border-border-color border-t border-dashed pt-4">
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="text-foreground hover:text-utils-scent-orange inline-flex items-center gap-1.5 font-mono text-xs font-semibold underline underline-offset-4 transition-colors"
              >
                Visit live site
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        ))}

        <div className="border-border-color bg-utils-scent-gray-01/25 flex flex-col justify-between space-y-4 rounded-lg border border-dashed p-6 sm:p-8">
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
            <Link
              href="/contact"
              className="bg-foreground text-background hover:bg-utils-scent-orange hover:text-foreground inline-flex items-center rounded px-4 py-2 text-xs font-semibold transition-colors"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
