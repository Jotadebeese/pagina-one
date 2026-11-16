import React from "react";
import { Cpu, Globe, Layers } from "lucide-react";
import type { HomeDictionary } from "@/lib/i18n/types";
import HomeSection from "../layouts/home-section";
import type { CapabilityItem } from "../types";

const CAPABILITY_ICONS = [Globe, Layers, Cpu] as const;

interface CapabilitiesGridProps {
  dict: HomeDictionary;
}

/**
 * Three-pillar engineering capabilities grid displayed on the agency landing page.
 */
export default function CapabilitiesGrid({ dict }: CapabilitiesGridProps) {
  const items: CapabilityItem[] = dict.capabilities.map((cap, idx) => ({
    icon: CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length],
    ...cap,
  }));

  return (
    <HomeSection>
      <div className="space-y-2">
        <p className="font-mono text-xs tracking-widest text-[#716860] uppercase">
          {dict.capabilitiesEyebrow}
        </p>
        <h2 className="text-foreground text-2xl font-light sm:text-3xl">
          {dict.capabilitiesTitlePrefix}{" "}
          <span className="font-semibold">{dict.capabilitiesTitleBold}</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {items.map(({ icon: Icon, code, title, description }) => (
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
