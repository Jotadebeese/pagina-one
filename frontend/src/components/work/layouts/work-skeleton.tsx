import React from "react";

/**
 * Loading skeleton mirroring the WorkView header and two-column grid layout.
 */
export default function WorkSkeleton() {
  return (
    <div className="mx-auto max-w-6xl animate-pulse space-y-12 px-4 py-14 sm:px-6 sm:py-20">
      <div className="border-border-color space-y-4 border-b border-dashed pb-8">
        <div className="h-3.5 w-28 rounded bg-[#d9d4cf]" />
        <div className="h-10 w-80 max-w-full rounded bg-[#d9d4cf]" />
        <div className="h-4 w-96 max-w-full rounded bg-[#e2ded9]" />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {[0, 1].map((idx) => (
          <div
            key={idx}
            className="border-border-color space-y-4 rounded-lg border bg-white p-6 sm:p-8"
          >
            <div className="h-3.5 w-36 rounded bg-[#e2ded9]" />
            <div className="h-7 w-52 rounded bg-[#d9d4cf]" />
            <div className="space-y-2">
              <div className="h-4 w-full rounded bg-[#e2ded9]" />
              <div className="h-4 w-4/5 rounded bg-[#e2ded9]" />
            </div>
            <div className="border-border-color border-t border-dashed pt-4">
              <div className="h-4 w-24 rounded bg-[#d9d4cf]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
