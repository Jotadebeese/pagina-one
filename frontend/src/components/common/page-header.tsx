import React from "react";

interface PageHeaderProps {
  badgeText: string;
  titlePrefix: string;
  titleBold: string;
  subtitle: React.ReactNode;
  actions?: React.ReactNode;
}

/**
 * Standardized dashed-border header used at the top of agency pages.
 */
export default function PageHeader({
  badgeText,
  titlePrefix,
  titleBold,
  subtitle,
  actions,
}: PageHeaderProps) {
  return (
    <div className="border-border-color flex flex-col justify-between gap-4 border-b border-dashed pb-8 sm:flex-row sm:items-end">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-[#716860] uppercase">
          <span className="bg-utils-scent-orange h-2 w-2 rounded-full" />
          {badgeText}
        </div>
        <h1 className="text-foreground text-3xl font-extralight sm:text-5xl">
          {titlePrefix} <span className="font-semibold">{titleBold}</span>
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[#5c544d] sm:text-base">
          {subtitle}
        </p>
      </div>
      {actions && <div className="flex items-center gap-3">{actions}</div>}
    </div>
  );
}
