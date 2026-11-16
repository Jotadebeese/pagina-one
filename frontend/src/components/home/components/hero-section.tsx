import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import CTAButton from "@/components/common/cta-button";
import { localizePath, type Locale } from "@/lib/i18n";
import type { HomeDictionary } from "@/lib/i18n/types";

interface HeroSectionProps {
  locale: Locale;
  dict: HomeDictionary;
}

/**
 * Hero section introducing Pagina's positioning for custom web apps and systems.
 */
export default function HeroSection({ locale, dict }: HeroSectionProps) {
  return (
    <section className="space-y-8 pt-4 sm:pt-10">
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
          className="h-auto w-56 sm:w-80"
        />

        <h1 className="text-foreground max-w-3xl text-3xl leading-[1.15] font-extralight sm:text-5xl lg:text-6xl">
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

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <CTAButton href={localizePath(locale, "/contact")} variant="primary">
          {dict.primaryCta}
          <ArrowRight className="h-4 w-4" />
        </CTAButton>
        <CTAButton href={localizePath(locale, "/work")} variant="secondary">
          {dict.secondaryCta}
        </CTAButton>
      </div>
    </section>
  );
}
