import React from "react";
import ServiceTierCard from "../components/service-tier-card";
import type { ServiceTier } from "../types";

interface ServicesSectionProps {
  tiers: ServiceTier[];
}

/**
 * Three-column layout for Pagina's productized service tiers.
 */
export default function ServicesSection({ tiers }: ServicesSectionProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {tiers.map((tier) => (
        <ServiceTierCard key={tier.code} tier={tier} />
      ))}
    </div>
  );
}
