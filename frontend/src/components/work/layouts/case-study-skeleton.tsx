import React from "react";

/**
 * Loading skeleton mirroring CaseStudyDetail layout.
 */
export default function CaseStudySkeleton() {
  return (
    <div className="mx-auto max-w-4xl animate-pulse space-y-12 px-4 py-14 sm:px-6 sm:py-20">
      <div className="border-border-color space-y-4 border-b border-dashed pb-8">
        <div className="h-3.5 w-32 rounded bg-[#d9d4cf]" />
        <div className="h-10 w-80 max-w-full rounded bg-[#d9d4cf]" />
        <div className="h-4 w-full max-w-xl rounded bg-[#e2ded9]" />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {[0, 1].map((idx) => (
          <div
            key={idx}
            className="border-border-color space-y-3 rounded-lg border bg-white p-6"
          >
            <div className="h-3.5 w-36 rounded bg-[#e2ded9]" />
            <div className="h-4 w-full rounded bg-[#e2ded9]" />
            <div className="h-4 w-4/5 rounded bg-[#e2ded9]" />
          </div>
        ))}
      </div>
    </div>
  );
}
