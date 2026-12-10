import { SOLUTION_SLUGS } from "@/app/[locale]/dictionaries/routes";
import { getCompanyCopy } from "@/lib/orvibo/company/copy";
import { LOCALES } from "@/lib/orvibo/i18n";
import {
  getProductDefinition,
  listProductSlugs,
} from "@/lib/orvibo/products/registry";
import { SITE_URL, localeAlternateUrls } from "@/lib/orvibo/site";
import type { MetadataRoute } from "next";

/** Company pages built from global.orvibo.com. */
const COMPANY_PATHS = [
  "/about",
  "/contact",
  "/partners",
  "/projects",
  "/news",
  ...getCompanyCopy("en", "news").items.map((item) => `/news/${item.slug}`),
  "/support",
  "/privacy",
  "/solutions",
  ...SOLUTION_SLUGS.map((slug) => `/solutions/${slug}`),
  "/store",
];

/** Each product page, then its extra tabs (`/spec`, …) right after it. */
function productPaths(): string[] {
  return listProductSlugs().flatMap((slug) => [
    `/product/${slug}`,
    ...Object.keys(getProductDefinition(slug)?.segmentViews ?? {}).map(
      (segment) => `/product/${slug}/${segment}`,
    ),
  ]);
}

/**
 * Lists only pages with real content, once per locale with `hreflang`
 * alternates. Placeholder ("coming soon") routes are marked noindex and stay
 * out of the sitemap until they are built.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/product", ...productPaths(), ...COMPANY_PATHS];
  return paths.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      alternates: { languages: localeAlternateUrls(path) },
    })),
  );
}
