/** @type {import('next').NextConfig} */
const assetsOrigin = process.env.ORVIBO_ASSETS_ORIGIN?.replace(/\/$/, "");

/** Media folders of `public/` (and of the R2 bucket behind the rewrites). */
const MEDIA_DIRS = [
  "guanwang_second",
  "html",
  "orvibo",
  "8f4239b1vodgzp1251222210",
  "open",
  "site",
];

/**
 * Media keep their names when they are replaced, so browsers keep them a week
 * and may show the old copy for 30 more days while they fetch the new one.
 * Vercel's CDN keeps them a year: every deployment starts a fresh cache.
 */
const MEDIA_CACHE = "public, max-age=604800, stale-while-revalidate=2592000";

const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
];

const nextConfig = {
  poweredByHeader: false,
  typescript: {
    // CI's build check runs `bun check` on the app right after `next build`,
    // with the route types the build generates, so it sets this to skip
    // next build's own, slower pass over the same files. Vercel still runs it.
    ignoreBuildErrors: process.env.ORVIBO_TYPES_CHECKED === "1",
  },
  images: {
    remotePatterns: assetsOrigin
      ? [
          {
            protocol: new URL(assetsOrigin).protocol.replace(":", ""),
            hostname: new URL(assetsOrigin).hostname,
            pathname: "/**",
          },
        ]
      : [],
  },
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      ...MEDIA_DIRS.map((dir) => ({
        source: `/${dir}/:path*`,
        headers: [
          { key: "Cache-Control", value: MEDIA_CACHE },
          { key: "CDN-Cache-Control", value: "max-age=31536000" },
          // Files only on R2 come through the rewrites below; let the CDN keep them.
          { key: "x-vercel-enable-rewrite-caching", value: "1" },
        ],
      })),
    ];
  },
  async rewrites() {
    if (!assetsOrigin) return [];

    // `rewrites()` returning an array runs after `public/`: these only catch
    // media that are on R2 but not in git (the large films).
    return MEDIA_DIRS.filter((dir) => dir !== "site").map((dir) => ({
      source: `/${dir}/:path*`,
      destination: `${assetsOrigin}/${dir}/:path*`,
    }));
  },
};

export default nextConfig;
