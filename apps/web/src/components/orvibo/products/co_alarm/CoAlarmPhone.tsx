import { BalancedLines } from "@/components/orvibo/product/BalancedLines";
import { productPageHelpers } from "@/components/orvibo/product/productPageHelpers";
import type { ProductViewProps } from "@/lib/orvibo/products/types";
import Image from "next/image";

/**
 * The carbon monoxide alarm on phones. orvibo.com's own phone page for it can
 * no longer be read, so this lays the desktop page out for a 750-wide screen
 * (rem = a hundredth of it): the same pictures, cropped to their subject,
 * with the words above or over them.
 */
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

const BADGES = [
  ["sec3.c1", "bg-[position:0_-1rem]"],
  ["sec3.c2", "bg-[position:0_-2rem]"],
  ["sec3.c3", "bg-[position:0_0]"],
] as const;

const BUBBLES = [
  ["sec5.pop1", "/orvibo/products/co_alarm/pop1.webp"],
  ["sec5.pop2", "/orvibo/products/co_alarm/pop2.webp"],
  ["sec5.pop3", "/orvibo/products/co_alarm/pop3.webp"],
] as const;

const FEATURES = [
  ["sec7.f1", "bg-[position:0_-2.92rem]"],
  ["sec7.f2", "bg-[position:0_-4.38rem]"],
  ["sec7.f3", "bg-[position:0_0]"],
] as const;

const SPEC = [
  ["spec.l1", "spec.v1"],
  ["spec.l2", "spec.v2"],
  ["spec.l3", "spec.v3"],
  ["spec.l4", "spec.v4"],
  ["spec.l5", "spec.v5"],
  ["spec.l6", "spec.v6"],
  ["spec.l7", "spec.v7"],
  ["spec.l8", "spec.v8"],
  ["spec.l9", "spec.v9"],
  ["spec.l10", "spec.v10"],
  ["spec.l11", "spec.v11"],
] as const;

