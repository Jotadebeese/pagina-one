import React from "react";
import HeroSection from "./components/hero-section";
import CapabilitiesGrid from "./components/capabilities-grid";

export default function HomeView() {
  return (
    <div className="mx-auto max-w-6xl space-y-24 px-4 py-14 sm:px-6 sm:py-20">
      <HeroSection />
      <CapabilitiesGrid />
    </div>
  );
}
