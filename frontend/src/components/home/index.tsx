import React from "react";
import type { Locale } from "@/lib/i18n";
import type { HomeDictionary } from "@/lib/i18n/types";
import HeroSection from "./components/hero-section";
import CapabilitiesGrid from "./components/capabilities-grid";

interface HomeViewProps {
  locale: Locale;
  dict: HomeDictionary;
}

export default function HomeView({ locale, dict }: HomeViewProps) {
  return (
    <div className="mx-auto max-w-6xl space-y-24 px-4 py-14 sm:px-6 sm:py-20">
      <HeroSection locale={locale} dict={dict} />
      <CapabilitiesGrid dict={dict} />
    </div>
  );
}
