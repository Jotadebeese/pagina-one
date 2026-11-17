import React from "react";

interface ContactSectionProps {
  children: React.ReactNode;
}

/**
 * Wide container layout supporting the two-column brief form and direct fast-lane channels.
 */
export default function ContactSection({ children }: ContactSectionProps) {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6 sm:py-20">
      {children}
    </div>
  );
}
