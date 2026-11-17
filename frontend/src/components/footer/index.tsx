import React from "react";
import Link from "next/link";
import Image from "next/image";
import { localizePath, type Locale } from "@/lib/i18n";
import type { FooterDictionary, NavDictionary } from "@/lib/i18n/types";

interface FooterProps {
  locale: Locale;
  dict: FooterDictionary;
  navDict: NavDictionary;
}

export default function Footer({ locale, dict, navDict }: FooterProps) {
  return (
    <footer className="border-border-color bg-utils-scent-gray-01/30 mt-20 border-t border-dashed py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-xs text-[#5c544d] sm:flex-row sm:px-6">
        <div className="flex items-center gap-3">
          <Image
            src="/images/square_logo.svg"
            alt="Pagina mark"
            width={20}
            height={20}
          />
          <span className="text-foreground font-semibold">PAGINA</span>
          <span>— {dict.tagline}</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <Link
            href={localizePath(locale, "/work")}
            className="hover:text-foreground underline"
          >
            {navDict.work}
          </Link>
          <Link
            href={localizePath(locale, "/services")}
            className="hover:text-foreground underline"
          >
            {navDict.services}
          </Link>
          <Link
            href={localizePath(locale, "/process")}
            className="hover:text-foreground underline"
          >
            {navDict.process}
          </Link>
          <Link
            href={localizePath(locale, "/about")}
            className="hover:text-foreground underline"
          >
            {navDict.about}
          </Link>
          <Link
            href={localizePath(locale, "/contact")}
            className="hover:text-foreground underline"
          >
            {navDict.contact}
          </Link>
          <a
            href="https://jotadebeese.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground font-mono underline"
          >
            jotadebeese.com
          </a>
        </div>
      </div>
    </footer>
  );
}
