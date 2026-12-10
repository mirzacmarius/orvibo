import Image from "next/image";
import { BalancedLines } from "@/components/orvibo/product/BalancedLines";
import { productPageHelpers } from "@/components/orvibo/product/productPageHelpers";
import type { ProductViewProps } from "@/lib/orvibo/products/types";

/**
 * The smart smoke alarm on phones. orvibo.com's own phone page for it can no
 * longer be read, so this lays the desktop page out for a 750-wide screen
 * (rem = a hundredth of it): the same pictures, cropped to their subject,
 * with the words above them on a band of the picture's own colour.
 */
const BADGES = [
  ["sec3.c1", "bg-[position:0_-1rem]"],
  ["sec3.c2", "bg-[position:0_-2rem]"],
  ["sec3.c3", "bg-[position:0_0]"],
] as const;

const FEATURES = [
  ["sec7.f1", "bg-[position:0_-2.92rem]"],
  ["sec7.f2", "bg-[position:0_-4.38rem]"],
  ["sec7.f3", "bg-[position:0_0]"],
  ["sec7.f4", "bg-[position:0_-1.46rem]"],
] as const;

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

export function PhotoelectricAlarmPhone({
  locale,
  text,
  common,
}: ProductViewProps) {
  const { t, ts, img, bg, lines } = productPageHelpers(locale, text);

  return (
    <div className="font-orvibo text-[0.24rem] leading-[1.6] text-[#333333]">
      <div id="overview-phone" className="bg-white">
        {/* banner: the photo centred on the alarm, its white bottom strip cut off */}
        <section
          className="h-[7.2rem] bg-[length:auto_7.24rem] bg-[position:50%_0] bg-no-repeat px-[0.4rem] pt-[1.1rem] text-center"
          style={bg(
            "/guanwang_second/front/images/products/sf20/bg_01-ffd5645af7.webp",
          )}
        >
          <h2 className="text-balance text-[0.44rem] leading-[1.3] font-medium">
            {t("sec1.title")}
          </h2>
        </section>
        {/* the fire: words on a band of the smoke's colour, then the photo */}
        <section className="bg-[#5f5d4b] pt-[0.8rem] text-center text-white">
          <h2 className="text-balance px-[0.4rem] text-[0.34rem] leading-[1.4]">
            {t("sec2.title")}
          </h2>
          <p className="mt-[0.3rem] px-[0.4rem] text-[0.24rem] text-white/85">
            <BalancedLines text={ts("sec2.text")} />
          </p>
          <div
            className="mt-[0.5rem] h-[4.8rem] bg-cover bg-[position:30%_50%] bg-no-repeat"
            style={bg(
              "/guanwang_second/front/images/products/sf20/bg_02-3291bf4e7d.webp",
            )}
          />
        </section>
        {/* the alarm and its three strengths */}
        <section className="bg-[#eaeaea] px-[0.4rem] pt-[0.5rem] pb-[0.8rem] text-center">
          <Image
            src={img("/orvibo/products/photoelectric_alarm/product.webp")}
            alt={ts("alt.product")}
            width={620}
            height={645}
            unoptimized
            className="mx-auto w-[5.2rem]"
          />
          <h2 className="mt-[0.3rem] text-balance text-[0.34rem] leading-[1.4]">
            {t("sec3.title")}
          </h2>
          <ul className="mx-auto mt-[0.5rem] w-fit space-y-[0.3rem] text-left">
            {BADGES.map(([key, place]) => (
              <li key={key} className="flex items-center gap-x-[0.3rem]">
                <span
                  aria-hidden
                  className={`size-[1rem] shrink-0 rounded-full bg-[length:1rem_3rem] ${place}`}
                  style={bg(
                    "/guanwang_second/front/images/products/sf20/icons-0b697ac426.webp",
                  )}
                />
                <span className="max-w-[4.6rem] text-[0.26rem] leading-[1.4]">
                  {t(key)}
                </span>
              </li>
            ))}
          </ul>
        </section>
        {/* the smoking plug: words above, the socket below */}
        <section className="bg-[#e8ebed] pt-[0.8rem] text-center">
          <h2 className="text-balance px-[0.4rem] text-[0.34rem] leading-[1.4]">
            {t("sec4.title")}
          </h2>
          <p className="mt-[0.3rem] px-[0.4rem] text-[0.24rem]">
            {t("sec4.text")}
          </p>
          <div
            className="mt-[0.4rem] h-[6.2rem] bg-[length:16rem_auto] bg-[position:88%_0%] bg-no-repeat"
            style={bg(
              "/guanwang_second/front/images/products/sf20/bg_03-35a380e350.webp",
            )}
          />
        </section>
        {/* the alarm going off: words above, the phone in alarm below */}
        <section className="bg-[#705e7b] pt-[0.8rem] text-center text-white">
          <h2 className="text-balance px-[0.4rem] text-[0.34rem] leading-[1.4]">
            {t("sec5.title")}
          </h2>
          <p className="mt-[0.3rem] px-[0.4rem] text-[0.24rem] text-white/85">
            <BalancedLines text={ts("sec5.text")} />
          </p>
          <div
            role="img"
            aria-label={ts("alt.alarm")}
            className="mt-[0.2rem] h-[8.4rem] bg-[length:17.5rem_auto] bg-[position:3.6%_100%] bg-no-repeat"
            style={bg(
              "/guanwang_second/front/images/products/sf20/bg_04-77bb1387a0.webp",
            )}
          />
        </section>
        {/* the app: words above, the phone below */}
        <section className="bg-[#f2f2f2] pt-[0.8rem] text-center">
          <h2 className="px-[0.4rem] text-[0.34rem] leading-[1.4]">
            <BalancedLines text={ts("sec6.title")} />
          </h2>
          <p className="mt-[0.3rem] px-[0.4rem] text-[0.24rem]">
            {t("sec6.text")}
          </p>
          <div
            role="img"
            aria-label={ts("alt.phone")}
            className="mt-[0.2rem] h-[8.6rem] bg-[length:19.2rem_auto] bg-[position:23.5%_100%] bg-no-repeat"
            style={bg(
              "/guanwang_second/front/images/products/sf20/bg_05-a5bc3cfbf7.webp",
            )}
          />
        </section>
        {/* four details */}
        <section className="px-[0.4rem] pt-[0.9rem] pb-[0.2rem] text-center">
          <h2 className="text-balance text-[0.34rem] leading-[1.4]">
            {t("sec7.title")}
          </h2>
          <ul className="mt-[0.6rem] grid grid-cols-2 gap-x-[0.3rem] gap-y-[0.5rem]">
            {FEATURES.map(([key, place]) => (
              <li key={key}>
                <div
                  className={`mx-auto size-[1.46rem] rounded-full bg-[length:1.46rem_auto] ${place}`}
                  style={bg(
                    "/guanwang_second/front/images/products/sf20/icons2-536de381f6.webp",
                  )}
                />
                <p className="mt-[0.2rem] text-balance text-[0.24rem] leading-[1.4]">
                  {t(key)}
                </p>
              </li>
            ))}
          </ul>
        </section>
        {/* specifications */}
        <section className="px-[0.4rem] pt-[0.8rem] pb-[0.8rem]">
          <h2 className="text-center text-[0.34rem]">{t("install.title2")}</h2>
          <Image
            src={img(
              "/guanwang_second/front/images/products/sf20/pro-2711afe472.webp",
            )}
            alt={ts("alt.spec")}
            width={280}
            height={280}
            unoptimized
            className="mx-auto mt-[0.4rem] w-[2.4rem]"
          />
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
            {t("install.note")}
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
