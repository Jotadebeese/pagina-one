import React from "react";
import type { ServiceTier } from "../types";

interface ServiceTierCardProps {
  tier: ServiceTier;
}

/**
 * Productized agency engagement tier card showing scope, timeline, and THB/USD range.
 */
export default function ServiceTierCard({ tier }: ServiceTierCardProps) {
  return (
    <article className="border-border-color flex flex-col justify-between space-y-6 rounded-lg border bg-white p-6">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs text-[#716860]">{tier.code}</span>
          <span className="border-border-color bg-background/70 rounded border px-2 py-0.5 font-mono text-[11px] text-[#181411]">
            {tier.timeline}
          </span>
        </div>

        <h2 className="text-foreground text-xl font-semibold">{tier.title}</h2>
        <p className="text-utils-scent-orange font-mono text-xs font-semibold">
          {tier.priceRange}
        </p>
        <p className="text-sm leading-relaxed text-[#5c544d]">{tier.summary}</p>
      </div>

      <ul className="border-border-color space-y-2 border-t border-dashed pt-4 text-xs text-[#5c544d]">
        {tier.deliverables.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <span className="bg-utils-scent-orange mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
