import Image from "next/image";
import { Fragment } from "react";
import { BalancedLines } from "@/components/orvibo/product/BalancedLines";
import { ProductInView } from "@/components/orvibo/product/ProductInView";
import { productPageHelpers } from "@/components/orvibo/product/productPageHelpers";
import type { ProductViewProps } from "@/lib/orvibo/products/types";

/** The four photo panels: picture and question key. */
const PANELS = [
  [
    "/guanwang_second/front/images/products/sp20/bg_02-8f458f2837.webp",
    "sec2.q1",
  ],
  [
    "/guanwang_second/front/images/products/sp20/bg_03-20d0a57489.webp",
    "sec2.q2",
  ],
  [
    "/guanwang_second/front/images/products/sp20/bg_04-0f833a8500.webp",
    "sec2.q3",
  ],
  [
    "/guanwang_second/front/images/products/sp20/bg_05-f5ff4677a4.webp",
    "sec2.q4",
  ],
] as const;

/** The three round badges: text key and the badge's place in the sprite. */
const BADGES = [
  ["sec3.c1", "bg-[position:0_-127px]"],
  ["sec3.c2", "bg-[position:0_-254px]"],
  ["sec3.c3", "bg-[position:0_0]"],
] as const;

/** The three speech bubbles: text key, bubble picture, top, rise delay. */
const BUBBLES = [
  [
    "sec5.pop1",
    "/orvibo/products/co_alarm/pop1.webp",
    "top-[374px]",
    "[transition-delay:600ms]",
  ],
  [
    "sec5.pop2",
    "/orvibo/products/co_alarm/pop2.webp",
    "top-[496px]",
    "[transition-delay:1200ms]",
  ],
  [
    "sec5.pop3",
    "/orvibo/products/co_alarm/pop3.webp",
    "top-[607px]",
    "[transition-delay:1800ms]",
  ],
] as const;

/** The spec table, two pairs a row as on orvibo.com; the last row is one wide pair. */
const SPEC_ROWS = [
  [
    ["spec.l1", "spec.v1"],
    ["spec.l2", "spec.v2"],
  ],
  [
    ["spec.l3", "spec.v3"],
    ["spec.l4", "spec.v4"],
  ],
  [
    ["spec.l5", "spec.v5"],
    ["spec.l6", "spec.v6"],
  ],
  [
    ["spec.l7", "spec.v7"],
    ["spec.l8", "spec.v8"],
  ],
  [
    ["spec.l9", "spec.v9"],
    ["spec.l10", "spec.v10"],
  ],
  [["spec.l11", "spec.v11"]],
] as const;

/** A bubble that rises into place once its section is on screen (add a delay). */
const RISE =
  "translate-y-[100px] opacity-0 transition-[opacity,transform] [transition-duration:1000ms] [transition-timing-function:ease] group-data-[shown]:translate-y-0 group-data-[shown]:opacity-100 motion-reduce:transition-none";

/** A round feature icon that turns in once its section is on screen. */
const TURN =
  "-rotate-[350deg] opacity-0 transition-[opacity,transform] [transition-delay:600ms] [transition-duration:2000ms] [transition-timing-function:ease-out] group-data-[shown]:rotate-0 group-data-[shown]:opacity-100 motion-reduce:transition-none";

/** orvibo.com's divider: a hairline with a small ring at each end. */
function SpecLine() {
  return (
    <div className="relative mx-auto h-px w-[1150px] bg-[#e6e6e6] before:absolute before:top-[-4px] before:left-[-4px] before:size-[9px] before:rounded-full before:border before:border-[#e6e6e6] before:bg-white before:content-[''] after:absolute after:top-[-4px] after:right-[-4px] after:size-[9px] after:rounded-full after:border after:border-[#e6e6e6] after:bg-white after:content-['']" />
  );
}

