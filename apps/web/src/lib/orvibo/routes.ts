/** Canonical Next.js paths for the Orvibo marketing site (no `.html`). */

import { splitLocalePath } from "@/lib/orvibo/i18n";

/** Pages under `/solutions/`, as on global.orvibo.com. */
export type SolutionPage = "homes" | "developers" | "hospitality";

export interface OrviboRoutes {
  home: string;
  productList: string;
  product: (slug: string) => string;
  productCategory: (categoryId: number | string) => string;
  /** Company pages, at the same paths as on global.orvibo.com. */
  aboutUs: string;
  contact: string;
  partners: string;
  projects: string;
  news: string;
  newsArticle: (slug: string) => string;
  support: string;
  privacy: string;
  solutions: string;
  solution: (slug: SolutionPage) => string;
  /** Where to buy: the quote list. */
  store: string;
  /** The quote list with one product already in it. */
  quote: (slug: string) => string;
  /** @deprecated orvibo.com/cn page; use aboutUs or contact. */
  about: (slug: string) => string;
  /** @deprecated orvibo.com/cn page; use partners. */
  cooperation: string;
  /** @deprecated orvibo.com/cn page; use solution("developers"). */
  estateCooperation: string;
  /** @deprecated orvibo.com/cn page; use solution("homes") or projects. */
  service: (slug: string) => string;
  /** @deprecated orvibo.com/cn page; use support. */
  app: string;
  /** @deprecated orvibo.com/cn page; use news. */
  exploreConference: string;
}

export function orviboRoutes(base: string): OrviboRoutes {
  // The deprecated helpers point straight at the page that replaced the old
  // one, so links never go through the redirect.
  const moved = (path: string) => `${base}${MOVED_PATHS[path] ?? path}`;
  return {
    home: base,
    productList: `${base}/product`,
    product: (slug) => `${base}/product/${normalizeProductSlug(slug)}`,
    productCategory: (id) => `${base}/product#${id}`,
    aboutUs: `${base}/about`,
    contact: `${base}/contact`,
    partners: `${base}/partners`,
    projects: `${base}/projects`,
    news: `${base}/news`,
    newsArticle: (slug) => `${base}/news/${slug}`,
    support: `${base}/support`,
    privacy: `${base}/privacy`,
    solutions: `${base}/solutions`,
    solution: (slug) => `${base}/solutions/${slug}`,
    store: `${base}/store`,
    quote: (slug) =>
      `${base}/store?add=${encodeURIComponent(normalizeProductSlug(slug))}#lista`,
    // These implement the deprecated members, which old links still call.
    /* eslint-disable typescript/no-deprecated */
    about: (slug) => moved(`/about/${slug}`),
    cooperation: moved("/cooperation"),
    estateCooperation: moved("/cooperation/estate"),
    service: (slug) => moved(`/services/${slug}`),
    app: moved("/app"),
    exploreConference: moved("/explore/conference-2023"),
    /* eslint-enable typescript/no-deprecated */
  };
}

/**
 * orvibo.com/cn company pages (paths without the locale) → the
 * global.orvibo.com page that replaced each of them.
 */
const MOVED_PATHS: Record<string, string> = {
  "/about/about_us": "/about",
  "/about/culture": "/about",
  "/about/join_us": "/about",
  "/about/contact": "/contact",
  "/cooperation": "/partners",
  "/cooperation/estate": "/solutions/developers",
  "/services/customization": "/solutions/homes",
  "/services/case": "/projects",
  "/explore/conference-2023": "/news",
  "/app": "/support",
};

/**
 * The new path for an old company page, keeping its locale prefix
 * (`/en/cooperation` → `/en/partners`), or `null` when the page did not move.
 */
export function redirectMovedOrviboPath(pathname: string): string | null {
  const { locale, rest } = splitLocalePath(pathname);
  const target = MOVED_PATHS[rest.replace(/(.)\/$/, "$1")];
  if (!target) return null;
  return locale ? `/${locale}${target}` : target;
}

export function normalizeProductSlug(slug: string): string {
  const trimmed = slug.replace(/\.html$/i, "").replace(/\/index$/i, "");
  // eslint-disable-next-line unicorn/prefer-array-find -- findLast is ES2023, which Next.js 14 does not polyfill for older browsers
  const segment = trimmed.split("/").filter(Boolean).pop();
  return segment ?? trimmed;
}

/** Maps legacy `.html` request paths to canonical App Router paths. */
export function redirectLegacyOrviboPath(pathname: string): string | null {
  if (!pathname.toLowerCase().endsWith(".html")) return null;

  let path = pathname.slice(0, -5);

  if (path.endsWith("/index")) path = path.slice(0, -"/index".length);

  if (path.endsWith("/product/productList")) {
    return path.replace(/\/productList$/, "/product");
  }

  if (path.endsWith("/cooperation/estateCooperation")) {
    return path.replace(/estateCooperation$/, "estate");
  }

  if (path.endsWith("/conference2023")) {
    return path.replace(/\/conference2023$/, "/explore/conference-2023");
  }

  if (path.endsWith("/orviboStore")) {
    return path.replace(/\/orviboStore$/, "/store");
  }

  const installMatch = /^(.*\/product\/[^/]+)_install$/.exec(path);
  if (installMatch) {
    return `${installMatch[1]}/spec`;
  }

  return path;
}
