import React from "react";
import Image from "next/image";
import { ArrowRight, Terminal } from "lucide-react";
import CTAButton from "@/components/common/cta-button";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { HomeDictionary } from "@/lib/i18n/types";

interface HeroSectionProps {
  locale: Locale;
  dict: HomeDictionary;
}

/**
 * Two-column agency hero pairing Pagina's positioning with a live system blueprint card.
 */
export default function HeroSection({ locale, dict }: HeroSectionProps) {
  return (
    <section className="grid grid-cols-1 items-start gap-10 pt-4 sm:pt-10 lg:grid-cols-12 lg:gap-12">
      <div className="space-y-8 lg:col-span-7">
        <div className="border-border-color inline-flex items-center gap-2 rounded-full border border-dashed bg-white px-3 py-1 font-mono text-xs text-[#5c544d]">
          <span className="bg-utils-scent-orange h-2 w-2 rounded-full" />
          {dict.badge}
        </div>

        <div className="space-y-6">
          <Image
            src="/images/full_name_logo_no_space.svg"
            alt="Pagina"
            width={360}
            height={147}
            priority
            className="h-auto w-56 sm:w-72"
          />

          <h1 className="text-foreground max-w-3xl text-3xl leading-[1.15] font-extralight sm:text-5xl">
            {dict.heroTitlePrefix}{" "}
            <span className="decoration-utils-scent-orange font-semibold underline decoration-4 underline-offset-8">
              {dict.heroTitleHighlight}
            </span>{" "}
            {dict.heroTitleSuffix}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[#5c544d] sm:text-lg">
            {dict.heroDescription}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <CTAButton href={localizePath(locale, "/contact")} variant="primary">
            {dict.primaryCta}
            <ArrowRight className="h-4 w-4" />
          </CTAButton>
          <CTAButton href={localizePath(locale, "/work")} variant="secondary">
            {dict.secondaryCta}
          </CTAButton>
        </div>
      </div>

      {/* System Blueprint Card */}
      <aside className="border-border-color rounded-xl border bg-white p-1 lg:col-span-5">
        <div className="border-border-color space-y-5 rounded-lg border border-dashed bg-[#fafafa] p-5 sm:p-6">
          <div className="border-border-color flex items-center justify-between gap-2 border-b border-dashed pb-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs text-[#716860]">
              <Terminal className="text-utils-scent-orange h-3.5 w-3.5" />
              {dict.heroPanel.statusLabel}
            </span>
            <span className="bg-utils-scent-orange/15 text-foreground border-utils-scent-orange/40 rounded border px-2 py-0.5 font-mono text-[10px] font-semibold">
              {dict.heroPanel.statusValue}
            </span>
          </div>

          <div className="space-y-1.5">
            <h2 className="text-foreground text-lg font-semibold">
              {dict.heroPanel.title}
            </h2>
            <p className="text-xs leading-relaxed text-[#5c544d]">
              {dict.heroPanel.subtitle}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-3">
            {dict.heroPanel.metrics.map((metric) => (
              <div
                key={metric.label}
                className="border-border-color rounded border bg-white p-3"
              >
                <dt className="font-mono text-[10px] text-[#716860] uppercase">
                  {metric.label}
                </dt>
                <dd className="text-foreground mt-1 font-mono text-sm font-semibold">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="border-border-color border-t border-dashed pt-3">
            <span className="block font-mono text-[10px] text-[#716860] uppercase">
              {dict.heroPanel.stackLabel}
            </span>
            <p className="text-foreground mt-1 font-mono text-xs">
              {dict.heroPanel.stackValue}
            </p>
          </div>
        </div>
      </aside>
    </section>
  );
}
