import {
  type CompanyImageName,
  companyImage,
} from "@/lib/orvibo/company/media";
import { type SiteImage, scene } from "@/lib/orvibo/siteMedia";

/**
 * Products that only global.orvibo.com shows (orvibo.com/cn never had them,
 * or its page is gone): their pages follow global's product page, with its
 * pictures and words. Text in `text/<slug>.<locale>.json` (`lead`, `ks.1`…),
 * titles in the dictionaries, cards in `catalog.ts`.
 */
export interface GlobalProduct {
  /** English name, the registry's fallback title. */
  title: string;
  /** The cut-out (or photograph) under the title, `public/site/c/p/`. */
  hero: CompanyImageName;
  /** Largest size of the cut-out, in px: global.orvibo.com's, scaled to the trimmed picture. */
  heroMax?: readonly [number, number];
  /** The hero is a photograph: a rounded 4:3 frame, cropped at this `object-position`. */
  photo?: string;
  /** The wide photograph between the title and the specifications. */
  band?: SiteImage;
  /** Model number in the specification table. */
  model?: string;
}

export const GLOBAL_PRODUCTS = {
  c1: {
    title: "Smart Lock C1",
    hero: "p/lock-c1",
    heroMax: [736, 818],
  },
  camera_s3: {
    title: "S3 Outdoor Camera",
    hero: "p/cam-s3",
    heroMax: [1061, 1118],
    band: scene("b-s3"),
  },
  g1_curtain_motor: {
    title: "G1 Curtain Motor",
    hero: "p/g1-motor",
    heroMax: [1079, 693],
    band: scene("b-curtain"),
  },
  gauss_q10: {
    title: "Gauss Anti-glare Spotlight Q10",
    hero: "p/q10",
    photo: "58% 50%",
  },
  halo: {
    title: "Halo Ceiling Light",
    hero: "p/halo",
    heroMax: [404, 222],
  },
  magic_dot: {
    title: "Magic Dot IR Controller",
    hero: "p/magicdot",
    heroMax: [662, 615],
  },
  mixpad_m5: {
    title: "MixPad M5 Smart Panel",
    hero: "p/mixpadm5",
    heroMax: [477, 611],
    model: "V35X",
  },
  mixsense_s361: {
    title: "MixSense S361 Presence Sensor",
    hero: "p/s361",
    band: companyImage("s/b-s361"),
    model: "S361",
  },
  mixswitch_gauss_ii: {
    title: "MixSwitch Gauss II Smart Switch",
    hero: "p/gauss2-black",
    heroMax: [965, 1066],
    band: scene("b-gauss"),
  },
  moon: {
    title: "Moon Ceiling Light",
    hero: "p/moon",
    heroMax: [401, 218],
    band: companyImage("s/b-mainlight"),
  },
  sky_dome_lite: {
    title: "Sky Dome Lite Ceiling Light",
    hero: "p/skydome-lite",
    heroMax: [408, 210],
    band: scene("b-skydome"),
  },
  sopro_s0: {
    title: "SOPRO S0 Spotlight & Downlight",
    hero: "p/s0",
    heroMax: [1125, 1023],
    band: companyImage("s/downlights"),
  },
  starfield: {
    title: "Starfield Ceiling Light",
    hero: "p/starfield",
    heroMax: [416, 216],
  },
  touch_pro: {
    title: "Touch Pro Smart Switch",
    hero: "p/touchpro",
    photo: "62% 50%",
  },
  ts41_thermostat: {
    title: "TS41 Three-in-one Thermostat",
    hero: "p/ts41",
    heroMax: [440, 440],
  },
} as const satisfies Record<string, GlobalProduct>;

export type GlobalProductSlug = keyof typeof GLOBAL_PRODUCTS;

export const GLOBAL_PRODUCT_SLUGS = Object.keys(
  GLOBAL_PRODUCTS,
) as GlobalProductSlug[];
