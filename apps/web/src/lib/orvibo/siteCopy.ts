import en from "@/app/[locale]/dictionaries/site.en.json";
import ro from "@/app/[locale]/dictionaries/site.ro.json";
import type { Locale } from "./i18n";

/**
 * Words of the new site shell (header, footer, home, Produse, shared
 * sections), kept apart from the orvibo.com/cn dictionaries. Both files have
 * the same keys; `site.en.json` gives the type.
 */
export type SiteCopy = typeof en;

const SITE_COPY: Record<Locale, SiteCopy> = { en, ro };

export function getSiteCopy(locale: Locale): SiteCopy {
  return SITE_COPY[locale];
}

/** Puts `values` into the `{name}` placeholders of `template`. */
export function fill(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replaceAll(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

/**
 * A number before a plural noun. Romanian adds "de" from 20 on, except after
 * 101–119, 201–219…: "9 familii", "50 de produse", "113 produse".
 */
export function countBeforeNoun(locale: Locale, count: number): string {
  if (locale !== "ro") return String(count);
  const rest = count % 100;
  return count > 0 && (rest === 0 || rest >= 20)
    ? `${count} de`
    : String(count);
}
