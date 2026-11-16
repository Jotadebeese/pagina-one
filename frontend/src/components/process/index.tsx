import React from "react";
import PageHeader from "@/components/common/page-header";
import CTAButton from "@/components/common/cta-button";
import { localizePath, type Locale } from "@/lib/i18n";
import type { ProcessDictionary } from "@/lib/i18n/types";
import ProcessSection from "./layouts/process-section";

interface ProcessViewProps {
  locale: Locale;
  dict: ProcessDictionary;
}

export default function ProcessView({ locale, dict }: ProcessViewProps) {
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

      <ProcessSection steps={dict.steps} outputLabel={dict.outputLabel} />
    </div>
  );
}
