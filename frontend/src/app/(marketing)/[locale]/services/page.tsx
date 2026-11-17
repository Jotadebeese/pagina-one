import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicesView from "@/components/services";
import {
  buildLocaleAlternates,
  getDictionary,
  isValidLocale,
} from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    return {};
  }
  const dict = await getDictionary(locale);
  return {
    title: dict.services.metaTitle,
    description: dict.services.metaDescription,
    alternates: buildLocaleAlternates(locale, "/services"),
  };
}

async function ServicesLoader({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = await getDictionary(locale);
  return (
    <ServicesView
      locale={locale}
      dict={dict.services}
      comparisonDict={dict.home.comparison}
    />
  );
}

export default function LocalizedServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <ServicesLoader params={params} />
    </Suspense>
  );
}
