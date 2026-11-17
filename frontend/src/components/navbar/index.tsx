import React, { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { localizePath, type Locale } from "@/lib/i18n";
import type { NavDictionary } from "@/lib/i18n/types";
import NavLink from "./components/nav-link";
import LocaleSwitcher from "./components/locale-switcher";

interface NavbarProps {
  locale: Locale;
  dict: NavDictionary;
}

export default function Navbar({ locale, dict }: NavbarProps) {
  return (
    <header className="border-border-color bg-background/85 sticky top-0 z-40 border-b border-dashed backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
        <Link
          href={localizePath(locale, "/")}
          className="group flex shrink-0 items-center gap-2.5 sm:gap-3"
        >
          <Image
            src="/images/square_logo.svg"
            alt="Pagina mark"
            width={28}
            height={28}
            className="transition-transform group-hover:scale-105"
          />
          <span className="text-foreground text-lg font-bold tracking-tight">
            PAGINA
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-0.5 sm:gap-1.5"
        >
          <Suspense fallback={null}>
            <NavLink href={localizePath(locale, "/work")}>{dict.work}</NavLink>
            <NavLink href={localizePath(locale, "/services")}>
              {dict.services}
            </NavLink>
            <NavLink href={localizePath(locale, "/process")}>
              {dict.process}
            </NavLink>
            <NavLink href={localizePath(locale, "/about")}>{dict.about}</NavLink>
            <NavLink href={localizePath(locale, "/contact")}>
              {dict.contact}
            </NavLink>
            <LocaleSwitcher
              currentLocale={locale}
              label={dict.switchLabel}
            />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}
