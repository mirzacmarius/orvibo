/**
 * Photographs and films of the site shell, from global.orvibo.com. They live
 * in `public/site/` and are served by Vercel with the app (plain paths, not
 * `assetUrl()`), so they need no R2 upload.
 */

export interface SiteImage {
  src: string;
  width: number;
  height: number;
  /** Smaller copies in `public/site/s/r/` for `srcSet`. */
  srcSet?: string;
  /** CSS `object-position` when the frame crops the picture. */
  position?: string;
}

/** Scene photographs in `public/site/s/`: width, height, and whether 800 and 1200 px copies exist. */
const SCENES = {
  "b-bach": [1600, 845, true],
  "b-curtain": [1600, 1729, true],
  "b-euler": [1600, 952, true],
  "b-gauss": [1600, 880, true],
  "b-lakehouse": [2400, 1057, true],
  "b-mixpad10": [1600, 1133, true],
  "b-mixpad4": [1600, 1133, true],
  "b-s3": [1600, 1214, true],
  "b-skydome": [1600, 1418, true],
  "b-v5": [1600, 1237, true],
  "dev-tower": [2400, 1601, true],
  "hotel-room": [2400, 904, true],
  "living-light": [930, 586, false],
  "living-panel": [2400, 1250, true],
  "lock-wall": [1600, 750, true],
  "panels-dark": [1600, 950, true],
  "panels-wall": [1600, 750, true],
  "system-flat": [1600, 900, true],
} as const satisfies Record<string, readonly [number, number, boolean]>;

export type SceneName = keyof typeof SCENES;

export function scene(name: SceneName, position?: string): SiteImage {
  const [width, height, resized] = SCENES[name];
  const src = `/site/s/${name}.webp`;
  return {
    src,
    width,
    height,
    position,
    srcSet: resized
      ? `/site/s/r/${name}-800.webp 800w, /site/s/r/${name}-1200.webp 1200w, ${src} ${width}w`
      : undefined,
  };
}

/** A film in `public/site/v/`: 1920 px wide for desktops, 540 × 960 for phones, each with a poster. */
export interface SiteFilm {
  src: string;
  poster: SiteImage;
  phoneSrc: string;
  phonePoster: string;
}

const FILM_POSTERS = {
  home: [1600, 800],
  hotel: [1600, 800],
  mixpad: [1600, 800],
  mixstation: [1600, 900],
  sopro: [1600, 750],
} as const satisfies Record<string, readonly [number, number]>;

export type FilmName = keyof typeof FILM_POSTERS;

export function film(name: FilmName): SiteFilm {
  const [width, height] = FILM_POSTERS[name];
  return {
    src: `/site/v/${name}.mp4`,
    poster: { src: `/site/v/${name}.webp`, width, height },
    phoneSrc: `/site/v/${name}-m.mp4`,
    phonePoster: `/site/v/${name}-m.webp`,
  };
}

/** ORVIBO's brand film (1 min 43 s, no words burned in), opened by "Watch the film". */
export const BRAND_FILM = "/site/v/film.mp4";
