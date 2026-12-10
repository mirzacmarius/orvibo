import { type Dictionary, getProductCopy } from "@/app/[locale]/dictionaries";
import { isProductSlug } from "@/app/[locale]/dictionaries/routes";
import type { ProductCardData } from "@/components/orvibo/sections/site/ProductCards";
import {
  familyOf,
  isPhotoProduct,
  productImage,
  productTagline,
} from "../catalog";
import type { Locale } from "../i18n";
import type { OrviboRoutes } from "../routes";

/**
 * The first slug of each list that has a page: global.orvibo.com's product
 * where orvibo.ro has it (e.g. `touch_pro`, once built), otherwise the
 * closest product it already has.
 */
export function pickProducts(choices: string[][]): string[] {
  return choices.flatMap((slugs) => {
    const slug = slugs.find((item) => isProductSlug(item));
    return slug ? [slug] : [];
  });
}

/** Product cards, as on Produse, for the slugs given. */
export function productCards(
  dict: Dictionary,
  locale: Locale,
  routes: OrviboRoutes,
  slugs: string[],
): ProductCardData[] {
  return slugs.map((slug) => ({
    slug,
    href: routes.product(slug),
    name: getProductCopy(dict, slug)?.title ?? slug,
    tagline: productTagline(slug, locale),
    image: productImage(slug, locale),
    photo: isPhotoProduct(slug),
  }));
}

/** The product's page if it has one, otherwise its family on Produse (or Produse). */
export function productOrFamilyHref(
  routes: OrviboRoutes,
  slug: string,
  family?: string,
): string {
  if (isProductSlug(slug)) return routes.product(slug);
  const id = family ?? familyOf(slug);
  return id ? `${routes.productList}#${id}` : routes.productList;
}
