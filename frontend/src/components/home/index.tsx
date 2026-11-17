import React from "react";
import { getProjects } from "@/components/work/utils/projects-data";
import type { Locale } from "@/lib/i18n/config";
import type { HomeDictionary, WorkDictionary } from "@/lib/i18n/types";
import CapabilitiesGrid from "./components/capabilities-grid";
import ComparisonMatrix from "./components/comparison-matrix";
import FeaturedWork from "./components/featured-work";
import HeroSection from "./components/hero-section";
import HomeCtaBanner from "./components/home-cta-banner";
import IndustryWedges from "./components/industry-wedges";
import RoiCalculator from "./components/roi-calculator";

interface HomeViewProps {
  locale: Locale;
  dict: HomeDictionary;
  workDict: WorkDictionary;
}

export default async function HomeView({
  locale,
  dict,
  workDict,
}: HomeViewProps) {
  const projects = await getProjects(locale);

  return (
    <div className="mx-auto max-w-6xl space-y-24 px-4 py-14 sm:px-6 sm:py-20">
      <HeroSection locale={locale} dict={dict} />
      <FeaturedWork
        locale={locale}
        dict={dict}
        workDict={workDict}
        projects={projects}
      />
      <IndustryWedges dict={dict} />
      <CapabilitiesGrid dict={dict} />
      <ComparisonMatrix dict={dict.comparison} />
      <RoiCalculator locale={locale} dict={dict.roi} />
      <HomeCtaBanner locale={locale} dict={dict} />
    </div>
  );
}
