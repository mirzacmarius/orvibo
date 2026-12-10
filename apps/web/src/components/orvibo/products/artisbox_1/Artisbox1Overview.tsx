import { MarketingVideo } from "@/components/orvibo/MarketingVideo";
import { OrviboWatchTrigger } from "@/components/orvibo/OrviboVideoProvider";
import { BalancedLines } from "@/components/orvibo/product/BalancedLines";
import { ProductReveal } from "@/components/orvibo/product/ProductReveal";
import { ProductSlideshow } from "@/components/orvibo/product/ProductSlideshow";
import { productPageHelpers } from "@/components/orvibo/product/productPageHelpers";
import type { ProductViewProps } from "@/lib/orvibo/products/types";
import { cn } from "@v1/ui/utils";

const DIR = "/guanwang_second/front/images/artisbox";

/** Full-bleed photo backgrounds. */
const PHOTO = "bg-cover bg-center bg-no-repeat";

/** The six features under the hero: icon, text key. */
export const ARTISBOX1_FEATURES = [
  [`${DIR}/logo_01-326e15b784.svg`, "sec0.item_desc"],
  [`${DIR}/logo_02-6fc1324eef.svg`, "sec0.item_desc2"],
  [`${DIR}/logo_03-047e01f335.svg`, "sec0.item_desc3"],
  [`${DIR}/logo_04-df0e9d300a.svg`, "sec0.item_desc4"],
  [`${DIR}/logo_05-c0aaaab924.svg`, "sec0.item_desc5"],
  [`${DIR}/logo_06-c24b50e060.svg`, "sec0.item_desc6"],
] as const;

/** The three carousel photos, in orvibo.com's order: photo, alt key. */
export const ARTISBOX1_SLIDES = [
  [`${DIR}/sec4_2-bc65c465ad.webp`, "alt.slide_table"],
  [`${DIR}/sec4_1-9b01b46960.webp`, "alt.slide_sofa"],
  [`${DIR}/sec4_3-f35140e41f.webp`, "alt.slide_chair"],
] as const;

/** The sound section's three figures: value key, label key. */
export const ARTISBOX1_FIGURES = [
  ["sec8.item_title", "sec8.item_desc"],
  ["sec8.item_title2", "sec8.item_desc2"],
  ["sec8.item_title3", "sec8.item_desc3"],
] as const;

export const ARTISBOX1_FILMS = {
  hero: "/8f4239b1vodgzp1251222210/943421a85285890818162950024/1jgVaEoUlGYA.mp4",
  full: "/8f4239b1vodgzp1251222210/94342a4b5285890818162950234/dEkE2B0a5u0A.mp4",
  sound:
    "/8f4239b1vodgzp1251222210/94392a935285890818162959620/fmbaMVmrb0IA.mp4",
  stereo:
    "/8f4239b1vodgzp1251222210/005d08fc387702292179836355/JUaPEtwanSgA.mp4",
} as const;

/** The banner's slogan: cream to gold, as orvibo.com's picture of it. */
export const ARTISBOX1_GOLD =
  "w-fit bg-[linear-gradient(160deg,#fff7eb_10%,#d9b675_90%)] bg-clip-text text-transparent";

const TITLE = "text-[0.48rem] leading-[0.76rem] font-extrabold";

