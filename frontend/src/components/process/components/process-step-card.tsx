import React from "react";
import type { ProcessStep } from "../types";

interface ProcessStepCardProps {
  step: ProcessStep;
  outputLabel: string;
}

/**
 * Single numbered step card explaining Pagina's engineering workflow.
 */
export default function ProcessStepCard({
  step,
  outputLabel,
}: ProcessStepCardProps) {
  return (
    <article className="border-border-color flex flex-col justify-between space-y-4 rounded-lg border bg-white p-6">
      <div className="space-y-2">
        <span className="font-mono text-xs text-[#716860]">{step.number}</span>
        <h2 className="text-foreground text-xl font-semibold">{step.title}</h2>
        <p className="text-sm leading-relaxed text-[#5c544d]">
          {step.description}
        </p>
      </div>

      <div className="border-border-color border-t border-dashed pt-3 font-mono text-xs text-[#5c544d]">
        {outputLabel}{" "}
        <span className="text-foreground font-semibold">{step.artifact}</span>
      </div>
    </article>
  );
}
