import React from "react";
import PageHeader from "@/components/common/page-header";
import CTAButton from "@/components/common/cta-button";
import { localizePath, type Locale } from "@/lib/i18n";
import type { ServicesDictionary } from "@/lib/i18n/types";
import ServicesSection from "./layouts/services-section";

interface ServicesViewProps {
  locale: Locale;
  dict: ServicesDictionary;
}

export default function ServicesView({ locale, dict }: ServicesViewProps) {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6 sm:py-20">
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
    </div>
  );
}
