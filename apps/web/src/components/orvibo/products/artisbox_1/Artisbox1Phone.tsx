import { MarketingVideo } from "@/components/orvibo/MarketingVideo";
import { OrviboWatchTrigger } from "@/components/orvibo/OrviboVideoProvider";
import { ProductSlideshow } from "@/components/orvibo/product/ProductSlideshow";
import { productPageHelpers } from "@/components/orvibo/product/productPageHelpers";
import type { ProductViewProps } from "@/lib/orvibo/products/types";
import { cn } from "@v1/ui/utils";
import {
  ARTISBOX1_FEATURES,
  ARTISBOX1_FIGURES,
  ARTISBOX1_FILMS,
  ARTISBOX1_GOLD,
  ARTISBOX1_SLIDES,
} from "./Artisbox1Overview";

/**
 * The ArtisBox 1 on phones. orvibo.com's own phone page for it can no longer
 * be read, so this lays the desktop page out for a 750-wide screen (rem = a
 * hundredth of it): the same pictures and films at their own proportions,
 * with the words on a band of the picture's own colour where they would
 * cover the speaker.
 */
const DIR = "/guanwang_second/front/images/artisbox";

const PHOTO = "bg-cover bg-center bg-no-repeat";

const TITLE = "text-balance text-[0.4rem] leading-[0.56rem] font-extrabold";

const BODY = "text-[0.26rem] leading-[0.42rem] font-medium";

