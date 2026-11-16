import React from "react";
import PageHeader from "@/components/common/page-header";
import CTAButton from "@/components/common/cta-button";
import ServicesSection from "./layouts/services-section";
import type { ServiceTier } from "./types";

const SERVICE_TIERS: ServiceTier[] = [
  {
    code: "01 / WEB PLATFORM",
    title: "High-Velocity Web & Direct-Booking Platform",
    timeline: "2–3 Weeks",
    summary:
      "Fast, mobile-first Next.js websites and direct-booking foundations engineered for hospitality, clinics, and high-growth businesses.",
    deliverables: [
      "Static-first Next.js build for sub-second mobile loads",
      "Direct inquiry / booking capture with conversion tracking",
      "SEO schema, clean bilingual readiness, and security headers",
    ],
  },
  {
    code: "02 / CUSTOM SYSTEM",
    title: "Operations System & Web App MVP",
    timeline: "4–8 Weeks",
    summary:
      "Tailored internal tools, client portals, and automated backend workflows replacing fragile spreadsheets and manual chat handoffs.",
    deliverables: [
      "Role-based auth, PostgreSQL schema, and admin dashboards",
      "Payment, LINE OA / WhatsApp, and notification integrations",
      "Automated PDF, invoice, or document processing pipelines",
    ],
  },
  {
    code: "03 / PARTNER",
    title: "Technical Partner Retainer",
    timeline: "Monthly",
    summary:
      "Continuous product engineering, conversion rate optimization (CRO), analytics, and feature iteration without hiring overhead.",
    deliverables: [
      "Priority feature delivery and architecture maintenance",
      "Core Web Vitals, PostHog/GA4 telemetry, and funnel tuning",
      "Direct principal-engineer collaboration via Slack or LINE",
    ],
  },
];

export default function ServicesView() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6 sm:py-20">
      <PageHeader
        badgeText="Services"
        titlePrefix="Clear scopes."
        titleBold="Built for business ROI."
        subtitle="Direct principal engineering without agency bloat—structured around fixed sprints or long-term product partnership."
        actions={
          <CTAButton href="/contact" variant="primary" size="sm">
            Discuss scope
          </CTAButton>
        }
      />

      <ServicesSection tiers={SERVICE_TIERS} />
    </div>
  );
}
