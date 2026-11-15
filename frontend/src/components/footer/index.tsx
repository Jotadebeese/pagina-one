import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-border-color bg-utils-scent-gray-01/30 border-t border-dashed py-6 text-center text-xs text-[#716860]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row">
        <p>© {new Date().getFullYear()} Pagina — Precision Contractor Invoicing</p>
        <div className="flex items-center gap-4">
          <Link href="/" className="hover:text-foreground underline">
            Home
          </Link>
          <a
            href="https://jotadebeese.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-foreground font-mono underline"
          >
            jotadebeese.com
          </a>
        </div>
      </div>
    </footer>
  );
}
