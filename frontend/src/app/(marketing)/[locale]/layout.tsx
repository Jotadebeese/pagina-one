import React from "react";
import { notFound } from "next/navigation";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { getDictionary, isValidLocale, locales } from "@/lib/i18n";
import { buildAgencyJsonLd, buildWebSiteJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = await getDictionary(locale);
  const jsonLd = [buildAgencyJsonLd(), buildWebSiteJsonLd()];

  return (
    <div
      lang={locale}
      className="bg-background text-foreground flex min-h-dvh flex-col"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar locale={locale} dict={dict.nav} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} dict={dict.footer} navDict={dict.nav} />
    </div>
  );
}