export function Artisbox1Phone({ locale, text, common }: ProductViewProps) {
  const { t, ts, bg, pseudoBg, lines } = productPageHelpers(locale, text);

  return (
    <div className="bg-white font-orvibo text-[0.26rem] leading-[1.6] text-[#666666]">
      <div id="overview-phone">
        {/* banner: the words over the dark top, the speaker under them */}
        <section className="relative h-[10.4rem] overflow-hidden bg-[#0c0615] px-[0.4rem] pt-[0.9rem] text-center">
          <div
            className="absolute inset-x-0 bottom-0 h-[7.6rem] bg-[length:auto_7.6rem] bg-[position:80.7%_100%] bg-no-repeat [mask-image:linear-gradient(to_bottom,transparent,#000_1.2rem)]"
            style={bg(`${DIR}/banner-727302bd03.webp`)}
          />
          <div className="relative">
            <p
              className={cn(
                ARTISBOX1_GOLD,
                "mx-auto text-[0.6rem] leading-[0.78rem] font-extrabold",
              )}
            >
              {t("banner.slogan")}
            </p>
            <h2 className="mt-[0.2rem] flex flex-wrap items-center justify-center text-[0.3rem] leading-[0.42rem] font-medium text-[#d9b675]">
              ArtisBox
              <span className="mr-[0.1rem] ml-[0.08rem] inline-flex size-[0.3rem] items-center justify-center rounded-[0.05rem] border-[0.025rem] border-current text-[0.2rem] leading-none font-semibold">
                1
              </span>
              {t("banner.name")}
            </h2>
          </div>
          <div
            role="img"
            aria-label={ts("alt.award_if")}
            className={cn(
              "absolute bottom-[0.4rem] left-[0.4rem] h-[0.5rem] w-[0.97rem]",
              PHOTO,
            )}
            style={bg(`${DIR}/banner_icon-f2e9fc9034.webp`)}
          />
        </section>
        {/* sec0: six features, three to a row */}
        <section className="bg-[#0f0f0f] px-[0.3rem] py-[0.7rem]">
          <ul className="grid grid-cols-3 gap-x-[0.2rem] gap-y-[0.5rem]">
            {ARTISBOX1_FEATURES.map(([icon, key]) => (
              <li key={key} className="flex flex-col items-center">
                <span
                  className={cn("h-[0.75rem] w-[0.8rem]", PHOTO)}
                  style={bg(icon)}
                />
                <span className="mt-[0.1rem] text-balance text-center text-[0.24rem] leading-[0.34rem] font-extrabold text-white">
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
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 px-[0.4rem] text-center">
            <h2 className={cn(TITLE, "text-white")}>{t("sec1.title")}</h2>
            <OrviboWatchTrigger
              videoSrc={ARTISBOX1_FILMS.full}
              className="mt-[0.2rem]"
              showPlayIcon={false}
            >
              <span
                className="relative inline-block cursor-pointer pr-[0.42rem] text-[0.24rem] leading-[0.34rem] font-normal text-white after:absolute after:top-1/2 after:right-0 after:h-[0.31rem] after:w-[0.32rem] after:-translate-y-1/2 after:bg-[image:var(--after-bg)] after:bg-cover after:bg-center after:bg-no-repeat after:content-['']"
                style={pseudoBg("after", `${DIR}/icon_video-fc745f43a8.webp`)}
              >
                {t("sec1.video_desc")}
              </span>
            </OrviboWatchTrigger>
          </div>
        </section>
        {/* sec2: design, quote and awards */}
        <section className="bg-[#fffbf6] px-[0.4rem] pt-[0.9rem] pb-[1rem] text-[#ad9a87]">
          <h2 className={TITLE}>{t("sec2.title")}</h2>
          <p className={cn(BODY, "mt-[0.24rem]")}>{t("sec2.desc")}</p>
          <div className="mt-[0.6rem] grid grid-cols-2 items-start gap-x-[0.2rem]">
            <div
              role="img"
              aria-label={ts("alt.bedroom")}
              className={cn("aspect-[708/913] w-full", PHOTO)}
              style={bg(`${DIR}/sec2_1-4b7c46df78.webp`)}
            />
            <div
              role="img"
              aria-label={ts("alt.stool")}
              className={cn("aspect-[625/932] w-full", PHOTO)}
              style={bg(`${DIR}/sec2_2-00c753e1e5.webp`)}
            />
          </div>
          <blockquote className="mt-[0.6rem] text-[0.28rem] leading-[0.44rem]">
            <p>{t("sec2.abs_content")}</p>
            <p className="pl-[0.24rem]">{t("sec2.desc_pl")}</p>
          </blockquote>
          <p className="mt-[0.2rem] text-right text-[0.26rem] leading-[0.4rem]">
            {t("sec2.desc_sign")}
          </p>
          <div
            role="img"
            aria-label={ts("alt.frame")}
            className={cn("mt-[0.6rem] aspect-[708/716] w-full", PHOTO)}
            style={bg(`${DIR}/sec2_3-9440651831.webp`)}
          />
          <h3 className="mt-[0.6rem] text-[0.28rem] leading-[0.42rem] font-normal">
            {t("sec2.item2_title")}
          </h3>
          <div
            role="img"
            aria-label={ts("alt.award_logos")}
            className={cn("mt-[0.3rem] aspect-[634/72] w-full", PHOTO)}
            style={bg(`${DIR}/sec2_3_icons-a164f3dae1.webp`)}
          />
          <div
            role="img"
            aria-label={ts("alt.award_list")}
            className={cn("mt-[0.4rem] aspect-[645/185] w-full", PHOTO)}
            style={bg(`${DIR}/sec2_3_rewards-a0623414e0.webp`)}
          />
        </section>
        {/* sec4: the words on a band above the three photos */}
        <section className="bg-[#0f0f0f]">
          <div className="px-[0.4rem] pt-[0.7rem] pb-[0.5rem] text-center text-white">
            <h2 className={TITLE}>{t("sec4.title")}</h2>
            <p className={cn(BODY, "mt-[0.1rem]")}>{t("sec4.desc")}</p>
          </div>
          <ProductSlideshow
            pagination="bars"
            speed={800}
            className="aspect-[1920/960] w-full"
            paginationClassName="bottom-[0.16rem]"
            barColors={{ track: "bg-[#d4d3d3]", fill: "bg-white" }}
            slides={ARTISBOX1_SLIDES.map(([photo, alt]) => ({
              key: alt,
              content: (
                <div
                  role="img"
                  aria-label={ts(alt)}
                  className={cn("aspect-[1920/960] w-full", PHOTO)}
                  style={bg(photo)}
                />
              ),
            }))}
          />
        </section>
        {/* sec5: rooms */}
        <section className="px-[0.4rem] pt-[0.9rem] pb-[1rem] text-center text-black">
          <h2 className={TITLE}>{t("sec5.title")}</h2>
          <p className={cn(BODY, "mt-[0.24rem] text-balance")}>
            {t("sec5.desc")}
          </p>
          <div
            role="img"
            aria-label={ts("alt.dining")}
            className={cn("mt-[0.5rem] aspect-[1440/838] w-full", PHOTO)}
            style={bg(`${DIR}/sec5_1-1d4a3725a3.webp`)}
          />
          <div className="mt-[0.16rem] grid grid-cols-[926fr_464fr] gap-x-[0.16rem]">
            <div
              role="img"
              aria-label={ts("alt.living")}
              className={cn("aspect-[926/605] w-full", PHOTO)}
              style={bg(`${DIR}/sec5_2-5c26d90f79.webp`)}
            />
            <div
              role="img"
              aria-label={ts("alt.lounge")}
              className={cn("aspect-[464/605] w-full", PHOTO)}
              style={bg(`${DIR}/sec5_3-d5a8fc4ff9.webp`)}
            />
          </div>
        </section>
        {/* sec7: the words on a band of the GIF's night blue, the drivers under them */}
        <section className="bg-[#02060e] text-center text-white">
          <div className="relative z-[1] px-[0.4rem] pt-[0.9rem]">
            <h2 className={TITLE}>{t("sec7.title")}</h2>
            <p className={cn(BODY, "mt-[0.2rem] text-balance")}>
              {t("sec7.desc")}
            </p>
          </div>
          <div
            role="img"
            aria-label={ts("alt.drivers")}
            className={cn("-mt-[0.6rem] aspect-[1920/1582] w-full", PHOTO)}
            style={bg(`${DIR}/sec7-3f0d70c8f4.webp`)}
          />
        </section>
        {/* sec8: sound; the words on the film's own near-black */}
        <section className="bg-[#0a0a0a] text-center text-white">
          <div className="px-[0.4rem] pt-[0.9rem]">
            <h2 className={TITLE}>{t("sec8.title")}</h2>
            <p className={cn(BODY, "mt-[0.2rem]")}>{t("sec8.desc")}</p>
            <dl className="mt-[0.5rem] grid grid-cols-3 items-end gap-x-[0.2rem]">
              {ARTISBOX1_FIGURES.map(([value, label]) => (
                <div key={value} className="flex flex-col items-center">
                  <dt className="order-2 mt-[0.06rem] text-balance text-[0.24rem] leading-[0.34rem] font-medium">
                    {t(label)}
                  </dt>
                  <dd className="order-1 text-balance text-[0.34rem] leading-[0.46rem] font-extrabold">
                    {t(value)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <MarketingVideo
            bare
            src={ARTISBOX1_FILMS.sound}
            className="block aspect-[1920/960] w-full"
          />
        </section>
        {/* sec9: stereo pair; 左声道 / 右声道 are in the film */}
        <section className="bg-black text-center text-white">
          <div className="relative z-[1] px-[0.4rem] pt-[0.9rem]">
            <h2 className={TITLE}>{t("sec9.title")}</h2>
            <p className={cn(BODY, "mt-[0.2rem]")}>{t("sec9.desc")}</p>
          </div>
          <MarketingVideo
            bare
            src={ARTISBOX1_FILMS.stereo}
            className="-mt-[0.8rem] block aspect-[1920/1508] w-full"
          />
        </section>
      </div>
      {/* product_detail_tips */}
      <div className="bg-[#202020] px-[0.4rem] py-[0.6rem]">
        <p className="text-[0.22rem] leading-[0.36rem] font-medium text-white/80">
          {lines(common.productDisclaimer)}
        </p>
      </div>
    </div>
  );
}
