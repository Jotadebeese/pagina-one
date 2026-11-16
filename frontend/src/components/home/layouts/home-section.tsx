import React from "react";
import { cn } from "@/lib/utils";

interface HomeSectionProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Shared layout container for homepage sections with dashed top separation when needed.
 */
export default function HomeSection({ children, className }: HomeSectionProps) {
  return (
    <section
      className={cn(
        "border-border-color space-y-8 border-t border-dashed pt-16",
        className,
      )}
    >
      {children}
    </section>
  );
}
