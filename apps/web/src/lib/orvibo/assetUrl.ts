/**
 * Films (`.mp4`, …) are big and stay on the R2 bucket, whose egress is free.
 * Everything else (pictures, SVGs) is in `public/` and in every deployment,
 * so it comes from the site's own CDN: same origin (one HTTP/2 connection),
 * no r2.dev rate limit (it answered 429 to 16 parallel requests), and
 * cache headers from `next.config.mjs`. Files under `/site/` (films too)
 * are never uploaded to R2, so they always come from `public/`.
 */
const FILM = /\.(mp4|webm|mov|m3u8)$/i;

/**
 * Resolves a site asset path (e.g. `/orvibo/videos/foo.mp4`) to a URL.
 * When `NEXT_PUBLIC_ORVIBO_ASSETS_URL` is set, films get the R2 origin in
 * front. Other paths stay relative: `public/` serves them, and a file that
 * is only on R2 still loads through the rewrites in `next.config.mjs`.
 */
export function assetUrl(publicPath: string): string {
  const path = publicPath.startsWith("/") ? publicPath : `/${publicPath}`;
  const base = process.env.NEXT_PUBLIC_ORVIBO_ASSETS_URL?.replace(/\/$/, "");
  if (
    !base ||
    path.startsWith("/site/") ||
    !FILM.test(path.split(/[?#]/)[0] ?? path)
  )
    return path;
  return `${base}${path}`;
}

export function assetUrlForCss(publicPath: string): string {
  return `url(${assetUrl(publicPath)})`;
}
