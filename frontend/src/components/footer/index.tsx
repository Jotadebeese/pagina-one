import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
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
          <span>— Web apps, systems &amp; digital platforms.</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <Link href="/work" className="hover:text-foreground underline">
            Work
          </Link>
          <Link href="/services" className="hover:text-foreground underline">
            Services
          </Link>
          <Link href="/process" className="hover:text-foreground underline">
            Process
          </Link>
          <Link href="/contact" className="hover:text-foreground underline">
            Contact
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
