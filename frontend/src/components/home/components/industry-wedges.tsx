import React from "react";
import type { HomeDictionary } from "@/lib/i18n/types";
import HomeSection from "../layouts/home-section";

interface IndustryWedgesProps {
  dict: HomeDictionary;
}

/**
 * Targeted buyer tracks explaining the exact business pains Pagina solves.
 */
export default function IndustryWedges({ dict }: IndustryWedgesProps) {
  return (
    <HomeSection>
      <div className="space-y-2">
        <p className="font-mono text-xs tracking-widest text-[#716860] uppercase">
          {dict.wedges.eyebrow}
        </p>
        <h2 className="text-foreground text-2xl font-light sm:text-3xl">
          {dict.wedges.titlePrefix}{" "}
          <span className="font-semibold">{dict.wedges.titleBold}</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {dict.wedges.items.map((wedge) => (
          <article
            key={wedge.code}
            className="border-border-color flex flex-col justify-between space-y-5 rounded-lg border bg-white p-6"
          >
            <div className="space-y-3">
              <span className="font-mono text-xs text-[#716860]">
                {wedge.code}
              </span>
              <h3 className="text-foreground text-lg font-semibold">
                {wedge.title}
              </h3>
              <p className="border-border-color bg-background/60 rounded border border-dashed p-3 text-xs leading-relaxed text-[#5c544d]">
                {wedge.pain}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[#181411]">
              {wedge.solution}
            </p>
          </article>
        ))}
      </div>
    </HomeSection>
  );
}
