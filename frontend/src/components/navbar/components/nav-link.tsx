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
  const isActive =
    pathname === href || (href !== "/dashboard" && pathname.startsWith(href));

  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2 rounded px-3 py-1.5 text-xs font-medium transition-colors",
        isActive
          ? "bg-foreground text-background"
          : "text-foreground/70 hover:bg-background hover:text-foreground",
        className,
      )}
    >
      {children}
    </Link>
  );
}
