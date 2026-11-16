import React from "react";
import ProcessStepCard from "../components/process-step-card";
import type { ProcessStep } from "../types";

interface ProcessSectionProps {
  steps: ProcessStep[];
}

/**
 * Two-column workflow layout detailing Pagina's delivery stages.
 */
export default function ProcessSection({ steps }: ProcessSectionProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {steps.map((step) => (
        <ProcessStepCard key={step.number} step={step} />
      ))}
    </div>
  );
}
