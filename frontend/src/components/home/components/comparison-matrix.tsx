import React from "react";
import type { ComparisonDictionary } from "@/lib/i18n/types";
import HomeSection from "../layouts/home-section";

interface ComparisonMatrixProps {
  dict: ComparisonDictionary;
}

/**
 * Container-query responsive table comparing Pagina against local template shops
 * and high-overhead enterprise consultancies.
 */
export default function ComparisonMatrix({ dict }: ComparisonMatrixProps) {
  const tableVars = {
    "--label-2": `"${dict.colPagina}"`,
    "--label-3": `"${dict.colTemplates}"`,
    "--label-4": `"${dict.colEnterprise}"`,
  } as React.CSSProperties;

  return (
    <HomeSection>
      <div className="space-y-2">
        <p className="font-mono text-xs tracking-widest text-[#716860] uppercase">
          {dict.eyebrow}
        </p>
        <h2 className="text-foreground text-2xl font-light sm:text-3xl">
          {dict.titlePrefix}{" "}
          <span className="font-semibold">{dict.titleBold}</span>
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-[#5c544d]">
          {dict.subtitle}
        </p>
      </div>

      <div
        tabIndex={0}
        role="region"
        aria-labelledby="comparison-caption"
        className="comparison-table-wrapper border-border-color rounded-lg border bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181411]"
      >
        <table style={tableVars} className="text-left text-sm">
          <caption id="comparison-caption" className="visually-hidden">
            {dict.caption}
          </caption>
          <thead className="border-border-color bg-[#eeeeee] font-mono text-xs text-[#5c544d] uppercase">
            <tr>
              <th
                scope="col"
                className="border-border-color border-b border-dashed px-4 py-3.5 font-semibold"
              >
                {dict.colCriterion}
              </th>
              <th
                scope="col"
                className="border-border-color bg-utils-scent-orange/15 text-foreground border-b border-dashed px-4 py-3.5 font-bold"
              >
                {dict.colPagina}
              </th>
              <th
                scope="col"
                className="border-border-color border-b border-dashed px-4 py-3.5 font-semibold"
              >
                {dict.colTemplates}
              </th>
              <th
                scope="col"
                className="border-border-color border-b border-dashed px-4 py-3.5 font-semibold"
              >
                {dict.colEnterprise}
              </th>
            </tr>
          </thead>
          <tbody className="divide-border-color divide-y divide-dashed">
            {dict.rows.map((row) => (
              <tr key={row.criterion}>
                <th
                  scope="row"
                  className="text-foreground px-4 py-3.5 font-mono text-xs font-semibold"
                >
                  {row.criterion}
                </th>
                <td className="bg-utils-scent-orange/5 text-foreground px-4 py-3.5 font-medium">
                  {row.pagina}
                </td>
                <td className="px-4 py-3.5 text-[#5c544d]">{row.templates}</td>
                <td className="px-4 py-3.5 text-[#5c544d]">{row.enterprise}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </HomeSection>
  );
}
