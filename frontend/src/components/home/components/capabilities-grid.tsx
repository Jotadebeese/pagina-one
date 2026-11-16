import React from "react";
import { Cpu, Globe, Layers } from "lucide-react";
import HomeSection from "../layouts/home-section";
import type { CapabilityItem } from "../types";

const CAPABILITIES: CapabilityItem[] = [
  {
    icon: Globe,
    code: "01 / WEB APPS",
    title: "Custom Web Applications",
    description:
      "Fast, tailored Next.js and TypeScript web applications designed around real business workflows instead of rigid templates.",
  },
  {
    icon: Layers,
    code: "02 / PLATFORMS",
    title: "Booking & Operations Systems",
    description:
      "End-to-end customer portals, property & hospitality booking platforms, inventory dashboards, and internal tools.",
  },
  {
    icon: Cpu,
    code: "03 / ARCHITECTURE",
    title: "Backend APIs & Automation",
    description:
      "Reliable databases, payment integrations, automated notifications, and high-performance services built to scale cleanly.",
  },
];

/**
 * Three-pillar engineering capabilities grid displayed on the agency landing page.
 */
export default function CapabilitiesGrid() {
  return (
    <HomeSection>
      <div className="space-y-2">
        <p className="font-mono text-xs tracking-widest text-[#716860] uppercase">
          What we build
        </p>
        <h2 className="text-foreground text-2xl font-light sm:text-3xl">
          Practical engineering.{" "}
          <span className="font-semibold">Zero template bloat.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {CAPABILITIES.map(({ icon: Icon, code, title, description }) => (
          <div
            key={code}
            className="border-border-color space-y-3 rounded-lg border bg-white p-6"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#716860]">{code}</span>
              <Icon className="text-utils-scent-orange h-4 w-4" />
            </div>
            <h3 className="text-foreground text-lg font-semibold">{title}</h3>
            <p className="text-sm leading-relaxed text-[#5c544d]">
              {description}
            </p>
          </div>
        ))}
      </div>
    </HomeSection>
  );
}
