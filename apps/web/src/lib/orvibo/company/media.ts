import { type SceneName, type SiteImage, scene } from "@/lib/orvibo/siteMedia";

/**
 * Photographs of the company pages (About, Solutions, Projects, News…), from
 * global.orvibo.com. They live in `public/site/c/` next to the shell's own
 * (`public/site/s/`, see `siteMedia.ts`) and are served by Vercel with the
 * app, so they need no R2 upload. Width, height and the widths of the smaller
 * copies in the folder's `r/` subfolder.
 */
const IMAGES = {
  "cases/caso-gemdale-1": [1712, 1068, [800, 1200]],
  "cases/caso-guomao-1": [1692, 1096, [800, 1200]],
  "cases/caso-harmony-1": [1600, 1070, [800, 1200]],
  "cases/caso-harmony-2": [1600, 1071, [800, 1200]],
  "cases/caso-hyde-1": [1100, 825, [800]],
  "cases/caso-hyde-2": [1100, 825, [800]],
  "cases/caso-hyde-3": [616, 553, []],
  "cases/caso-marston-1": [1100, 620, [800]],
  "cases/caso-marston-2": [1100, 620, [800]],
  "cases/caso-marston-3": [1100, 620, [800]],
  "cases/caso-picity-1": [1100, 760, [800]],
  "cases/caso-picity-2": [748, 826, []],
  "cases/caso-picity-3": [1100, 825, [800]],
  "cases/caso-trembesi-1": [1600, 1124, [800, 1200]],
  "cases/caso-trembesi-2": [1600, 1023, [800, 1200]],
  "cases/caso-velaris-1": [1600, 1068, [800, 1200]],
  "cases/ref-batumi-apartments": [1672, 608, [800, 1200]],
  "cases/ref-hanoi-lowrise": [1672, 608, [800, 1200]],
  "cases/ref-kyrenia-resort": [1672, 608, [800, 1200]],
  "cases/ref-mexico-residence": [1672, 608, [800, 1200]],
  "cases/ref-muscat-villas": [1672, 608, [800, 1200]],
  "cases/ref-riyadh-apartments": [1672, 608, [800, 1200]],
  "cases/ref-riyadh-mughni": [1672, 608, [800, 1200]],
  "cases/ref-ulaanbaatar-residences": [1672, 608, [800, 1200]],
  "p/g1-motor-s": [600, 391, []],
  "p/lock-c1-s": [540, 600, []],
  "p/lock-v5-s": [306, 600, []],
  "p/mixpad10-s": [600, 345, []],
  "p/mixpad4-s": [597, 600, []],
  "p/mixpad7-s": [600, 429, []],
  "p/mixswitch-scene-s": [600, 450, []],
  "p/sensor-door-s": [456, 600, []],
  "p/sensor-smoke-s": [596, 600, []],
  "p/sensor-water-s": [600, 600, []],
  "p/touchpro-s": [600, 435, []],
  "p/ts41-s": [600, 600, []],
  "s/b-mixpad7": [1600, 1133, [800, 1200]],
  "s/b-slights": [1600, 1276, [800, 1200]],
  "s/camera-dark": [900, 900, []],
  "s/campus": [1600, 1200, [800, 1200]],
  "s/dev-tower-m": [720, 900, []],
  "s/door-night": [930, 586, []],
  "s/hotel-room-m": [720, 901, []],
  "s/house-model-c": [1600, 717, [800, 1200]],
  "s/living-panel-m": [780, 600, []],
  "s/mixpad-system": [1600, 1100, [800, 1200]],
  "s/news-site": [2400, 1028, [800, 1200]],
  "s/panel-bedroom": [931, 587, []],
  "s/panels-navy": [1600, 750, [800, 1200]],
  "s/yt-abudhabi": [1020, 574, [800]],
  "s/yt-my-condo": [960, 540, []],
  "s/yt-my-house": [800, 450, []],
  "s/yt-my-tour": [640, 360, []],
  "s/yt-qatar": [1280, 720, [800]],
} as const satisfies Record<
  string,
  readonly [number, number, readonly number[]]
>;

export type CompanyImageName = keyof typeof IMAGES;

/** Photographs of the new look (`public/site/s/`) that the company copy names as `s/<name>`. */
const SCENE_NAMES = [
  "dev-tower",
  "hotel-room",
  "living-panel",
  "panels-wall",
] as const satisfies readonly SceneName[];

function isCompanyImage(name: string): name is CompanyImageName {
  return name in IMAGES;
}

/**
 * A photograph named in the company copy (`cases/…`, `p/…` or `s/…`), from
 * `public/site/c/` or, for the shared scenes, `public/site/s/`.
 */
export function copyImage(name: string, position?: string): SiteImage {
  if (isCompanyImage(name)) return companyImage(name, position);
  const scn = name.replace(/^s\//, "");
  if ((SCENE_NAMES as readonly string[]).includes(scn)) {
    return scene(scn as SceneName, position);
  }
  throw new Error(`Unknown company image: ${name}`);
}

/** A company-page photograph (`public/site/c/<name>.webp`) with its `srcSet`. */
export function companyImage(
  name: CompanyImageName,
  position?: string,
): SiteImage {
  const [width, height, sizes] = IMAGES[name] as readonly [
    number,
    number,
    readonly number[],
  ];
  const src = `/site/c/${name}.webp`;
  const slash = name.lastIndexOf("/");
  const dir = name.slice(0, slash);
  const file = name.slice(slash + 1);
  return {
    src,
    width,
    height,
    position,
    srcSet: sizes.length
      ? [
          ...sizes.map(
            (size) => `/site/c/${dir}/r/${file}-${size}.webp ${size}w`,
          ),
          `${src} ${width}w`,
        ].join(", ")
      : undefined,
  };
}
