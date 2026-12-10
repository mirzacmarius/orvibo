import { BalancedLines } from "@/components/orvibo/product/BalancedLines";
import { ProductInView } from "@/components/orvibo/product/ProductInView";
import { productPageHelpers } from "@/components/orvibo/product/productPageHelpers";
import type { ProductViewProps } from "@/lib/orvibo/products/types";
import Image from "next/image";

/** The three round badges: text key and the badge's place in the sprite. */
const BADGES = [
  ["sec3.c1", "bg-[position:0_-127px]"],
  ["sec3.c2", "bg-[position:0_-254px]"],
  ["sec3.c3", "bg-[position:0_0]"],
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
  ["install.l12", "install.v12"],
  ["install.l13", "install.v13"],
] as const;

/** A round detail icon that turns in once its section is on screen. */
const TURN =
  "-rotate-[350deg] opacity-0 transition-[opacity,transform] [transition-delay:600ms] [transition-duration:2000ms] [transition-timing-function:ease-out] group-data-[shown]:rotate-0 group-data-[shown]:opacity-100 motion-reduce:transition-none";

/** White words over a photo keep a soft shadow, so they read on its light parts. */
const ON_PHOTO = "[text-shadow:0_1px_4px_rgb(0_0_0/0.45)]";

export function PhotoelectricAlarmOverview({
  locale,
  text,
  common,
}: ProductViewProps) {
  const { t, ts, img, bg, lines } = productPageHelpers(locale, text);

  return (
    <div className="font-orvibo text-[16px] leading-[1.6] text-[#666666]">
      <div id="overview" className="bg-white">
        {/* sf20_sec_1: the Chinese words beside the button are erased, the English
            kept; the picture is pinned to its top, as its last rows are a white strip */}
        <div
          className="h-[986px] bg-[position:center_top] bg-no-repeat"
          style={bg(
            "/guanwang_second/front/images/products/sf20/bg_01-ffd5645af7.webp",
          )}
        >
          <h2 className="pt-[215px] text-center text-[42px] text-[#333333]">
            {t("sec1.title")}
          </h2>
        </div>
        {/* sf20_sec_2 */}
        <div
          className={`h-[934px] bg-center bg-no-repeat text-center text-white ${ON_PHOTO}`}
          style={bg(
            "/guanwang_second/front/images/products/sf20/bg_02-3291bf4e7d.webp",
          )}
        >
          <h2 className="mx-auto mb-[40px] max-w-[1300px] text-balance pt-[123px] text-[36px]">
            {t("sec2.title")}
          </h2>
          <p className="mx-auto max-w-[1240px] text-[24px]">
            <BalancedLines text={ts("sec2.text")} />
          </p>
        </div>
        {/* sf20_sec3: orvibo.com's own render of the alarm (pro_sf20) is missing on
            its server, so the alarm cut from the banner stands in */}
        <div className="h-[950px] bg-[#eaeaea] pt-[20px] text-center">
          <Image
            src={img("/orvibo/products/photoelectric_alarm/product.webp")}
            alt={ts("alt.product")}
            width={620}
            height={645}
            unoptimized
            className="mx-auto h-[645px] w-[620px]"
          />
          <h2 className="mx-auto mt-[13px] mb-[45px] max-w-[1300px] text-balance text-[36px] text-[#333333]">
            {t("sec3.title")}
          </h2>
          <ul className="mx-auto flex w-max gap-x-[90px]">
            {BADGES.map(([key, place]) => (
              <li
                key={key}
                className={`flex size-[127px] items-center justify-center text-balance rounded-full px-[12px] text-[12px] leading-[1.35] text-white ${place}`}
                style={bg(
                  "/guanwang_second/front/images/products/sf20/icons-0b697ac426.webp",
                )}
              >
                {t(key)}
              </li>
            ))}
          </ul>
        </div>
        {/* sf20_sec_4: orvibo.com's phone picture here (ip_6_03) is missing on its
            server; a white glow keeps the words clear of the wires behind them */}
        <div
          className="h-[960px] bg-center bg-no-repeat text-center text-[#333333]"
          style={bg(
            "/guanwang_second/front/images/products/sf20/bg_03-35a380e350.webp",
          )}
        >
          <h2 className="mx-auto mb-[45px] max-w-[1300px] text-balance pt-[66px] text-[36px]">
            {t("sec4.title")}
          </h2>
          <p className="mx-auto w-[928px] text-[16px] [text-shadow:0_0_6px_rgb(255_255_255/0.9)]">
            {t("sec4.text")}
          </p>
        </div>
        {/* sf20_sec_5: the app's alarm screen on the phone is translated; the words
            stay narrow so they clear the phone */}
        <div
          className={`h-[959px] bg-center bg-no-repeat text-center text-white ${ON_PHOTO}`}
          style={bg(
            "/guanwang_second/front/images/products/sf20/bg_04-77bb1387a0.webp",
          )}
        >
          <span className="sr-only">{t("alt.alarm")}</span>
          <h2 className="mx-auto mb-[45px] max-w-[660px] text-balance pt-[90px] text-[36px] leading-[1.4]">
            {t("sec5.title")}
          </h2>
          <p className="mx-auto max-w-[660px] text-[16px]">
            <BalancedLines text={ts("sec5.text")} />
          </p>
        </div>
        {/* sf20_sec_6: the app's security screen on the phone is translated */}
        <div
          className="h-[960px] bg-center bg-no-repeat"
          style={bg(
            "/guanwang_second/front/images/products/sf20/bg_05-a5bc3cfbf7.webp",
          )}
        >
          <div className="mx-auto flex w-[1260px] justify-end">
            <span className="sr-only">{t("alt.phone")}</span>
            <div className="w-[600px] pt-[435px] text-left text-[#333333]">
              <h2 className="mb-[40px] text-[36px] leading-[1.4]">
                <BalancedLines text={ts("sec6.title")} />
              </h2>
              <p className="text-[16px]">{t("sec6.text")}</p>
            </div>
          </div>
        </div>
        {/* sf20_sec_7 */}
        <ProductInView className="bg-white pt-[120px] pb-[100px]">
          <h2 className="mb-[175px] text-center text-[34px] font-light text-[#333333]">
            {t("sec7.title")}
          </h2>
          <ul className="mx-auto flex w-max gap-x-[60px]">
            {FEATURES.map(([key, place, width]) => (
              <li key={key} className={width}>
                <div
                  className={`mx-auto mb-[30px] size-[146px] rounded-full ${place} ${TURN}`}
                  style={bg(
                    "/guanwang_second/front/images/products/sf20/icons2-536de381f6.webp",
                  )}
                />
                <p className="text-balance text-center text-[18px] text-[#333333]">
                  {t(key)}
                </p>
              </li>
            ))}
          </ul>
        </ProductInView>
        {/* install: the Chinese words beside the button are erased, the English kept */}
        <div className="relative mx-auto w-[1200px] pt-[30px] pb-[160px]">
          <div className="flex border-b border-b-[#111111]/20 py-[90px]">
            <h2 className="w-[300px] shrink-0 text-[30px] leading-[1.6em] font-semibold text-[#111111]">
              {t("install.title")}
            </h2>
            <Image
              src={img(
                "/guanwang_second/front/images/products/sf20/pro-2711afe472.webp",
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
