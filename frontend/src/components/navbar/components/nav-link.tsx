"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export default function NavLink({ href, children, className }: NavLinkProps) {
  const pathname = usePathname();
  const isLocaleRoot = href === "/en" || href === "/th" || href === "/";
  const isActive =
    pathname === href ||
    (!isLocaleRoot && pathname.startsWith(`${href}/`));

  return (
    <Link
      href={href}
      className={cn(
        "rounded px-2.5 py-1.5 text-xs font-medium transition-colors sm:px-3 sm:text-sm",
        isActive
          ? "bg-foreground text-background"
          : "text-foreground/70 hover:text-foreground",
        className,
      )}
    >
      {children}
    </Link>
  );
}
