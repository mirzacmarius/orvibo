import { MarketingVideo } from "@/components/orvibo/MarketingVideo";
import { ProductReveal } from "@/components/orvibo/product/ProductReveal";
import {
  TextImage,
  type TextImagePicture,
} from "@/components/orvibo/product/TextImage";
import { productPageHelpers } from "@/components/orvibo/product/productPageHelpers";
import type { Locale } from "@/lib/orvibo/i18n";
import type { ProductPageText } from "@/lib/orvibo/products/page-text";
import type { ProductViewProps } from "@/lib/orvibo/products/types";
import { cn } from "@v1/ui/utils";
import type { ReactNode } from "react";
import { MIXPAD_S_WORDS } from "./pictureWords";

const CN = "/guanwang_second/front/images/2019/products/mixpad_s";

/** A picture without words, as a TextImage picture. */
const plain = (src: string, width: number, height: number) =>
  ({ src, width, height, labels: [] }) satisfies TextImagePicture;

/** The pictures that carry no words (orvibo.com's own, as webp). */
export const MIXPAD_S_PICS = {
  devices: plain(`${CN}/sec2.webp`, 1920, 1152),
  room: plain(`${CN}/sec7.webp`, 1920, 1109),
  box: plain(`${CN}/sec12.webp`, 1920, 1061),
  colors: [1, 2, 3, 4].map((i) => plain(`${CN}/sec9_${i}.webp`, 1600, 576)),
  film: "/8f4239b1vodgzp1251222210/230b8bb25285890797449673000/vQCATCX5OxoA.mp4",
};

/** The film plays on sec7's black screen: 383 x 397 px at 769, 454 of the 1920 x 1109 picture. */
export const MIXPAD_S_SCREEN = { x: 769, y: 454, width: 383, height: 397 };

/** The three ways to control it (sec3) and the three ideas behind Home AI 2.0 (sec6): key suffixes. */
export const MIXPAD_S_COLUMNS = ["", "2", "3"] as const;

const TITLE = "text-[0.48rem] leading-[0.64rem] font-bold";
const DESC =
  "mx-auto mt-[0.24rem] text-balance max-w-[10.6rem] text-[0.2rem] leading-[0.36rem]";

/** A section whose picture is its background: as tall as the picture at 1920 px, cropped at the sides below. */
function Banner({
  picture,
  locale,
  text,
  height,
  className,
  children,
}: {
  picture: TextImagePicture;
  locale: Locale;
  text: ProductPageText;
  /** The picture's height in rem (its px at 1920 / 100). */
  height: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden pt-[1rem] text-center",
        height,
        className,
      )}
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

