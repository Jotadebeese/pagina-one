import React from "react";

interface AboutSectionProps {
  children: React.ReactNode;
}

/**
 * Root container spacing for the About view.
 */
export default function AboutSection({ children }: AboutSectionProps) {
  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-14 sm:px-6 sm:py-20">
      {children}
    </div>
  );
}
