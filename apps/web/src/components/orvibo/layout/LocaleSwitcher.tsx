"use client";

import {
  LOCALES,
  LOCALE_LANG,
  LOCALE_NAMES,
  splitLocalePath,
  switchLocalePath,
} from "@/lib/orvibo/i18n";
import NextLink from "next/link";
import { usePathname } from "next/navigation";

/** Footer language links that keep the visitor on the same page. */
export function LocaleSwitcher({ label }: { label: string }) {
  const pathname = usePathname() ?? "/";
  const current = splitLocalePath(pathname).locale;

  return (
    <nav aria-label={label} className="flex flex-wrap gap-[18px]">
      {LOCALES.map((locale) => (
        <NextLink
          aria-current={locale === current ? "true" : undefined}
          className="transition-colors hover:text-white aria-[current]:text-white"
          href={switchLocalePath(pathname, locale)}
          hrefLang={LOCALE_LANG[locale]}
          key={locale}
          lang={LOCALE_LANG[locale]}
        >
          {LOCALE_NAMES[locale]}
        </NextLink>
      ))}
    </nav>
  );
}