export function MixpadSOverview({ locale, text, common }: ProductViewProps) {
  const { t, lines } = productPageHelpers(locale, text);
  const head = (key: string, tone: "black" | "white" = "black") => (
    <ProductReveal>
      <h2
        className={cn(TITLE, tone === "white" ? "text-white" : "text-[#111]")}
      >
        {t(`${key}.title`)}
      </h2>
      {text[`${key}.desc`] && (
        <p
          className={cn(
            DESC,
            tone === "white" ? "text-white/80" : "text-[#333]",
          )}
        >
          {t(`${key}.desc`)}
        </p>
      )}
    </ProductReveal>
  );

  return (
    <div className="font-orvibo text-[16px] leading-[1.6] text-[#111]">
      <div id="overview" className="overflow-hidden bg-white">
        {/* sec1: the panel on a dark wall; the four features are words on the picture, beside its icons */}
        <section className="relative isolate h-[8.67rem] overflow-hidden bg-black">
          <TextImage
            picture={MIXPAD_S_WORDS.sec1}
            locale={locale}
            text={text}
            fit={{ size: "cover", x: 50, y: 50 }}
            className="absolute inset-0 -z-10"
          />
          <h1 className="absolute top-[1.36rem] left-[calc(50%-7rem)] text-left text-white">
            <span className="block text-[0.24rem] leading-[0.36rem] text-white/80">
              {t("sec1.subtitle")}
            </span>
            <span className="mt-[0.14rem] block text-[0.44rem] leading-[0.6rem] font-bold">
              {t("sec1.title")}
            </span>
          </h1>
        </section>
        {/* sec2: one switch in place of many devices */}
        <Banner
          picture={MIXPAD_S_PICS.devices}
          locale={locale}
          text={text}
          height="h-[11.52rem]"
          className="bg-[#140f10] !pt-[0.7rem]"
        >
          {head("sec2", "white")}
        </Banner>
        {/* sec3: up close, across the room, away from home */}
        <Banner
          picture={MIXPAD_S_WORDS.sec3}
          locale={locale}
          text={text}
          height="h-[11.69rem]"
        >
          {head("sec3")}
          <div className="absolute top-[9.2rem] left-1/2 grid w-[16.16rem] -translate-x-1/2 grid-cols-3">
            {MIXPAD_S_COLUMNS.map((n) => (
              <ProductReveal key={n} className="px-[0.2rem]">
                <div className="text-[0.18rem] leading-[0.3rem] text-[#999]">
                  {t(`sec3.c_subtitle${n}`)}
                </div>
                <h3 className="mt-[0.06rem] text-[0.26rem] leading-[0.4rem] font-bold">
                  {t(`sec3.c_title${n}`)}
                </h3>
                <p className="mt-[0.1rem] text-[0.17rem] leading-[0.3rem] text-[#111]/80">
                  {t(`sec3.c_desc${n}`)}
                </p>
              </ProductReveal>
            ))}
          </div>
        </Banner>
        {/* sec4: light, AC, music, curtains */}
        <Banner
          picture={MIXPAD_S_WORDS.sec4}
          locale={locale}
          text={text}
          height="h-[14.78rem]"
          className="bg-[#f5f5f5]"
        >
          {head("sec4")}
        </Banner>
        {/* sec5: Home AI 2.0 (orvibo.com's collage of Chinese screens is left out) */}
        <section className="bg-[#f5f5f5] pt-[0.2rem] pb-[1rem] text-center">
          {head("sec5")}
        </section>
        {/* sec6: no wake word, AI awareness, plain speech */}
        <Banner
          picture={MIXPAD_S_WORDS.sec6}
          locale={locale}
          text={text}
          height="h-[9.76rem]"
          className="bg-[#fafafa]"
        >
          {head("sec6")}
          <div className="absolute top-[7.3rem] left-[calc(50%-7.69rem)] grid w-[15.66rem] grid-cols-3 gap-[0.35rem]">
            {MIXPAD_S_COLUMNS.map((n) => (
              <ProductReveal key={n}>
                <h3 className="text-[0.26rem] leading-[0.4rem] font-bold">
                  {t(`sec6.c_title${n}`)}
                </h3>
                <p className="mt-[0.1rem] text-[0.17rem] leading-[0.3rem] text-[#111]/80">
                  {t(`sec6.c_desc${n}`)}
                </p>
              </ProductReveal>
            ))}
          </div>
        </Banner>
        {/* sec7: Flash Dog finds new appliances; the film plays on the panel's screen */}
        <Banner
          picture={MIXPAD_S_PICS.room}
          locale={locale}
          text={text}
          height="h-[11.09rem]"
          className="bg-[#d2d7db] !pt-[0.6rem]"
        >
          {head("sec7")}
          <MarketingVideo
            bare
            src={MIXPAD_S_PICS.film}
            className="absolute top-[4.54rem] left-[calc(50%-1.91rem)] h-[3.97rem] w-[3.83rem] bg-black object-contain"
          />
        </Banner>
        {/* sec8: hundreds of appliances, their names in pills */}
        <Banner
          picture={MIXPAD_S_WORDS.sec8}
          locale={locale}
          text={text}
          height="h-[13.44rem]"
          className="bg-[#f8f8f8] !pt-[0.7rem]"
        >
          {head("sec8")}
        </Banner>
        {/* sec9: the design and its colours */}
        <section className="mx-auto w-[16rem] pt-[1.2rem] pb-[0.4rem] text-center">
          {head("sec9")}
          <div className="mt-[0.6rem] grid grid-cols-2 gap-[0.2rem]">
            {MIXPAD_S_PICS.colors.map((picture) => (
              <ProductReveal key={picture.src}>
                <TextImage picture={picture} locale={locale} text={text} />
              </ProductReveal>
            ))}
          </div>
        </section>
        {/* sec10: what is inside: speaker, frame, light sensor, screen */}
        <section className="mx-auto w-[16rem] pt-[1rem] pb-[1rem] text-center">
          {head("sec10")}
          <TextImage
            picture={MIXPAD_S_WORDS.sec10}
            locale={locale}
            text={text}
            className="mt-[0.6rem] text-left"
          />
        </section>
        {/* sec11: installs in place of an ordinary switch */}
        <Banner
          picture={MIXPAD_S_WORDS.sec11}
          locale={locale}
          text={text}
          height="h-[12.27rem]"
          className="bg-[#0a0a0a]"
        >
          {head("sec11", "white")}
        </Banner>
        {/* sec12: the box */}
        <Banner
          picture={MIXPAD_S_PICS.box}
          locale={locale}
          text={text}
          height="h-[10.61rem]"
          className="bg-[#1d1b19]"
        >
          {head("sec12", "white")}
        </Banner>
      </div>
      <div className="bg-[#202020] p-[60px]">
        <p className="mx-auto max-w-[1200px] text-[14px] leading-[24px] font-medium text-white/80">
          {lines(common.productDisclaimer)}
        </p>
      </div>
    </div>
  );
}
