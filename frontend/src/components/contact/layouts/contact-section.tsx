import React from "react";

interface ContactSectionProps {
  children: React.ReactNode;
}

/**
 * Centered layout container for the contact header and brief intake form.
 */
export default function ContactSection({ children }: ContactSectionProps) {
  return (
    <div className="mx-auto max-w-4xl space-y-12 px-4 py-14 sm:px-6 sm:py-20">
      {children}
    </div>
  );
}
