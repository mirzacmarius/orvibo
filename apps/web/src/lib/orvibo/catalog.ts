import taglines from "@/app/[locale]/dictionaries/product-taglines.json";
import { isProductSlug } from "@/app/[locale]/dictionaries/routes";
import type { Locale } from "./i18n";
import { localizedAssetUrl } from "./localizedAsset";
import { type SiteImage, film, scene } from "./siteMedia";

/**
 * The product families of the menus, the home page and Produse, in
 * global.orvibo.com's order, with the slugs of each family in the order its
 * cards show. Cards are listed only for slugs that have a page
 * (`PRODUCT_SLUGS`), so a product can be named here before its page is merged.
 */
export const FAMILY_IDS = [
  "panels",
  "switches",
  "lighting",
  "shading",
  "locks",
  "security",
  "climate",
  "intercom",
  "appliances",
] as const;

export type FamilyId = (typeof FAMILY_IDS)[number];

interface FamilyDefinition {
  slugs: readonly string[];
  /** Product whose picture stands for the family in the menu. */
  thumb: string;
  /** Wide photograph above the family's cards on Produse. */
  scene?: SiteImage;
}

const FAMILIES: Record<FamilyId, FamilyDefinition> = {
  panels: {
    slugs: [
      "mixpad_7",
      "mixpad_7_ultra",
      "mixpad_x",
      "mixpad_m2",
      "mixpad_m5",
      "mixpad_s_flagship",
      "mixpad_s",
    ],
    thumb: "mixpad_7",
    scene: scene("b-mixpad10", "50% 42%"),
  },
  switches: {
    slugs: [
      "gaosi",
      "defy",
      "bach",
      "mixpad_elf",
      "mixpad_switch",
      "mixswitch_gauss_ii",
      "touch_pro",
    ],
    thumb: "mixpad_switch",
    scene: scene("b-gauss", "50% 45%"),
  },
  lighting: {
    slugs: [
      "s3",
      "q3",
      "s5",
      "downlight",
      "cangqiong",
      "light",
      "daofeng",
      "s",
      "q",
      "gauss_q10",
      "sopro_s0",
      "halo",
      "moon",
      "sky_dome_lite",
      "starfield",
    ],
    thumb: "s3",
    scene: scene("b-skydome", "50% 38%"),
  },
  shading: {
    slugs: [
      "curtain_3d",
      "motor_db28",
      "curtain_motor",
      "g1_curtain_motor",
      "chuangliansmart",
      "chuanglian",
      "chuanglian2",
    ],
    thumb: "motor_db28",
    scene: scene("b-curtain", "50% 40%"),
  },
  locks: {
    slugs: ["v5", "mixpad_s2", "t1c", "p20", "c1"],
    thumb: "v5",
    scene: scene("lock-wall", "50% 45%"),
  },
  security: {
    slugs: [
      "camera_4",
      "yuntai",
      "camera_s3",
      "doorsensor",
      "bodysensor",
      "mixsense_s361",
      "temp_hum_sensor",
      "water_alarm",
      "sos",
      "co_alarm",
      "gas_sensor",
      "photoelectric_alarm",
      "safepackage",
      "miniHost",
    ],
    thumb: "camera_4",
    scene: scene("b-s3", "50% 40%"),
  },
  climate: {
    slugs: [
      "mixstation",
      "w180",
      "w260",
      "w300",
      "v180",
      "s350l",
      "jidacheng",
      "ts41_thermostat",
      "magic_dot",
    ],
    thumb: "w180",
    scene: film("mixstation").poster,
  },
  intercom: {
    slugs: ["mixpad_plus"],
    thumb: "mixpad_plus",
  },
  appliances: {
    slugs: [
      "artisbox_play",
      "artisbox_1",
      "mixpad_mirror",
      "roundmirror",
      "robot_r2",
      "xiaofang",
      "s30c",
    ],
    thumb: "robot_r2",
  },
};

/**
 * Products whose card picture is a 4:3 photograph (the product in a room) rather than a cut-out: their
 * cut-outs were too small, or showed Chinese on a screen. Cards fill their frame with these.
 */
const PHOTO_PRODUCTS = new Set([
  "artisbox_1",
  "artisbox_play",
  "gauss_q10",
  "mixpad_plus",
  "mixpad_s_flagship",
  "t1c",
  "touch_pro",
  "yuntai",
]);

/** Product pictures that are not in `public/site/p/`: the gas sensor's has words, translated per locale. */
const IMAGE_PATHS: Partial<Record<string, string>> = {
  gas_sensor:
    "/guanwang_second/front/images/products/sg20/pro1-6b33e0c065.webp",
};

type Taglines = Record<string, { en: string; ro: string } | undefined>;

export interface CatalogProduct {
  slug: string;
  family: FamilyId;
}

export function familyProducts(family: FamilyId): CatalogProduct[] {
  return FAMILIES[family].slugs
    .filter((slug) => isProductSlug(slug))
    .map((slug) => ({ slug, family }));
}

export function allProducts(): CatalogProduct[] {
  return FAMILY_IDS.flatMap((family) => familyProducts(family));
}

export function familyOf(slug: string): FamilyId | undefined {
  return FAMILY_IDS.find((family) => FAMILIES[family].slugs.includes(slug));
}

export function familyScene(family: FamilyId): SiteImage | undefined {
  return FAMILIES[family].scene;
}

/** Whether the product's picture is a photograph that fills its frame (see `PHOTO_PRODUCTS`). */
export function isPhotoProduct(slug: string): boolean {
  return PHOTO_PRODUCTS.has(slug);
}

/** The trimmed cut-out of a product (`public/site/p/<slug>.webp`), or its photograph. */
export function productImage(slug: string, locale: Locale): string {
  const path = IMAGE_PATHS[slug];
  return path ? localizedAssetUrl(path, locale) : `/site/p/${slug}.webp`;
}

export function familyThumb(family: FamilyId, locale: Locale): string {
  return productImage(FAMILIES[family].thumb, locale);
}

export function familyThumbIsPhoto(family: FamilyId): boolean {
  return isPhotoProduct(FAMILIES[family].thumb);
}

/** The product's one-line tagline (from orvibo.com/cn's product list). */
export function productTagline(slug: string, locale: Locale): string {
  return (taglines as Taglines)[slug]?.[locale] ?? "";
}
