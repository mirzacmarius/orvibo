import type { OrviboRoutes } from "../routes";
import { productOrFamilyHref } from "./products";

/** global.orvibo.com's product slugs → the orvibo.ro product, or its family on Produse. */
const GLOBAL_PRODUCTS: Record<string, { slug: string; family?: string }> = {
  "mixpad-4": { slug: "mixpad_m2" },
  "mixpad-7": { slug: "mixpad_7" },
  "mixpad-10": { slug: "mixpad_7_ultra" },
  "mixpad-12": { slug: "mixpad_x" },
  "c1-smart-lock": { slug: "c1", family: "locks" },
  "mixpad-m5": { slug: "mixpad_m5", family: "panels" },
  mixswitch: { slug: "mixpad_switch" },
  "mixswitch-gauss-ii": { slug: "mixswitch_gauss_ii", family: "switches" },
  "touch-pro": { slug: "touch_pro", family: "switches" },
  "g1-curtain-motor": { slug: "g1_curtain_motor", family: "shading" },
};

const PAGES: Record<string, keyof OrviboRoutes> = {
  about: "aboutUs",
  contact: "contact",
  news: "news",
  partners: "partners",
  privacy: "privacy",
  products: "productList",
  projects: "projects",
  solutions: "solutions",
  support: "support",
};

const GLOBAL_SITE = "https://global.orvibo.com";

/**
 * A link in the company copy, written as on global.orvibo.com (`/partners/#apply`,
 * `/products/mixpad-7/`), pointed at the matching orvibo.ro page. Mail, phone and
 * other sites' links stay as they are; with `external`, every site path goes to
 * global.orvibo.com instead (for copy that describes that site).
 */
export function globalHref(
  routes: OrviboRoutes,
  href: string,
  external = false,
): string {
  if (!href.startsWith("/")) return href;
  if (external) return `${GLOBAL_SITE}${href}`;
  const [path = "", hash] = href.split("#");
  const anchor = hash ? `#${hash}` : "";
  const [section, slug] = path.split("/").filter(Boolean);
  if (!section) return `${routes.home}${anchor}`;
  if (section === "products" && slug) {
    const product = GLOBAL_PRODUCTS[slug] ?? {
      slug: slug.replaceAll("-", "_"),
    };
    return productOrFamilyHref(routes, product.slug, product.family);
  }
  if (section === "solutions" && slug) {
    return `${routes.solution(slug as Parameters<OrviboRoutes["solution"]>[0])}${anchor}`;
  }
  if (section === "news" && slug) return `${routes.newsArticle(slug)}${anchor}`;
  const page = PAGES[section];
  if (!page) return `${GLOBAL_SITE}${href}`;
  return `${routes[page] as string}${anchor}`;
}
