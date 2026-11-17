import React from "react";
import { ArrowRight } from "lucide-react";
import CTAButton from "@/components/common/cta-button";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { HomeDictionary } from "@/lib/i18n/types";

interface HomeCtaBannerProps {
  locale: Locale;
  dict: HomeDictionary;
}

/**
 * Closing call-to-action banner encouraging direct engineer-to-client scoping.
 */
export default function HomeCtaBanner({ locale, dict }: HomeCtaBannerProps) {
  return (
    <section className="border-border-color bg-utils-scent-gray-01/35 rounded-xl border border-dashed p-8 sm:p-12">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#716860] uppercase">
            <span className="bg-utils-scent-orange h-2 w-2 rounded-full" />
            {dict.ctaBanner.eyebrow}
          </div>
          <h2 className="text-foreground text-2xl font-light sm:text-4xl">
            {dict.ctaBanner.titlePrefix}{" "}
            <span className="font-semibold">{dict.ctaBanner.titleBold}</span>
          </h2>
          <p className="text-sm leading-relaxed text-[#5c544d] sm:text-base">
            {dict.ctaBanner.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <CTAButton href={localizePath(locale, "/contact")} variant="primary">
            {dict.ctaBanner.primaryCta}
            <ArrowRight className="h-4 w-4" />
          </CTAButton>
          <CTAButton href={localizePath(locale, "/process")} variant="secondary">
            {dict.ctaBanner.secondaryCta}
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