export function Artisbox1Overview({ locale, text, common }: ProductViewProps) {
  const { t, ts, bg, pseudoBg, lines } = productPageHelpers(locale, text);

  return (
    <div className="bg-white font-orvibo text-[16px] leading-[1.6] text-[#666666]">
      <div id="overview">
        {/* artisbox__banner: the slogan was a picture; it is page text now */}
        <section
          className={cn("relative h-[10.04rem]", PHOTO)}
          style={bg(`${DIR}/banner-727302bd03.webp`)}
        >
          <div className="absolute top-[2.35rem] left-[3.75rem]">
            <p
              className={cn(
                ARTISBOX1_GOLD,
                "text-[0.62rem] leading-[0.92rem] font-extrabold",
              )}
            >
              {t("banner.slogan")}
            </p>
            <h2 className="mt-[0.38rem] flex items-center text-[0.3rem] leading-[0.42rem] font-medium text-[#d9b675]">
              ArtisBox
              <span className="mr-[0.1rem] ml-[0.08rem] inline-flex size-[0.28rem] items-center justify-center rounded-[0.05rem] border-[0.025rem] border-current text-[0.19rem] leading-none font-semibold">
                1
              </span>
              {t("banner.name")}
            </h2>
            <div
              role="img"
              aria-label={ts("alt.award_if")}
              className={cn("mt-[1.68rem] h-[0.66rem] w-[1.28rem]", PHOTO)}
              style={bg(`${DIR}/banner_icon-f2e9fc9034.webp`)}
            />
          </div>
        </section>
        {/* sec0: six features, three to a row, on orvibo.com's column centres */}
        <section className="h-[6.02rem] bg-[#0f0f0f] pt-[1.1rem]">
          <ul className="grid grid-cols-[repeat(3,4.02rem)] justify-center gap-y-[1.06rem]">
            {ARTISBOX1_FEATURES.map(([icon, key]) => (
              <li key={key} className="flex flex-col items-center">
                <span
                  className={cn("h-[0.94rem] w-[1rem]", PHOTO)}
                  style={bg(icon)}
                />
                <span className="mt-[0.12rem] max-w-[3.8rem] text-center text-[0.24rem] leading-[0.4rem] font-extrabold text-white">
                  {t(key)}
                </span>
              </li>
            ))}
          </ul>
        </section>
        {/* sec1: film, with the full film in the player */}
        <section className="relative">
          <MarketingVideo
            bare
            src={ARTISBOX1_FILMS.hero}
            className="block aspect-[1920/960] w-full"
          />
          <ProductReveal className="absolute inset-0 z-[10] flex flex-col items-center justify-center bg-black/20">
            <h2 className={cn(TITLE, "text-center text-white")}>
              {t("sec1.title")}
            </h2>
            <OrviboWatchTrigger
              videoSrc={ARTISBOX1_FILMS.full}
              className="mt-[0.3rem]"
              showPlayIcon={false}
            >
              <span
                className="relative inline-block cursor-pointer pr-[0.38rem] text-[0.2rem] leading-[0.28rem] font-normal text-white after:absolute after:top-1/2 after:right-0 after:h-[0.26rem] after:w-[0.27rem] after:-translate-y-1/2 after:bg-[image:var(--after-bg)] after:bg-cover after:bg-center after:bg-no-repeat after:content-['']"
                style={pseudoBg("after", `${DIR}/icon_video-fc745f43a8.webp`)}
              >
                {t("sec1.video_desc")}
              </span>
            </OrviboWatchTrigger>
          </ProductReveal>
        </section>
        {/* sec2: design, quote and awards around four photos */}
        <section className="h-[26.72rem] bg-[#fffbf6] pt-[2.07rem] pb-[2.76rem] pl-[2.42rem] text-[#ad9a87]">
          <div className="relative flex h-full w-full flex-col justify-between">
            <div className="flex">
              <div
                role="img"
                aria-label={ts("alt.bedroom")}
                className={cn("h-[9.13rem] w-[7.08rem] shrink-0", PHOTO)}
                style={bg(`${DIR}/sec2_1-4b7c46df78.webp`)}
              />
              <ProductReveal className="ml-[0.94rem] max-w-[8.5rem] pt-[1.48rem]">
                <h2 className={cn(TITLE, "text-balance")}>{t("sec2.title")}</h2>
                <p className="mt-[0.3rem] text-[0.2rem] leading-[0.38rem] font-medium">
                  <BalancedLines text={ts("sec2.desc")} />
                </p>
              </ProductReveal>
            </div>
            <div className="flex">
              <div
                role="img"
                aria-label={ts("alt.frame")}
                className={cn("h-[7.16rem] w-[7.08rem] shrink-0", PHOTO)}
                style={bg(`${DIR}/sec2_3-9440651831.webp`)}
              />
              <ProductReveal className="ml-[0.94rem] max-w-[6.45rem] pt-[2.34rem]">
                <h3 className="text-[0.25rem] leading-[0.34rem] font-normal">
                  {t("sec2.item2_title")}
                </h3>
                <div
                  role="img"
                  aria-label={ts("alt.award_logos")}
                  className={cn("mt-[0.34rem] h-[0.72rem] w-[6.34rem]", PHOTO)}
                  style={bg(`${DIR}/sec2_3_icons-a164f3dae1.webp`)}
                />
                <div
                  role="img"
                  aria-label={ts("alt.award_list")}
                  className={cn("mt-[1rem] h-[1.85rem] w-[6.45rem]", PHOTO)}
                  style={bg(`${DIR}/sec2_3_rewards-a0623414e0.webp`)}
                />
              </ProductReveal>
            </div>
            <div className="absolute top-[5.91rem] left-0 flex h-[9.32rem] w-full">
              <ProductReveal className="mr-[0.94rem] w-[7.08rem] shrink-0 pt-[4.66rem] text-[0.25rem] leading-[0.34rem] font-normal">
                <blockquote>
                  <p>{t("sec2.abs_content")}</p>
                  <p className="pl-[0.24rem]">{t("sec2.desc_pl")}</p>
                </blockquote>
                <p className="mt-[0.36rem] pr-[0.4rem] text-right">
                  {t("sec2.desc_sign")}
                </p>
              </ProductReveal>
              <div
                role="img"
                aria-label={ts("alt.stool")}
                className={cn("h-full w-[6.25rem]", PHOTO)}
                style={bg(`${DIR}/sec2_2-00c753e1e5.webp`)}
              />
            </div>
          </div>
        </section>
        {/* sec4: three photos, bars under them */}
        <ProductSlideshow
          pagination="bars"
          speed={800}
          className="h-[9.6rem] w-full"
          paginationClassName="bottom-[0.4rem]"
          barColors={{ track: "bg-[#d4d3d3]", fill: "bg-white" }}
          slides={ARTISBOX1_SLIDES.map(([photo, alt]) => ({
            key: alt,
            content: (
              <div
                role="img"
                aria-label={ts(alt)}
                className={cn("h-[9.6rem] w-full", PHOTO)}
                style={bg(photo)}
              />
            ),
          }))}
        >
          <ProductReveal className="pointer-events-none absolute top-[0.8rem] left-0 z-[10] w-full text-center text-white">
            <h2 className={TITLE}>{t("sec4.title")}</h2>
            <p className="text-[0.2rem] leading-[0.32rem] font-medium">
              {t("sec4.desc")}
            </p>
          </ProductReveal>
        </ProductSlideshow>
        {/* sec5: rooms */}
        <section className="flex w-full flex-col items-center pt-[1.2rem] pb-[1.8rem] text-black">
          <ProductReveal className="text-center">
            <h2 className={TITLE}>{t("sec5.title")}</h2>
            <p className="mx-auto mt-[0.3rem] max-w-[10.4rem] text-[0.2rem] leading-[0.32rem] font-medium">
              <BalancedLines text={ts("sec5.desc")} />
            </p>
          </ProductReveal>
          <div className="mt-[0.62rem] w-[14.4rem]">
            <div
              role="img"
              aria-label={ts("alt.dining")}
              className={cn("h-[8.38rem] w-full", PHOTO)}
              style={bg(`${DIR}/sec5_1-1d4a3725a3.webp`)}
            />
            <div className="mt-[0.56rem] flex h-[6.05rem] justify-between">
              <div
                role="img"
                aria-label={ts("alt.living")}
                className={cn("h-full w-[9.26rem]", PHOTO)}
                style={bg(`${DIR}/sec5_2-5c26d90f79.webp`)}
              />
              <div
                role="img"
                aria-label={ts("alt.lounge")}
                className={cn("h-full w-[4.64rem]", PHOTO)}
                style={bg(`${DIR}/sec5_3-d5a8fc4ff9.webp`)}
              />
            </div>
          </div>
        </section>
        {/* sec7: the drivers (an animated GIF) */}
        <section
          className={cn("h-[15.47rem] pt-[1.1rem]", PHOTO)}
          style={bg(`${DIR}/sec7-3f0d70c8f4.webp`)}
        >
          <ProductReveal className="text-center text-white">
            <h2 className={TITLE}>{t("sec7.title")}</h2>
            <p className="mt-[0.32rem] text-[0.2rem] leading-[0.32rem] font-medium">
              {t("sec7.desc")}
            </p>
            <p className="sr-only">{t("alt.drivers")}</p>
          </ProductReveal>
        </section>
        {/* sec8: sound, over a film */}
        <section className="relative">
          <MarketingVideo
            bare
            src={ARTISBOX1_FILMS.sound}
            className="block aspect-[1920/960] w-full"
          />
          <ProductReveal className="absolute inset-0 z-[10] flex flex-col items-center justify-center bg-black/20 text-center text-white">
            <h2 className={TITLE}>{t("sec8.title")}</h2>
            <p className="mx-auto mt-[0.2rem] max-w-[12.5rem] text-[0.2rem] leading-[0.32rem] font-medium">
              <BalancedLines text={ts("sec8.desc")} />
            </p>
            <dl className="mt-[1.08rem] flex justify-center gap-x-[1.26rem]">
              {ARTISBOX1_FIGURES.map(([value, label]) => (
                <div key={value} className="flex flex-col items-center">
                  <dt className="order-2 mt-[0.14rem] text-[0.28rem] leading-[0.48rem] font-medium">
                    {t(label)}
                  </dt>
                  <dd className="order-1 text-[0.42rem] leading-[0.76rem] font-extrabold">
                    {t(value)}
                  </dd>
                </div>
              ))}
            </dl>
          </ProductReveal>
        </section>
        {/* sec9: stereo pair; 左声道 / 右声道 are in the film */}
        <section className="relative">
          <MarketingVideo
            bare
            src={ARTISBOX1_FILMS.stereo}
            className="block aspect-[1920/1508] w-full"
          />
          <ProductReveal className="absolute top-[1.77rem] left-0 w-full text-center text-white">
            <h2 className={TITLE}>{t("sec9.title")}</h2>
            <p className="mx-auto mt-[0.24rem] max-w-[11.8rem] text-[0.2rem] leading-[0.32rem] font-medium">
              <BalancedLines text={ts("sec9.desc")} />
            </p>
          </ProductReveal>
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