export function CoAlarmPhone({ locale, text, common }: ProductViewProps) {
  const { t, ts, img, bg, lines } = productPageHelpers(locale, text);

  return (
    <div className="font-orvibo text-[0.24rem] leading-[1.6] text-[#333333]">
      <div id="overview-phone" className="bg-white">
        {/* banner: the photo centred on the alarm */}
        <section
          className="h-[7.2rem] bg-cover bg-center bg-no-repeat px-[0.4rem] pt-[1.1rem] text-center"
          style={bg(
            "/guanwang_second/front/images/products/sp20/bg_01-62cfceacad.webp",
          )}
        >
          <h2 className="text-balance text-[0.44rem] leading-[1.3] font-medium">
            {t("sec1.title")}
          </h2>
        </section>
        {/* the four questions, one photo band each */}
        <section>
          <h2 className="bg-[#2b2b2b] px-[0.4rem] py-[0.32rem] text-balance text-center text-[0.3rem] leading-[1.4] text-white">
            {t("sec2.banner")}
          </h2>
          {PANELS.map(([picture, key]) => (
            <div
              key={key}
              className="h-[3rem] bg-cover bg-center bg-no-repeat"
              style={bg(picture)}
            >
              <div className="flex h-full items-center justify-center bg-black/35 px-[0.5rem] text-center">
                <p className="text-[0.26rem] leading-[1.5] text-white">
                  <BalancedLines text={ts(key)} />
                </p>
              </div>
            </div>
          ))}
        </section>
        {/* the alarm, its indicator glowing, and its three strengths */}
        <section
          className="bg-[#eaeaea] bg-cover bg-center bg-no-repeat px-[0.4rem] pt-[0.3rem] pb-[0.8rem] text-center"
          style={bg(
            "/guanwang_second/front/images/products/sp20/bg_07-8fa81d8f91.webp",
          )}
        >
          <div className="relative mx-auto w-[5.6rem]">
            <Image
              src={img("/orvibo/products/co_alarm/product.webp")}
              alt={ts("alt.product")}
              width={670}
              height={600}
              unoptimized
              className="w-full"
            />
            <span
              aria-hidden
              className="absolute top-[60.8%] left-[61.9%] h-[0.28rem] w-[0.23rem] -translate-x-1/2 -translate-y-1/2 rounded-[0.08rem] shadow-[0_0_0.6rem_0.06rem_#ff3e3e] animate-[pulse_1s_linear_infinite] motion-reduce:animate-none"
            />
          </div>
          <h2 className="mt-[0.2rem] text-balance text-[0.34rem] leading-[1.4]">
            {t("sec3.title")}
          </h2>
          <ul className="mx-auto mt-[0.5rem] w-fit space-y-[0.3rem] text-left">
            {BADGES.map(([key, place]) => (
              <li key={key} className="flex items-center gap-x-[0.3rem]">
                <span
                  aria-hidden
                  className={`size-[1rem] shrink-0 rounded-full bg-[length:1rem_3rem] ${place}`}
                  style={bg(
                    "/guanwang_second/front/images/products/sp20/icons-0b697ac426.webp",
                  )}
                />
                <span className="max-w-[4.6rem] text-[0.26rem] leading-[1.4]">
                  {t(key)}
                </span>
              </li>
            ))}
          </ul>
        </section>
        {/* the bath: words above, the photo below */}
        <section className="pt-[0.8rem] text-center">
          <h2 className="text-balance px-[0.4rem] text-[0.34rem] leading-[1.4]">
            {t("sec4.title")}
          </h2>
          <p className="mt-[0.3rem] px-[0.4rem] text-[0.24rem] text-[#888888]">
            {t("sec4.text")}
          </p>
          <div
            className="mt-[0.3rem] h-[5.8rem] bg-[length:13.09rem_auto] bg-[position:12%_100%] bg-no-repeat"
            style={bg(
              "/guanwang_second/front/images/products/sp20/bg_08-47f2feccda.webp",
            )}
          />
        </section>
        {/* away from home: words, the three notifications, the phone */}
        <section className="pt-[0.8rem] text-center">
          <h2 className="text-balance px-[0.4rem] text-[0.34rem] leading-[1.4]">
            {t("sec5.title")}
          </h2>
          <p className="mt-[0.3rem] px-[0.4rem] text-[0.24rem]">
            {t("sec5.text")}
          </p>
          <ul className="mt-[0.4rem] flex flex-col items-center gap-y-[0.2rem]">
            {BUBBLES.map(([key, picture]) => (
              <li
                key={key}
                className="h-[0.62rem] max-w-[6.8rem] whitespace-nowrap border-r-[0.39rem] border-l-[0.34rem] text-[0.24rem] leading-[0.6rem] text-white [border-image-slice:0_30_0_26_fill]"
                style={{ borderImageSource: `url(${img(picture)})` }}
              >
                {t(key)}
              </li>
            ))}
          </ul>
          <div
            role="img"
            aria-label={ts("alt.phone")}
            className="h-[8.9rem] bg-[length:20.57rem_auto] bg-[position:94.2%_77.6%] bg-no-repeat"
            style={bg(
              "/guanwang_second/front/images/products/sp20/bg_09-5ef84f2a42.webp",
            )}
          />
        </section>
        {/* the fire: words on a dark band, then the photo */}
        <section className="bg-[#1d1a19] pt-[0.8rem] text-center text-white">
          <h2 className="text-balance px-[0.4rem] text-[0.34rem] leading-[1.4]">
            {t("sec6.title")}
          </h2>
          <p className="mt-[0.3rem] px-[0.4rem] text-[0.24rem] text-white/85">
            {t("sec6.text")}
          </p>
          <div
            className="mt-[0.4rem] h-[5.2rem] bg-[length:auto_100%] bg-[position:38%_100%] bg-no-repeat"
            style={bg(
              "/guanwang_second/front/images/products/sp20/bg_10-8d3ad79d2d.webp",
            )}
          />
        </section>
        {/* four features */}
        <section className="px-[0.4rem] pt-[0.9rem] pb-[0.5rem] text-center">
          <h2 className="text-[0.34rem] font-light">{t("sec7.title")}</h2>
          <ul className="mt-[0.6rem] grid grid-cols-2 gap-x-[0.3rem] gap-y-[0.5rem]">
            {FEATURES.map(([key, place]) => (
              <li key={key}>
                <div
                  className={`mx-auto size-[1.46rem] rounded-full bg-[length:1.46rem_auto] ${place}`}
                  style={bg(
                    "/guanwang_second/front/images/products/temp/icons_01-0d21e0242b.webp",
                  )}
                />
                <p className="mt-[0.2rem] text-balance text-[0.24rem] leading-[1.4]">
                  {t(key)}
                </p>
              </li>
            ))}
            <li>
              <div
                className="mx-auto size-[1.46rem] rounded-full bg-contain"
                style={bg(
                  "/guanwang_second/front/images/products/sp20/icon_04_03-e626a4504d.webp",
                )}
              />
              <p className="mt-[0.2rem] text-balance text-[0.24rem] leading-[1.4]">
                {t("sec7.f4")}
              </p>
            </li>
          </ul>
        </section>
        {/* specifications */}
        <section className="px-[0.4rem] pt-[0.8rem] pb-[0.8rem]">
          <h2 className="text-center text-[0.34rem]">{t("spec.title")}</h2>
          <figure className="mt-[0.4rem] text-center">
            <Image
              src={img(
                "/guanwang_second/front/images/products/sp20/pro_sp20-c983368609.webp",
              )}
              alt={ts("alt.spec")}
              width={170}
              height={166}
              unoptimized
              className="mx-auto w-[1.7rem]"
            />
            <figcaption className="mt-[0.1rem] text-[0.22rem] text-[#666666]">
              {t("spec.model")}
            </figcaption>
          </figure>
          <dl className="mt-[0.4rem] border-t border-t-[#e6e6e6] text-[0.24rem] leading-[1.5]">
            {SPEC.map(([label, value]) => (
              <div
                key={label}
                className="flex gap-x-[0.15rem] border-b border-b-[#e6e6e6] py-[0.16rem]"
              >
                <dt className="w-[2.6rem] shrink-0">{t(label)}</dt>
                <dd className="text-[#888888]">{t(value)}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-[0.3rem] text-[0.2rem] text-[#999999]">
            {t("spec.note")}
          </p>
        </section>
      </div>
      {/* detail_tips */}
      <div className="px-[0.48rem] py-[0.6rem] w-full bg-[#202020]">
        <p className="text-[0.14rem] leading-[0.4rem] font-medium text-white/80 max-w-[19.5rem]">
          {lines(common.productDisclaimer)}
        </p>
      </div>
    </div>
  );
}
