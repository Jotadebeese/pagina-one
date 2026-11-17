"use client";

import React, { useState } from "react";
import CTAButton from "@/components/common/cta-button";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { RoiCalculatorDictionary } from "@/lib/i18n/types";
import HomeSection from "../layouts/home-section";

interface RoiCalculatorProps {
  locale: Locale;
  dict: RoiCalculatorDictionary;
}

const THB_PER_USD = 34;

/**
 * Interactive estimator quantifying annual savings from shifting OTA bookings
 * to direct channels and automating manual weekly admin tasks.
 */
export default function RoiCalculator({ locale, dict }: RoiCalculatorProps) {
  const [monthlyRevenueThb, setMonthlyRevenueThb] = useState(450000);
  const [otaSharePct, setOtaSharePct] = useState(60);
  const [otaFeePct, setOtaFeePct] = useState(18);
  const [adminHoursWeek, setAdminHoursWeek] = useState(10);

  // Conservative 35% shift of current OTA volume to direct bookings + 60% admin time saved
  const annualOtaVolume = monthlyRevenueThb * 12 * (otaSharePct / 100);
  const annualCommissionSavedThb = Math.round(
    annualOtaVolume * 0.35 * (otaFeePct / 100),
  );
  const annualHoursSaved = Math.round(adminHoursWeek * 52 * 0.6);
  const annualLaborValueThb = annualHoursSaved * 450;
  const totalAnnualMarginThb = annualCommissionSavedThb + annualLaborValueThb;
  const totalAnnualMarginUsd = Math.round(totalAnnualMarginThb / THB_PER_USD);

  const paybackMonths = Math.max(
    1,
    Math.min(18, Math.round((220000 / Math.max(1, totalAnnualMarginThb)) * 12)),
  );

  return (
    <HomeSection>
      <div className="space-y-2">
        <p className="font-mono text-xs tracking-widest text-[#716860] uppercase">
          {dict.eyebrow}
        </p>
        <h2 className="text-foreground text-2xl font-light sm:text-3xl">
          {dict.titlePrefix}{" "}
          <span className="font-semibold">{dict.titleBold}</span>
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-[#5c544d]">
          {dict.subtitle}
        </p>
      </div>

      <div className="border-border-color grid grid-cols-1 gap-8 rounded-lg border bg-white p-6 sm:p-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs">
              <label
                htmlFor="roi-revenue"
                className="text-foreground font-mono uppercase"
              >
                {dict.monthlyRevenueLabel}
              </label>
              <span className="text-foreground font-mono font-semibold">
                ฿{monthlyRevenueThb.toLocaleString("en-US")}
              </span>
            </div>
            <input
              id="roi-revenue"
              type="range"
              min={100000}
              max={2000000}
              step={50000}
              value={monthlyRevenueThb}
              onChange={(e) => setMonthlyRevenueThb(Number(e.target.value))}
              className="w-full accent-[#ff9900]"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs">
              <label
                htmlFor="roi-ota-share"
                className="text-foreground font-mono uppercase"
              >
                {dict.otaShareLabel}
              </label>
              <span className="text-foreground font-mono font-semibold">
                {otaSharePct}%
              </span>
            </div>
            <input
              id="roi-ota-share"
              type="range"
              min={10}
              max={95}
              step={5}
              value={otaSharePct}
              onChange={(e) => setOtaSharePct(Number(e.target.value))}
              className="w-full accent-[#ff9900]"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs">
              <label
                htmlFor="roi-ota-fee"
                className="text-foreground font-mono uppercase"
              >
                {dict.otaFeeLabel}
              </label>
              <span className="text-foreground font-mono font-semibold">
                {otaFeePct}%
              </span>
            </div>
            <input
              id="roi-ota-fee"
              type="range"
              min={10}
              max={25}
              step={1}
              value={otaFeePct}
              onChange={(e) => setOtaFeePct(Number(e.target.value))}
              className="w-full accent-[#ff9900]"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs">
              <label
                htmlFor="roi-admin-hours"
                className="text-foreground font-mono uppercase"
              >
                {dict.adminHoursLabel}
              </label>
              <span className="text-foreground font-mono font-semibold">
                {adminHoursWeek} hrs/wk
              </span>
            </div>
            <input
              id="roi-admin-hours"
              type="range"
              min={2}
              max={40}
              step={1}
              value={adminHoursWeek}
              onChange={(e) => setAdminHoursWeek(Number(e.target.value))}
              className="w-full accent-[#ff9900]"
            />
          </div>
        </div>

        <div className="border-border-color bg-background/70 flex flex-col justify-between space-y-6 rounded-lg border border-dashed p-5 lg:col-span-5">
          <div className="space-y-4">
            <div>
              <p className="font-mono text-[11px] text-[#716860] uppercase">
                {dict.annualMarginRecoveredLabel}
              </p>
              <p className="text-foreground mt-1 font-mono text-3xl font-bold">
                ฿{totalAnnualMarginThb.toLocaleString("en-US")}
              </p>
              <p className="font-mono text-xs text-[#5c544d]">
                (~${totalAnnualMarginUsd.toLocaleString("en-US")} USD / year)
              </p>
            </div>

            <div className="border-border-color grid grid-cols-2 gap-3 border-t border-dashed pt-4">
              <div>
                <p className="font-mono text-[10px] text-[#716860] uppercase">
                  {dict.hoursSavedLabel}
                </p>
                <p className="text-foreground mt-1 font-mono text-base font-semibold">
                  {annualHoursSaved} hrs
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-[#716860] uppercase">
                  {dict.paybackLabel}
                </p>
                <p className="text-utils-scent-orange mt-1 font-mono text-base font-bold">
                  ~{paybackMonths} {locale === "th" ? "เดือน" : "mo"}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <CTAButton
              href={localizePath(locale, "/contact")}
              variant="primary"
              size="sm"
              className="w-full"
            >
              {dict.cta}
            </CTAButton>
            <p className="text-[11px] leading-snug text-[#716860]">
              {dict.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </HomeSection>
  );
}
