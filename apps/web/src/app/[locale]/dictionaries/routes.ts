/** Canonical dictionary keys for inner marketing routes. */

export const PAGE_KEYS = ["product", "store"] as const;

export type PageKey = (typeof PAGE_KEYS)[number];

/** Pages under `/solutions/`. */
export const SOLUTION_SLUGS = ["homes", "developers", "hospitality"] as const;

export type SolutionSlug = (typeof SOLUTION_SLUGS)[number];

export const PRODUCT_SLUGS = [
  "mixstation",
  "mixpad_7",
  "mixpad_x",
  "mixpad_7_ultra",
  "mixpad_m2",
  "mixpad_s_flagship",
  "mixpad_elf",
  "bach",
  "defy",
  "gaosi",
  "mixpad_switch",
  "s3",
  "downlight",
  "cangqiong",
  "q3",
  "s5",
  "light",
  "daofeng",
  "q",
  "s",
  "curtain_3d",
  "motor_db28",
  "curtain_motor",
  "chuangliansmart",
  "chuanglian",
  "chuanglian2",
  "mixpad_s2",
  "v5",
  "t1c",
  "bodysensor",
  "doorsensor",
  "safepackage",
  "miniHost",
  "sos",
  "temp_hum_sensor",
  "water_alarm",
  "camera_4",
  "yuntai",
  "s30c",
  "xiaofang",
  "artisbox_play",
  "mixpad_mirror",
  "robot_r2",
  "mixpad_plus",
  "jidacheng",
  "s350l",
  "v180",
  "w180",
  "w260",
  "w300",
  "co_alarm",
  "gas_sensor",
  "photoelectric_alarm",
  "artisbox_1",
  "roundmirror",
  "p20",
  "mixpad_s",
  "c1",
  "camera_s3",
  "g1_curtain_motor",
  "gauss_q10",
  "halo",
  "magic_dot",
  "mixpad_m5",
  "mixsense_s361",
  "mixswitch_gauss_ii",
  "moon",
  "sky_dome_lite",
  "sopro_s0",
  "starfield",
  "touch_pro",
  "ts41_thermostat",
] as const;

export type ProductSlug = (typeof PRODUCT_SLUGS)[number];

export function isSolutionSlug(value: string): value is SolutionSlug {
  return (SOLUTION_SLUGS as readonly string[]).includes(value);
}

export function isProductSlug(value: string): value is ProductSlug {
  return (PRODUCT_SLUGS as readonly string[]).includes(value);
}
