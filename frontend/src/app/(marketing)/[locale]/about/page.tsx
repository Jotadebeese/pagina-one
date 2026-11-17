import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AboutView from "@/components/about";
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
    title: dict.about.metaTitle,
    description: dict.about.metaDescription,
    alternates: buildLocaleAlternates(locale, "/about"),
  };
}

async function AboutLoader({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = await getDictionary(locale);
  return <AboutView locale={locale} dict={dict.about} />;
}

export default function LocalizedAboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <AboutLoader params={params} />
    </Suspense>
  );
}
