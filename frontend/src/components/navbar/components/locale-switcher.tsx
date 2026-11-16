"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

interface LocaleSwitcherProps {
  currentLocale: Locale;
  label?: string;
}

/**
 * Swaps the active /en or /th path prefix while preserving the current route segment.
 */
export default function LocaleSwitcher({
  currentLocale,
  label = "Switch language",
}: LocaleSwitcherProps) {
  const pathname = usePathname() || `/${currentLocale}`;

  function buildTargetPath(targetLocale: Locale): string {
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length > 0 && (locales as readonly string[]).includes(segments[0])) {
      segments[0] = targetLocale;
      return `/${segments.join("/")}`;
    }
    return `/${targetLocale}${pathname === "/" ? "" : pathname}`;
  }

  return (
    <div
      role="group"
      aria-label={label}
      className="border-border-color ml-1 inline-flex items-center rounded border bg-white p-0.5 font-mono text-[11px] sm:ml-2"
    >
      {locales.map((loc) => {
        const isActive = loc === currentLocale;
        return (
          <Link
            key={loc}
            href={buildTargetPath(loc)}
            hrefLang={loc}
            aria-current={isActive ? "true" : undefined}
            className={cn(
              "rounded px-2 py-1 uppercase transition-colors",
              isActive
                ? "bg-foreground text-background font-semibold"
                : "text-[#5c544d] hover:text-foreground",
            )}
          >
            {loc}
          </Link>
        );
      })}
    </div>
  );
}
