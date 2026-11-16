import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WorkView from "@/components/work";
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
    title: dict.work.metaTitle,
    description: dict.work.metaDescription,
    alternates: buildLocaleAlternates(locale, "/work"),
  };
}

export default async function LocalizedWorkPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = await getDictionary(locale);
  return <WorkView locale={locale} dict={dict.work} />;
}
