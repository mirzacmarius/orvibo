import { SOLUTION_SLUGS } from "@/app/[locale]/dictionaries/routes";
import { LOCALES } from "@/lib/orvibo/i18n";
import { listProductSlugs } from "@/lib/orvibo/products/registry";
import { SITE_URL, localeAlternateUrls } from "@/lib/orvibo/site";
import type { MetadataRoute } from "next";

/** Company pages built from global.orvibo.com (the rest are still placeholders). */
const COMPANY_PATHS = [
  "/about",
  "/contact",
  "/projects",
  "/support",
  "/privacy",
  "/solutions",
  ...SOLUTION_SLUGS.map((slug) => `/solutions/${slug}`),
];

/**
 * Lists only pages with real content, once per locale with `hreflang`
 * alternates. Placeholder ("coming soon") routes are marked noindex and stay
 * out of the sitemap until they are built.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/product",
    ...listProductSlugs().map((slug) => `/product/${slug}`),
    ...COMPANY_PATHS,
  ];
  return paths.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      alternates: { languages: localeAlternateUrls(path) },
    })),
  );
}
