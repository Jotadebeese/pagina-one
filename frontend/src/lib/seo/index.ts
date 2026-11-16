/**
 * Returns the canonical site URL from environment config with a safe localhost fallback.
 */
export function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
    /\/+$/,
    "",
  );
}

/**
 * Builds ProfessionalService structured data for the Pagina studio.
 */
export function buildAgencyJsonLd() {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Pagina",
    url,
    description:
      "Software and web engineering studio building custom web applications, booking and operations platforms, and automated systems in Thailand and globally.",
    areaServed: ["TH", "AU", "Global"],
    sameAs: ["https://jotadebeese.com"],
  };
}

/**
 * Builds WebSite structured data for search engines.
 */
export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Pagina",
    url: getSiteUrl(),
  };
}

/**
 * Builds CreativeWork structured data for individual case studies.
 */
export function buildCaseStudyJsonLd({
  title,
  description,
  url,
  datePublished,
}: {
  title: string;
  description: string;
  url: string;
  datePublished?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: title,
    description,
    url,
    ...(datePublished ? { datePublished } : {}),
    creator: {
      "@type": "Organization",
      name: "Pagina",
      url: getSiteUrl(),
    },
  };
}
