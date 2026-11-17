import React from "react";
import type { AboutPrinciple } from "../types";

interface AboutPrinciplesProps {
  title: string;
  principles: AboutPrinciple[];
}

/**
 * Displays Pagina's operating principles as a three-column grid.
 */
export default function AboutPrinciples({
  title,
  principles,
}: AboutPrinciplesProps) {
  return (
    <section className="border-border-color space-y-6 border-t border-dashed pt-12">
      <h2 className="text-foreground text-2xl font-light sm:text-3xl">
        {title}
      </h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {principles.map((principle) => (
          <article
            key={principle.code}
            className="border-border-color space-y-3 rounded-lg border bg-white p-6"
          >
            <span className="font-mono text-xs text-[#716860]">
              {principle.code}
            </span>
            <h3 className="text-foreground text-lg font-semibold">
              {principle.title}
            </h3>
            <p className="text-sm leading-relaxed text-[#5c544d]">
              {principle.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
