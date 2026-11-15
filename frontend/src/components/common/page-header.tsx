import React from "react";

interface PageHeaderProps {
  badgeText: string;
  badgeIcon?: React.ReactNode;
  titlePrefix: string;
  titleBold: string;
  subtitle: React.ReactNode;
  actions?: React.ReactNode;
}

export default function PageHeader({
  badgeText,
  badgeIcon,
  titlePrefix,
  titleBold,
  subtitle,
  actions,
}: PageHeaderProps) {
  return (
    <div className="border-border-color flex flex-col justify-between gap-4 border-b border-dashed pb-6 sm:flex-row sm:items-center">
      <div>
        <div className="mb-1 inline-flex items-center gap-2 font-mono text-xs uppercase text-[#716860]">
          {badgeIcon || (
            <span className="bg-utils-scent-orange h-2 w-2 rounded-full" />
          )}
          {badgeText}
        </div>
        <h1 className="text-foreground text-2xl font-light sm:text-3xl">
          {titlePrefix} <span className="font-bold">{titleBold}</span>
        </h1>
        <p className="mt-1 text-xs text-[#5c544d] sm:text-sm">{subtitle}</p>
      </div>
      {actions && <div className="flex items-center gap-3">{actions}</div>}
    </div>
  );
}
