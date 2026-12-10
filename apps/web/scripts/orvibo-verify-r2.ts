/**
 * A sample of the media the product pages load from R2 in production (the new
 * home page and Produse serve theirs from `public/site/` on Vercel).
 */
const SAMPLE_PATHS = [
  "/guanwang_second/front/images/new/products/mixstation/pic10-51b7daa0e3.webp",
  "/guanwang_second/front/images/new/products/mixstation/pic11-80e6d9ef50.webp",
  "/guanwang_second/front/images/products/mixpad_7/sec1_light_1-759960fbf0.png",
  "/guanwang_second/front/images/products/mixpad_7/sec11_5-9898d3ddee.png",
  "/guanwang_second/front/images/products/s5/sec1-dee2bc9447.webp",
  "/guanwang_second/front/images/products/s5/sec4-9f747998d3.gif",
  "/orvibo/i18n/ro/guanwang_second/front/images/2019/products/downlight/sec4-88c563e769.webp",
  "/orvibo/i18n/en/guanwang_second/front/images/2019/products/yuntai/sec5-808cd70a02.webp",
  "/orvibo/products/artisbox_play/words/sec5_01.webp",
  "/orvibo/videos/mixStation.mp4",
  "/8f4239b1vodgzp1251222210/3a80b318387702293679134921/0lwcQ5V5mQEA.mp4",
];

async function main() {
  const base = process.env.NEXT_PUBLIC_ORVIBO_ASSETS_URL?.replace(/\/$/, "");
  if (!base) {
    console.error("Missing NEXT_PUBLIC_ORVIBO_ASSETS_URL");
    process.exit(1);
  }

  let ok = 0;
  let failed = 0;

  for (const assetPath of SAMPLE_PATHS) {
    const url = `${base}${assetPath}`;
    try {
      const res = await fetch(url, { method: "HEAD" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      console.log(`OK ${assetPath} (${res.headers.get("content-type")})`);
      ok += 1;
    } catch (error) {
      console.error(`FAIL ${assetPath}:`, error);
      failed += 1;
    }
  }

  console.log(
    JSON.stringify({ base, ok, failed, total: SAMPLE_PATHS.length }, null, 2),
  );
  if (failed > 0) process.exit(1);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
