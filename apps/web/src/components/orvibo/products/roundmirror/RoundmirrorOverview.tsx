import { BalancedLines } from "@/components/orvibo/product/BalancedLines";
import { TextImage } from "@/components/orvibo/product/TextImage";
import { productPageHelpers } from "@/components/orvibo/product/productPageHelpers";
import type { Locale } from "@/lib/orvibo/i18n";
import type { ProductPageText } from "@/lib/orvibo/products/page-text";
import type { ProductViewProps } from "@/lib/orvibo/products/types";
import Image from "next/image";
import type { ReactNode } from "react";
import { RoundmirrorModes } from "./RoundmirrorModes";
import { ROUNDMIRROR_WORDS } from "./pictureWords";

const DIR = "/guanwang_second/front/images/new/products/roundmirror";

export const ROUNDMIRROR_PICTURES = {
  banner: `${DIR}/rm_sec1-473c091f3c.webp`,
  mirror: `${DIR}/rm_sec2-cba6dae8dd.webp`,
  edge: `${DIR}/rm_sec6-4e41eac85d.webp`,
  product: "/orvibo/products/roundmirror/product.webp",
} as const;

/** The mirror's picture (rm_sec2) without words; the sleep screen lights up over the mirror when it is awake. */
const MIRROR = {
  src: ROUNDMIRROR_PICTURES.mirror,
  width: 1928,
  height: 1100,
  labels: [],
};

/** The spec list, in orvibo.com's order: label key, value key (the values are spec.*_v). */
export const ROUNDMIRROR_SPECS = [
  "display",
  "resolution",
  "colors",
  "cpu",
  "gpu",
  "ram",
  "rom",
  "os",
  "ports",
  "power",
  "wifi",
  "bluetooth",
  "touch",
  "ip",
  "speakers",
  "switch",
  "sensing",
] as const;

/**
 * The mirror on its dark wall, as a TextImage whose box crops it like a background (`fit`), with the sleep screen
 * placed on the mirror itself (orvibo.com put it at 174, 295 of the 1928 x 1100 picture, 612 px wide), so the
 * screen stays on the mirror however the section crops the picture.
 */
export function RoundmirrorBackground({
  locale,
  text,
  alt,
  fitX,
}: {
  locale: Locale;
  text: ProductPageText;
  alt: string;
  /** Where the picture sits across (0 = its left edge at the box's; or a CSS length): the mirror is on its left. */
  fitX: number | string;
}) {
  return (
    <TextImage
      picture={MIRROR}
      locale={locale}
      text={text}
      alt={alt}
      fit={{ size: "cover", x: fitX, y: 50 }}
      className="absolute inset-0 -z-10"
    >
      <div className="absolute top-[26.818%] left-[9.025%] w-[31.743%] opacity-0 transition-opacity duration-500 group-data-[awake]:opacity-100">
        <TextImage
          picture={ROUNDMIRROR_WORDS.active}
          locale={locale}
          text={text}
        />
      </div>
    </TextImage>
  );
}

/**
 * The desktop picture's left edge: at the box's, or further left on screens too narrow for orvibo.com's layout
 * (1024 to about 1250 px wide, where the rem stays 75 px), so the mirror (its right edge at 41.13% of the picture,
 * which covers the box: max(100cqw, 175.27cqh) wide) ends before the switch's column (RoundmirrorModes' COLUMN).
 */
const MIRROR_LEFT =
  "min(0px, min(9.36rem, 100cqw - 6.2rem) - 0.2rem - 0.4113 * max(100cqw, 175.27cqh))";

/** A section whose words sit on its picture (a TextImage behind them, cropped like a background). */
export function PictureSection({
  picture,
  locale,
  text,
  className,
  children,
}: {
  picture: (typeof ROUNDMIRROR_WORDS)[keyof typeof ROUNDMIRROR_WORDS];
  locale: Locale;
  text: ProductPageText;
  className: string;
  children: ReactNode;
}) {
  return (
    <section
      className={`relative isolate overflow-hidden bg-black text-center text-white ${className}`}
    >
      <TextImage
        picture={picture}
        locale={locale}
        text={text}
        fit={{ size: "cover", x: 50, y: 50 }}
        className="absolute inset-0 -z-10"
      />
      {children}
    </section>
  );
}

const TITLE = "text-[0.48rem] leading-[0.58rem] font-bold";
const DESC = "text-[0.24rem] leading-[0.32rem] font-normal";