export function CoAlarmOverview({ locale, text, common }: ProductViewProps) {
  const { t, ts, img, bg, lines } = productPageHelpers(locale, text);

  return (
    <div className="font-orvibo text-[16px] leading-[1.6] text-[#666666]">
      <div id="overview" className="bg-white">
        {/* sp20_sec_1 */}
        <div
          className="h-[960px] bg-center bg-no-repeat"
          style={bg(
            "/guanwang_second/front/images/products/sp20/bg_01-62cfceacad.webp",
          )}
        >
          <h2 className="pt-[172px] text-center text-[42px] text-[#333333]">
            {t("sec1.title")}
          </h2>
        </div>
        {/* sp20_sec2: the panel under the pointer shows in colour, without its veil */}
        <div className="relative flex h-[960px] overflow-hidden">
          <h2
            className="absolute top-[42px] left-[19.2708%] z-10 h-[74px] w-[1181px] bg-no-repeat text-center text-[30px] leading-[74px] text-white"
            style={bg(
              "/guanwang_second/front/images/products/temp/b_shadow_03-8b2699d3a5.webp",
            )}
          >
            {t("sec2.banner")}
          </h2>
          {PANELS.map(([picture, key]) => (
            <div
              key={key}
              className="group/panel w-1/4 bg-cover bg-center bg-no-repeat grayscale hover:grayscale-0"
              style={bg(picture)}
            >
              <div className="h-full bg-black/30 px-[40px] pt-[450px] text-center group-hover/panel:invisible">
                <p className="text-[24px] text-white">
                  <BalancedLines text={ts(key)} />
                </p>
              </div>
            </div>
          ))}
        </div>
        {/* sp20_sec3: orvibo.com's own product picture is missing on its
            server; this one is cut from the banner, its indicator glowing */}
        <div
          className="h-[959px] overflow-hidden bg-[#eaeaea] bg-center bg-no-repeat text-center"
          style={bg(
            "/guanwang_second/front/images/products/sp20/bg_07-8fa81d8f91.webp",
          )}
        >
          <div className="relative mx-auto h-[650px] w-[670px] pt-[40px]">
            <Image
              src={img("/orvibo/products/co_alarm/product.webp")}
              alt={ts("alt.product")}
              width={670}
              height={600}
              unoptimized
            />
            <span
              aria-hidden
              className="absolute top-[405px] left-[415px] h-[34px] w-[28px] -translate-x-1/2 -translate-y-1/2 rounded-[10px] shadow-[0_0_70px_8px_#ff3e3e] animate-[pulse_1s_linear_infinite] motion-reduce:animate-none"
            />
          </div>
          <h2 className="mx-auto mb-[45px] max-w-[1100px] text-balance text-[36px] text-[#333333]">
            {t("sec3.title")}
          </h2>
          <ul className="mx-auto flex w-max gap-x-[90px]">
            {BADGES.map(([key, place]) => (
              <li
                key={key}
                className={`flex size-[127px] items-center justify-center text-balance rounded-full px-[12px] text-[12px] leading-[1.35] text-white ${place}`}
                style={bg(
                  "/guanwang_second/front/images/products/sp20/icons-0b697ac426.webp",
                )}
              >
                {t(key)}
              </li>
            ))}
          </ul>
        </div>
        {/* sp20_sec_4: orvibo.com's phone picture here (iphone6_01) is missing on its server */}
        <div
          className="h-[951px] bg-center bg-no-repeat text-center"
          style={bg(
            "/guanwang_second/front/images/products/sp20/bg_08-47f2feccda.webp",
          )}
        >
          <h2 className="mx-auto mb-[45px] max-w-[1300px] text-balance pt-[76px] text-[36px] text-[#333333]">
            {t("sec4.title")}
          </h2>
          <p className="mx-auto w-[960px] text-[16px] text-[#888888]">
            {t("sec4.text")}
          </p>
        </div>
        {/* sp20_sec_5: the bubbles keep orvibo.com's right ends, by the phone,
            and grow to the left; the title wraps short of them */}
        <ProductInView
          className="h-[959px] bg-center bg-no-repeat"
          style={bg(
            "/guanwang_second/front/images/products/sp20/bg_09-5ef84f2a42.webp",
          )}
        >
          <div className="relative mx-auto w-[1280px]">
            <span className="sr-only">{t("alt.phone")}</span>
            <h2 className="mb-[40px] w-[540px] pt-[250px] text-[36px] leading-[1.4] text-[#333333]">
              <BalancedLines text={ts("sec5.title")} />
            </h2>
            <p className="w-[420px] text-[16px] text-[#333333]">
              {t("sec5.text")}
            </p>
            {BUBBLES.map(([key, picture, top, delay]) => (
              <p
                key={key}
                className={`absolute right-[420px] h-[48px] whitespace-nowrap border-r-[30px] border-l-[26px] text-[17px] leading-[46px] text-white [border-image-slice:0_30_0_26_fill] ${top} ${RISE} ${delay}`}
                style={{ borderImageSource: `url(${img(picture)})` }}
              >
                {t(key)}
              </p>
            ))}
          </div>
        </ProductInView>
        {/* sp20_sec_6: orvibo.com's phone picture here (iphone6_02) is missing on its server */}
        <div
          className="h-[960px] bg-center bg-no-repeat text-center text-white [text-shadow:0_1px_4px_rgb(0_0_0/0.45)]"
          style={bg(
            "/guanwang_second/front/images/products/sp20/bg_10-8d3ad79d2d.webp",
          )}
        >
          <h2 className="mx-auto mb-[45px] max-w-[1100px] text-balance pt-[76px] text-[36px]">
            {t("sec6.title")}
          </h2>
          <p className="mx-auto w-[928px] text-[16px]">{t("sec6.text")}</p>
        </div>
        {/* sp20_sec_7 */}
        <ProductInView className="pt-[120px] pb-[100px]">
          <h2 className="mb-[175px] text-center text-[34px] font-light text-[#333333]">
            {t("sec7.title")}
          </h2>
          <ul className="mx-auto flex w-max gap-x-[60px]">
            {(
              [
                ["sec7.f1", "bg-[position:0_-292px]"],
                ["sec7.f2", "bg-[position:0_-438px]"],
                ["sec7.f3", "bg-[position:0_0]"],
              ] as const
            ).map(([key, place]) => (
              <li key={key} className="w-[240px]">
                <div
                  className={`mx-auto mb-[30px] size-[146px] rounded-full ${place} ${TURN}`}
                  style={bg(
                    "/guanwang_second/front/images/products/temp/icons_01-0d21e0242b.webp",
                  )}
                />
                <p className="text-balance text-center text-[18px] text-[#333333]">
                  {t(key)}
                </p>
              </li>
            ))}
            <li className="w-[240px]">
              <div
                className={`mx-auto mb-[30px] size-[146px] rounded-full ${TURN}`}
                style={bg(
                  "/guanwang_second/front/images/products/sp20/icon_04_03-e626a4504d.webp",
                )}
              />
              <p className="text-balance text-center text-[18px] text-[#333333]">
                {t("sec7.f4")}
              </p>
            </li>
          </ul>
        </ProductInView>
        {/* sp20_sec_8 */}
        <div className="pt-[136px] pb-[110px] text-center">
          <h2 className="mb-[46px] text-[30px] text-[#333333]">
            {t("spec.title")}
          </h2>
          <SpecLine />
          <div className="relative mx-auto flex h-[238px] w-[1150px] justify-center py-[24px]">
            <p className="absolute top-[24px] left-[86px] text-[18px] text-[#333333]">
              {t("spec.look")}
            </p>
            <figure className="w-[236px]">
              <Image
                src={img(
                  "/guanwang_second/front/images/products/sp20/pro_sp20-c983368609.webp",
                )}
                alt={ts("alt.spec")}
                width={170}
                height={166}
                unoptimized
                className="mx-auto"
              />
              <figcaption className="mt-[10px] text-[16px] text-[#666666]">
                {t("spec.model")}
              </figcaption>
            </figure>
          </div>
          <SpecLine />
          <dl className="mx-auto w-[1150px] text-left text-[18px] text-[#333333]">
            {SPEC_ROWS.map((row) => (
              <Fragment key={row[0][0]}>
                <div className="flex">
                  {row.map(([label, value], i) => (
                    <div
                      key={label}
                      className={
                        row.length === 1
                          ? "flex gap-x-[0.3em] py-[8px] pl-[92px] leading-[32px]"
                          : `flex w-1/2 gap-x-[0.3em] leading-[48px] ${i === 0 ? "pl-[92px]" : "pl-[148px]"}`
                      }
                    >
                      <dt className="shrink-0">{t(label)}</dt>
                      <dd className="text-[#888888]">{t(value)}</dd>
                    </div>
                  ))}
                </div>
                <SpecLine />
              </Fragment>
            ))}
          </dl>
          <p className="mx-auto mt-[30px] w-[1150px] pl-[92px] text-left text-[14px] text-[#999999]">
            {t("spec.note")}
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
