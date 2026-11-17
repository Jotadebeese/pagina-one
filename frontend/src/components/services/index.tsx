import React from "react";
import PageHeader from "@/components/common/page-header";
import CTAButton from "@/components/common/cta-button";
import ComparisonMatrix from "@/components/home/components/comparison-matrix";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { ComparisonDictionary, ServicesDictionary } from "@/lib/i18n/types";
import ServicesSection from "./layouts/services-section";

interface ServicesViewProps {
  locale: Locale;
  dict: ServicesDictionary;
  comparisonDict: ComparisonDictionary;
}

export default function ServicesView({
  locale,
  dict,
  comparisonDict,
}: ServicesViewProps) {
  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-14 sm:px-6 sm:py-20">
      <PageHeader
        badgeText={dict.badge}
        titlePrefix={dict.titlePrefix}
        titleBold={dict.titleBold}
        subtitle={dict.subtitle}
        actions={
          <CTAButton
            href={localizePath(locale, "/contact")}
            variant="primary"
            size="sm"
          >
            {dict.headerCta}
          </CTAButton>
        }
      />

      <ServicesSection tiers={dict.tiers} />
      <ComparisonMatrix dict={comparisonDict} />
    </div>
  );
}