export function RoundmirrorOverview({
  locale,
  text,
  common,
}: ProductViewProps) {
  const { t, ts, bg, img, lines } = productPageHelpers(locale, text);

  return (
    <div className="bg-white font-orvibo text-[16px] leading-[1.6] text-[#111]">
      <div id="overview">
        {/* rm_sec1: banner */}
        <section
          className="relative h-[9.3rem] bg-cover bg-center bg-no-repeat pt-[3.49rem] text-center text-white"
          style={bg(ROUNDMIRROR_PICTURES.banner)}
        >
          <span
            role="img"
            aria-label={ts("alt.banner")}
            className="absolute inset-0"
          />
          <h1 className="relative text-[0.6rem] leading-[0.72rem] font-bold">
            {t("rm_sec1.rm1_text")}
          </h1>
          <p className="relative mt-[0.14rem] text-[0.24rem] leading-[0.32rem] font-normal">
            {t("rm_sec1.rm1_text2")}
          </p>
        </section>

        {/* rm_sec2: one mirror, two modes */}
        <RoundmirrorModes
          variant="desktop"
          className="h-[11rem]"
          background={
            <RoundmirrorBackground
              locale={locale}
              text={text}
              alt={ts("alt.mirror")}
              fitX={MIRROR_LEFT}
            />
          }
          title={t("rm_sec2.rm2_title")}
          rest={{
            title: ts("rm_sec2.rest_title"),
            text: t("rm_sec2.rest_text"),
          }}
          awake={{
            title: ts("rm_sec2.awake_title"),
            text: t("rm_sec2.awake_text"),
          }}
        />

        {/* rm_sec3: the new smart system */}
        <PictureSection
          picture={ROUNDMIRROR_WORDS.sec3}
          locale={locale}
          text={text}
          className="h-[8.49rem] pt-[0.72rem]"
        >
          <h2 className={TITLE}>{t("rm_sec3.rm3_text")}</h2>
          <p className={`mt-[0.21rem] ${DESC}`}>{t("rm_sec3.rm3_text2")}</p>
        </PictureSection>

        {/* rm_sec4: health (white words on a light photo, as orvibo.com: a soft shadow keeps them legible) */}
        <PictureSection
          picture={ROUNDMIRROR_WORDS.sec4}
          locale={locale}
          text={text}
          className="h-[10.17rem] pt-[0.75rem] [text-shadow:0_0_0.1rem_rgba(0,0,0,0.25)]"
        >
          <h2 className={TITLE}>{t("rm_sec4.rm4_text")}</h2>
          <p className={`mx-auto mt-[0.18rem] max-w-[12.4rem] ${DESC}`}>
            <BalancedLines text={ts("rm_sec4.rm4_text2")} />
          </p>
        </PictureSection>

        {/* rm_sec5: everything connected */}
        <PictureSection
          picture={ROUNDMIRROR_WORDS.sec5}
          locale={locale}
          text={text}
          className="h-[11.41rem] pt-[0.81rem] [text-shadow:0_0_0.1rem_rgba(0,0,0,0.3)]"
        >
          <h2 className={TITLE}>{t("rm_sec5.rm5_text")}</h2>
          <p
            className={`mx-auto mt-[0.21rem] max-w-[11.6rem] text-balance ${DESC}`}
          >
            {t("rm_sec5.rm5_text2")}
          </p>
        </PictureSection>

        {/* rm_sec6: the frame */}
        <section
          className="relative h-[9.7rem] bg-cover bg-center bg-no-repeat text-white"
          style={bg(ROUNDMIRROR_PICTURES.edge)}
        >
          <span
            role="img"
            aria-label={ts("alt.edge")}
            className="absolute inset-0"
          />
          <div className="absolute top-[4.31rem] left-[9.26rem]">
            <h2 className={TITLE}>{t("rm_sec6.rm6_text")}</h2>
            <p className={`mt-[0.18rem] whitespace-nowrap ${DESC}`}>
              {t("rm_sec6.rm6_text2")}
            </p>
          </div>
        </section>

        {/* rm_sec7: any room */}
        <PictureSection
          picture={ROUNDMIRROR_WORDS.sec7}
          locale={locale}
          text={text}
          className="h-[11.21rem] pt-[0.75rem]"
        >
          <h2 className={TITLE}>{t("rm_sec7.rm7_text")}</h2>
          <p className={`mt-[0.22rem] ${DESC}`}>{t("rm_sec7.rm7_text2")}</p>
        </PictureSection>

        {/* rm_sec8: the spec block (broken on orvibo.com's own page, and its product picture never uploaded) */}
        <section className="bg-white py-[0.9rem]">
          <div className="mx-auto w-[12rem]">
            <div className="flex h-[4.75rem] items-center justify-between border-[#cccccc] border-b">
              <h2 className="text-[0.3rem] leading-[0.3rem] font-normal text-[#111]">
                {t("rm_sec8.rm8_product_title")}
              </h2>
              <Image
                src={img(ROUNDMIRROR_PICTURES.product)}
                alt={ts("alt.product")}
                width={637}
                height={839}
                unoptimized
                className="mr-[1.6rem] h-[3.6rem] w-auto"
              />
            </div>
            <div className="flex pt-[0.66rem]">
              <h2 className="w-[2.08rem] shrink-0 text-[0.3rem] leading-[0.36rem] font-normal text-[#111]">
                {t("rm_sec8.rm8_parameter_title")}
              </h2>
              <dl className="grid flex-1 grid-cols-2 gap-x-[0.6rem] text-[0.16rem] leading-[0.24rem] font-normal">
                {ROUNDMIRROR_SPECS.map((k) => (
                  <div key={k} className="flex py-[0.06rem]">
                    <dt className="w-[1.7rem] shrink-0 pr-[0.16rem] text-[#111]">
                      {t(`spec.${k}`)}
                    </dt>
                    <dd className="text-[#2f2f2f]">{t(`spec.${k}_v`)}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <p className="mt-[0.4rem] pl-[2.08rem] text-[0.14rem] leading-[0.22rem] font-normal text-[#666]">
              {t("rm_sec8.data_source_tips")}
            </p>
          </div>
        </section>
      </div>
      {/* product_detail_tips */}
      <div className="bg-[#202020] p-[60px]">
        <p className="mx-auto max-w-[1200px] text-[14px] leading-[24px] font-medium text-white/80">
          {lines(common.productDisclaimer)}
        </p>
      </div>
    </div>
  );
}
