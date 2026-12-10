import { BalancedLines } from "@/components/orvibo/product/BalancedLines";
import { productPageHelpers } from "@/components/orvibo/product/productPageHelpers";
import type { ProductViewProps } from "@/lib/orvibo/products/types";
import Image from "next/image";

/**
 * The combustible gas sensor on phones. orvibo.com's own phone page for it
 * can no longer be read, so this lays the desktop page out for a 750-wide
 * screen (rem = a hundredth of it): the same pictures, cropped to their
 * subject, with the words above or over them.
 */
const BADGES = [
  ["sec3.c1", "bg-[position:0_-3rem]"],
  ["sec3.c2", "bg-[position:0_-4rem]"],
  ["sec3.c3", "bg-[position:0_-2rem]"],
  ["sec3.c4", "bg-[position:0_0]"],
  ["sec3.c5", "bg-[position:0_-1rem]"],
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
] as const;

export function GasSensorPhone({ locale, text, common }: ProductViewProps) {
  const { t, ts, img, bg, lines } = productPageHelpers(locale, text);

  return (
    <div className="font-orvibo text-[0.24rem] leading-[1.6] text-[#333333]">
      <div id="overview-phone" className="bg-white">
        {/* banner: the photo centred on the sensor */}
        <section
          className="h-[7.2rem] bg-cover bg-center bg-no-repeat px-[0.4rem] pt-[1.1rem] text-center"
          style={bg(
            "/guanwang_second/front/images/products/sg20/bg_01-82a2cfac19.webp",
          )}
        >
          <h1 className="text-balance text-[0.44rem] leading-[1.3] font-medium">
            {t("sec1.title")}
          </h1>
        </section>
        {/* the gas explosion: words on a dark band, then the photo */}
        <section className="bg-[#352d24] pt-[0.8rem] text-center text-white">
          <h2 className="text-balance px-[0.4rem] text-[0.34rem] leading-[1.4]">
            {t("sec2.title")}
          </h2>
          <p className="mt-[0.3rem] px-[0.4rem] text-[0.24rem] text-white/85">
            <BalancedLines text={ts("sec2.text")} />
          </p>
          <div
            className="mt-[0.5rem] h-[4.8rem] bg-cover bg-[position:30%_50%] bg-no-repeat"
            style={bg(
              "/guanwang_second/front/images/products/sg20/bg_02-a77dcecec4.webp",
            )}
          />
        </section>
        {/* the sensor, its legend translated, and its five strengths */}
        <section className="bg-[#eaeaea] px-[0.4rem] pt-[0.6rem] pb-[0.8rem] text-center">
          <Image
            src={img(
              "/guanwang_second/front/images/products/sg20/pro-76860f3547.webp",
            )}
            alt={ts("alt.product")}
            width={800}
            height={800}
            unoptimized
            className="mx-auto w-[5.6rem]"
          />
          <h2 className="mt-[0.3rem] text-balance text-[0.34rem] leading-[1.4]">
            {t("sec3.title")}
          </h2>
          <ul className="mx-auto mt-[0.5rem] w-fit space-y-[0.3rem] text-left">
            {BADGES.map(([key, place]) => (
              <li key={key} className="flex items-center gap-x-[0.3rem]">
                <span
                  aria-hidden
                  className={`size-[1rem] shrink-0 rounded-full bg-[length:1rem_5rem] ${place}`}
                  style={bg(
                    "/guanwang_second/front/images/products/sg20/icons2-21fb4269b3.webp",
                  )}
                />
                <span className="max-w-[4.6rem] text-[0.26rem] leading-[1.4]">
                  {t(key)}
                </span>
              </li>
            ))}
          </ul>
        </section>
        {/* the kitchen: words above, the hob below */}
        <section className="pt-[0.8rem] text-center">
          <h2 className="text-balance px-[0.4rem] text-[0.34rem] leading-[1.4]">
            {t("sec4.title")}
          </h2>
          <p className="mt-[0.3rem] px-[0.4rem] text-[0.24rem]">
            {t("sec4.text")}
          </p>
          <div
            className="mt-[0.3rem] h-[3.9rem] bg-[length:11.52rem_auto] bg-[position:97%_92%] bg-no-repeat"
            style={bg(
              "/guanwang_second/front/images/products/sg20/bg_04-c613556a4f.webp",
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
              "/guanwang_second/front/images/products/sg20/bg_06-a48a202c5a.webp",
            )}
          />
        </section>
        {/* four details */}
        <section className="bg-[#f7f7f7] px-[0.4rem] pt-[0.9rem] pb-[0.7rem] text-center">
          <h2 className="text-balance text-[0.34rem] leading-[1.4]">
            {t("sec7.title")}
          </h2>
          <ul className="mt-[0.6rem] grid grid-cols-2 gap-x-[0.3rem] gap-y-[0.5rem]">
            {FEATURES.map(([key, place]) => (
              <li key={key}>
                <div
                  className={`mx-auto size-[1.46rem] rounded-full bg-[length:1.46rem_auto] ${place}`}
                  style={bg(
                    "/guanwang_second/front/images/products/sg20/icons-f8960251c3.webp",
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
              "/guanwang_second/front/images/products/sg20/pro1-6b33e0c065.webp",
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
