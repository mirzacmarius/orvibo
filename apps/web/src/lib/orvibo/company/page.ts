import type { Metadata } from "next";
import { formatPageTitle, isLocale } from "@/app/[locale]/dictionaries";
import { localeAlternates } from "../site";
import { type CompanyCopyPage, getCompanyCopy } from "./copy";

export interface CompanyPageProps {
  params: Promise<{ locale: string }>;
}

/** Title, description and language links of a company page, from its copy's `meta`. */
export function companyMetadata(
  page: Exclude<CompanyCopyPage, "common">,
  path: string,
) {
  return async ({ params }: CompanyPageProps): Promise<Metadata> => {
    const { locale } = await params;
    if (!isLocale(locale)) return {};
    const { meta } = getCompanyCopy(locale, page);
    return {
      title: meta.title.includes("ORVIBO")
        ? { absolute: meta.title }
        : formatPageTitle(meta.title),
      description: meta.description,
      alternates: localeAlternates(locale, path),
    };
  };
}
