import React from "react";
import CTAButton from "@/components/common/cta-button";
import PageHeader from "@/components/common/page-header";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { AboutDictionary } from "@/lib/i18n/types";
import AboutPrinciples from "./components/about-principles";
import AboutSection from "./layouts/about-section";

interface AboutViewProps {
  locale: Locale;
  dict: AboutDictionary;
}

export default function AboutView({ locale, dict }: AboutViewProps) {
  return (
    <AboutSection>
      <PageHeader
        badgeText={dict.badge}
        titlePrefix={dict.titlePrefix}
        titleBold={dict.titleBold}
        subtitle={dict.subtitle}
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="border-border-color space-y-4 rounded-lg border bg-white p-6 sm:p-8 lg:col-span-7">
          <h2 className="text-foreground text-xl font-semibold">
            {dict.storyTitle}
          </h2>
          {dict.storyParagraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-sm leading-relaxed text-[#5c544d] sm:text-base"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <aside className="space-y-6 lg:col-span-5">
          <dl className="grid grid-cols-2 gap-4">
            {dict.stats.map((stat) => (
              <div
                key={stat.label}
                className="border-border-color rounded-lg border bg-white p-4"
              >
                <dt className="font-mono text-[10px] text-[#716860] uppercase">
                  {stat.label}
                </dt>
                <dd className="text-foreground mt-1.5 font-mono text-base font-semibold">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="border-border-color bg-utils-scent-gray-01/30 space-y-4 rounded-lg border border-dashed p-6">
            <h2 className="font-mono text-xs text-[#716860] uppercase">
              {dict.stackTitle}
            </h2>
            <div className="space-y-3">
              {dict.stackGroups.map((group) => (
                <div key={group.category} className="space-y-1.5">
                  <p className="text-foreground font-mono text-xs font-semibold">
                    {group.category}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="border-border-color rounded border bg-white px-2 py-0.5 font-mono text-[11px] text-[#5c544d]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <AboutPrinciples title={dict.principlesTitle} principles={dict.principles} />

      <div className="border-border-color flex flex-col justify-between gap-4 rounded-lg border border-dashed bg-white p-6 sm:flex-row sm:items-center sm:p-8">
        <p className="text-foreground text-lg font-medium">{dict.ctaTitle}</p>
        <CTAButton
          href={localizePath(locale, "/contact")}
          variant="primary"
          size="sm"
        >
          {dict.ctaButton}
        </CTAButton>
      </div>
    </AboutSection>
  );
}
