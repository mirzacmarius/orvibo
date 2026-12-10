import aboutEn from "@/app/[locale]/dictionaries/company/about.en.json";
import aboutRo from "@/app/[locale]/dictionaries/company/about.ro.json";
import commonEn from "@/app/[locale]/dictionaries/company/common.en.json";
import commonRo from "@/app/[locale]/dictionaries/company/common.ro.json";
import contactEn from "@/app/[locale]/dictionaries/company/contact.en.json";
import contactRo from "@/app/[locale]/dictionaries/company/contact.ro.json";
import developersEn from "@/app/[locale]/dictionaries/company/developers.en.json";
import developersRo from "@/app/[locale]/dictionaries/company/developers.ro.json";
import homesEn from "@/app/[locale]/dictionaries/company/homes.en.json";
import homesRo from "@/app/[locale]/dictionaries/company/homes.ro.json";
import hospitalityEn from "@/app/[locale]/dictionaries/company/hospitality.en.json";
import hospitalityRo from "@/app/[locale]/dictionaries/company/hospitality.ro.json";
import newsEn from "@/app/[locale]/dictionaries/company/news.en.json";
import newsRo from "@/app/[locale]/dictionaries/company/news.ro.json";
import partnersEn from "@/app/[locale]/dictionaries/company/partners.en.json";
import partnersRo from "@/app/[locale]/dictionaries/company/partners.ro.json";
import privacyEn from "@/app/[locale]/dictionaries/company/privacy.en.json";
import privacyRo from "@/app/[locale]/dictionaries/company/privacy.ro.json";
import projectsEn from "@/app/[locale]/dictionaries/company/projects.en.json";
import projectsRo from "@/app/[locale]/dictionaries/company/projects.ro.json";
import solutionsEn from "@/app/[locale]/dictionaries/company/solutions.en.json";
import solutionsRo from "@/app/[locale]/dictionaries/company/solutions.ro.json";
import storeEn from "@/app/[locale]/dictionaries/company/store.en.json";
import storeRo from "@/app/[locale]/dictionaries/company/store.ro.json";
import supportEn from "@/app/[locale]/dictionaries/company/support.en.json";
import supportRo from "@/app/[locale]/dictionaries/company/support.ro.json";
import type { Locale } from "../i18n";

/**
 * Copy of the company pages, translated from global.orvibo.com (English) into
 * Romanian. One file per page and locale in `dictionaries/company/`; the
 * Romanian file must have the same keys as the English one (`satisfies`).
 */
const COPY = {
  about: { en: aboutEn, ro: aboutRo satisfies typeof aboutEn },
  common: { en: commonEn, ro: commonRo satisfies typeof commonEn },
  contact: { en: contactEn, ro: contactRo satisfies typeof contactEn },
  developers: {
    en: developersEn,
    ro: developersRo satisfies typeof developersEn,
  },
  homes: { en: homesEn, ro: homesRo satisfies typeof homesEn },
  hospitality: {
    en: hospitalityEn,
    ro: hospitalityRo satisfies typeof hospitalityEn,
  },
  news: { en: newsEn, ro: newsRo satisfies typeof newsEn },
  partners: { en: partnersEn, ro: partnersRo satisfies typeof partnersEn },
  privacy: { en: privacyEn, ro: privacyRo satisfies typeof privacyEn },
  projects: { en: projectsEn, ro: projectsRo satisfies typeof projectsEn },
  solutions: { en: solutionsEn, ro: solutionsRo satisfies typeof solutionsEn },
  store: { en: storeEn, ro: storeRo satisfies typeof storeEn },
  support: { en: supportEn, ro: supportRo satisfies typeof supportEn },
} as const;

export type CompanyCopyPage = keyof typeof COPY;
export type CompanyCopy<P extends CompanyCopyPage> = (typeof COPY)[P]["en"];
export type CommonCopy = CompanyCopy<"common">;
export type FormCopy = CommonCopy["form"];

export function getCompanyCopy<P extends CompanyCopyPage>(
  locale: Locale,
  page: P,
): CompanyCopy<P> {
  return COPY[page][locale] as CompanyCopy<P>;
}

/** `{name}` placeholders in `template` replaced by `values`. */
export function fillCopy(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
