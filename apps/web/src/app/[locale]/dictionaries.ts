import "server-only";

import { type Locale, isLocale } from "@/lib/orvibo/i18n";
import type {
  AboutSlug,
  CompanySlug,
  PageKey,
  ProductSlug,
  ServiceSlug,
} from "./dictionaries/routes";
import {
  isAboutSlug,
  isProductSlug,
  isServiceSlug,
} from "./dictionaries/routes";

export interface PageMetaCopy {
  title: string;
  description: string;
}

export interface PageCopy {
  meta: PageMetaCopy;
  title: string;
  lead: string;
  sections?: Record<string, string>;
}

export interface ProductSectionCopy {
  title: string;
  description?: string;
  /** Extra strings a section lays out itself (captions, list items, chat bubbles). */
  items?: Record<string, string>;
}

export interface ProductCopy {
  title: string;
  tabs: Record<string, string>;
  sections: Record<string, ProductSectionCopy>;
  specifications?: {
    title: string;
    rows: Record<string, { label: string; value: string }>;
  };
}

export type Dictionary = {
  meta: { title: string; description: string };
  common: {
    /** Disclaimer at the bottom of product pages; `\n` separates paragraphs. */
    productDisclaimer: string;
    /** Extra closing line some product pages add to the disclaimer. */
    productDisclaimerNoNotice: string;
    /** Heading of a product's specifications tab. */
    productSpecTitle: string;
    /** Note under a product's specifications list. */
    productSpecNote: string;
    /** Accessible names of a carousel's arrows. */
    previous: string;
    next: string;
  };
  shell: {
    comingSoon: { title: string; description: string; body: string };
    unbuiltProduct: string;
    backHome: string;
    notFound: { title: string; description: string };
  };
  navProducts: Record<string, string>;
  pages: {
    product: PageCopy;
    cooperation: PageCopy;
    estate: PageCopy;
    store: PageCopy;
    app: PageCopy;
    exploreConference: PageCopy;
    about: Record<AboutSlug, PageCopy>;
    services: Record<ServiceSlug, PageCopy>;
    company: Record<CompanySlug, PageCopy>;
  };
  products: Record<ProductSlug, ProductCopy>;
};

const dictionaries = {
  ro: () =>
    import("./dictionaries/ro.json").then(
      (module) => module.default satisfies Dictionary,
    ),
  en: () =>
    import("./dictionaries/en.json").then(
      (module) => module.default satisfies Dictionary,
    ),
} satisfies Record<Locale, () => Promise<Dictionary>>;

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]();
}

export function getPageCopy(dict: Dictionary, key: PageKey): PageCopy {
  return dict.pages[key];
}

export function getAboutPageCopy(
  dict: Dictionary,
  slug: string,
): PageCopy | undefined {
  if (!isAboutSlug(slug)) return undefined;
  return dict.pages.about[slug];
}

export function getServicePageCopy(
  dict: Dictionary,
  slug: string,
): PageCopy | undefined {
  if (!isServiceSlug(slug)) return undefined;
  return dict.pages.services[slug];
}

export function getCompanyPageCopy(
  dict: Dictionary,
  slug: CompanySlug,
): PageCopy {
  return dict.pages.company[slug];
}

export function getProductCopy(
  dict: Dictionary,
  slug: string,
): ProductCopy | undefined {
  if (!isProductSlug(slug)) return undefined;
  return dict.products[slug];
}

/** `{pageTitle} | ORVIBO` for inner routes. */
export function formatPageTitle(pageTitle: string): string {
  return `${pageTitle} | ORVIBO`;
}

export { isLocale };
export type {
  AboutSlug,
  CompanySlug,
  Locale,
  PageKey,
  ProductSlug,
  ServiceSlug,
};
