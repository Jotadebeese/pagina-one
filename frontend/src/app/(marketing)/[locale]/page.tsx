import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomeView from "@/components/home";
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
    title: {
      absolute: dict.meta.defaultTitle,
    },
    description: dict.meta.description,
    alternates: buildLocaleAlternates(locale, "/"),
  };
}

async function HomeLoader({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = await getDictionary(locale);
  return <HomeView locale={locale} dict={dict.home} workDict={dict.work} />;
}

export default function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <HomeLoader params={params} />
    </Suspense>
  );
}
