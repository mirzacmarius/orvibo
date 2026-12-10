import "../../styles/orvibo.css";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { DocumentLang } from "@/components/orvibo/layout/DocumentLang";
import { OrviboVideoProvider } from "@/components/orvibo/OrviboVideoProvider";
import { LOCALES, LOCALE_LANG } from "@/lib/orvibo/i18n";
import { setRequestLocale } from "@/lib/orvibo/requestLocale";
import { getDictionary, isLocale } from "./dictionaries";

/**
 * Both locales are known at build time, so every page under them is
 * prerendered (served from the CDN) unless it opts out.
 */
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);

  return (
    <div
      className="orvibo-site"
      data-locale={locale}
      lang={LOCALE_LANG[locale]}
    >
      <DocumentLang lang={LOCALE_LANG[locale]} />
      <OrviboVideoProvider>{children}</OrviboVideoProvider>
    </div>
  );
}
