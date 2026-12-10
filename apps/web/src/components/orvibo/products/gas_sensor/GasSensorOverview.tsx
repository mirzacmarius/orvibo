import { BalancedLines } from "@/components/orvibo/product/BalancedLines";
import { ProductInView } from "@/components/orvibo/product/ProductInView";
import { productPageHelpers } from "@/components/orvibo/product/productPageHelpers";
import type { ProductViewProps } from "@/lib/orvibo/products/types";
import Image from "next/image";

/** The five round badges: text key and the badge's place in the sprite. */
const BADGES = [
  ["sec3.c1", "bg-[position:0_-381px]"],
  ["sec3.c2", "bg-[position:0_-508px]"],
  ["sec3.c3", "bg-[position:0_-254px]"],
  ["sec3.c4", "bg-[position:0_0]"],
  ["sec3.c5", "bg-[position:0_-127px]"],
] as const;

/** The four details: text key, the icon's place in the sprite, width. */
const FEATURES = [
  ["sec7.f1", "bg-[position:0_-292px]", "w-[270px]"],
  ["sec7.f2", "bg-[position:0_-438px]", "w-[240px]"],
  ["sec7.f3", "bg-[position:0_0]", "w-[240px]"],
  ["sec7.f4", "bg-[position:0_-146px]", "w-[240px]"],
] as const;

/** The spec list: label and value keys, in orvibo.com's order. */
const SPEC = [
  ["install.l1", "install.v1"],
  ["install.l2", "install.v2"],
  ["install.l3", "install.v3"],
  ["install.l4", "install.v4"],
  ["install.l5", "install.v5"],
  ["install.l6", "install.v6"],
  ["install.l7", "install.v7"],
  ["install.l8", "install.v8"],
  ["install.l9", "install.v9"],
  ["install.l10", "install.v10"],
  ["install.l11", "install.v11"],
] as const;

/** A round detail icon that turns in once its section is on screen. */
const TURN =
  "-rotate-[350deg] opacity-0 transition-[opacity,transform] [transition-delay:600ms] [transition-duration:2000ms] [transition-timing-function:ease-out] group-data-[shown]:rotate-0 group-data-[shown]:opacity-100 motion-reduce:transition-none";

