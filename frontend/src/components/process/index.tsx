import React from "react";
import PageHeader from "@/components/common/page-header";
import CTAButton from "@/components/common/cta-button";
import ProcessSection from "./layouts/process-section";
import type { ProcessStep } from "./types";

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01 / DISCOVERY & SCOPE",
    title: "Scope & System Architecture",
    description:
      "You speak directly with the engineer building your system. We map business bottlenecks, integrations, timeline, and exact deliverables up front.",
    artifact: "Written technical scope & fixed milestones",
  },
  {
    number: "02 / BUILD",
    title: "Rapid Prototype & Core Build",
    description:
      "We ship a working staging URL early so you can test real flows on mobile and desktop rather than waiting months for a big reveal.",
    artifact: "Live staging preview + weekly builds",
  },
  {
    number: "03 / HARDENING",
    title: "QA, Telemetry & Speed Tuning",
    description:
      "Before launch we verify mobile responsiveness, conversion tracking, security headers, caching strategy, and Core Web Vitals.",
    artifact: "Production checklist & analytics wiring",
  },
  {
    number: "04 / LAUNCH",
    title: "Launch, Handover or Retainer",
    description:
      "Clean repository ownership, DNS/SSL cutover, and documentation—followed by optional ongoing optimization as your business grows.",
    artifact: "Live production platform & full code ownership",
  },
];

export default function ProcessView() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6 sm:py-20">
      <PageHeader
        badgeText="Process"
        titlePrefix="Senior engineering."
        titleBold="Zero middlemen."
        subtitle="Every project is scoped, architected, and shipped cleanly with zero-TTL caching and low recurring operating costs."
        actions={
          <CTAButton href="/contact" variant="primary" size="sm">
            Start a project
          </CTAButton>
        }
      />

      <ProcessSection steps={PROCESS_STEPS} />
    </div>
  );
}
