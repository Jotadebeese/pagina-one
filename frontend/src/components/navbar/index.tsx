import React from "react";
import Link from "next/link";
import Image from "next/image";
import NavLink from "./components/nav-link";

export default function Navbar() {
  return (
    <header className="border-border-color bg-background/85 sticky top-0 z-40 border-b border-dashed backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-3">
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
          className="flex items-center gap-1 sm:gap-2"
        >
          <NavLink href="/work">Work</NavLink>
          <NavLink href="/services">Services</NavLink>
          <NavLink href="/process">Process</NavLink>
          <NavLink href="/contact">Contact</NavLink>
        </nav>
      </div>
    </header>
  );
}