export function GasSensorOverview({ locale, text, common }: ProductViewProps) {
  const { t, ts, img, bg, lines } = productPageHelpers(locale, text);

  return (
    <div className="font-orvibo text-[16px] leading-[1.6] text-[#666666]">
      <div id="overview" className="bg-white">
        {/* sg20_sec1: the legend round the top of the sensor is translated */}
        <div
          className="h-[986px] bg-center bg-no-repeat"
          style={bg(
            "/guanwang_second/front/images/products/sg20/bg_01-82a2cfac19.webp",
          )}
        >
          <h1 className="pt-[172px] text-center text-[42px] text-[#333333]">
            {t("sec1.title")}
          </h1>
        </div>
        {/* sg20_sec2 */}
        <div
          className="h-[934px] bg-center bg-no-repeat text-center text-white [text-shadow:0_1px_4px_rgb(0_0_0/0.45)]"
          style={bg(
            "/guanwang_second/front/images/products/sg20/bg_02-a77dcecec4.webp",
          )}
        >
          <h2 className="mb-[50px] pt-[358px] text-[36px]">
            {t("sec2.title")}
          </h2>
          <p className="mx-auto max-w-[1400px] text-[24px]">
            <BalancedLines text={ts("sec2.text")} />
          </p>
        </div>
        {/* sg20_sec3: the sensor rises out of the section's top edge */}
        <div className="relative h-[960px] overflow-hidden bg-[#eaeaea] text-center">
          <div
            role="img"
            aria-label={ts("alt.product")}
            className="absolute top-[-300px] left-0 h-[1010px] w-full bg-[position:center_0] bg-no-repeat"
            style={bg(
              "/guanwang_second/front/images/products/sg20/pro-76860f3547.webp",
            )}
          />
          <h2 className="relative mx-auto mb-[80px] max-w-[1300px] text-balance pt-[624px] text-[36px] text-[#333333]">
            {t("sec3.title")}
          </h2>
          <ul className="relative mx-auto flex w-max gap-x-[90px]">
            {BADGES.map(([key, place]) => (
              <li
                key={key}
                className={`flex size-[127px] items-center justify-center text-balance rounded-full px-[12px] text-[12px] leading-[1.35] text-white ${place}`}
                style={bg(
                  "/guanwang_second/front/images/products/sg20/icons2-21fb4269b3.webp",
                )}
              >
                {t(key)}
              </li>
            ))}
          </ul>
        </div>
        {/* sg20_sec4: orvibo.com's phone picture here (iphone) is missing on its server */}
        <div
          className="h-[951px] bg-center bg-no-repeat text-center"
          style={bg(
            "/guanwang_second/front/images/products/sg20/bg_04-c613556a4f.webp",
          )}
        >
          <h2 className="mx-auto mb-[50px] max-w-[1300px] text-balance pt-[72px] text-[36px] text-[#333333]">
            {t("sec4.title")}
          </h2>
          <p className="mx-auto w-[960px] text-[16px] text-[#333333]">
            {t("sec4.text")}
          </p>
        </div>
        {/* sg20_sec6: the app's security screen on the phone is translated */}
        <div
          className="h-[959px] bg-center bg-no-repeat"
          style={bg(
            "/guanwang_second/front/images/products/sg20/bg_06-a48a202c5a.webp",
          )}
        >
          <div className="mx-auto flex w-[1200px] justify-end">
            <span className="sr-only">{t("alt.phone")}</span>
            <div className="w-[600px] pt-[420px] text-left text-[#333333]">
              <h2 className="mb-[40px] text-[36px] leading-[1.4]">
                <BalancedLines text={ts("sec6.title")} />
              </h2>
              <p className="text-[18px]">{t("sec6.text")}</p>
            </div>
          </div>
        </div>
        {/* sg20_sec_7 */}
        <ProductInView className="bg-[#f7f7f7] pt-[120px] pb-[270px]">
          <h2 className="mb-[170px] text-center text-[36px] text-[#333333]">
            {t("sec7.title")}
          </h2>
          <ul className="mx-auto flex w-max gap-x-[60px]">
            {FEATURES.map(([key, place, width]) => (
              <li key={key} className={width}>
                <div
                  className={`mx-auto mb-[30px] size-[146px] rounded-full ${place} ${TURN}`}
                  style={bg(
                    "/guanwang_second/front/images/products/sg20/icons-f8960251c3.webp",
                  )}
                />
                <p className="text-balance text-center text-[18px] text-[#333333]">
                  {t(key)}
                </p>
              </li>
            ))}
          </ul>
        </ProductInView>
        {/* install */}
        <div className="relative mx-auto w-[1200px] pt-[30px] pb-[160px]">
          <div className="flex border-b border-b-[#111111]/20 py-[90px]">
            <h2 className="w-[300px] shrink-0 text-[30px] leading-[1.6em] font-semibold text-[#111111]">
              {t("install.title")}
            </h2>
            <Image
              src={img(
                "/guanwang_second/front/images/products/sg20/pro1-6b33e0c065.webp",
              )}
              alt={ts("alt.spec")}
              width={280}
              height={280}
              unoptimized
              className="h-[225px] w-[225px]"
            />
          </div>
          <div className="flex py-[90px]">
            <h2 className="w-[300px] shrink-0 text-[30px] leading-[1.6em] font-semibold text-[#111111]">
              {t("install.title2")}
            </h2>
            <dl className="my-[-10px] flex-1 text-[16px] leading-[32px] text-[#111111]">
              {SPEC.map(([label, value]) => (
                <div key={label} className="flex gap-x-[0.3em]">
                  <dt>{t(label)}</dt>
                  <dd>{t(value)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="absolute right-0 bottom-[120px] left-[300px] text-[14px] leading-[40px] text-[#111111]/60">
            {t("install.note")}
          </p>
        </div>
      </div>
      {/* product_detail_tips */}
      <div className="p-[60px] bg-[#202020]">
        <p className="mx-auto max-w-[1200px] text-[14px] leading-[24px] font-medium text-white/80">
          {lines(common.productDisclaimer)}
        </p>
      </div>
    </div>
  );
}
