import { MarketingVideo } from "@/components/orvibo/MarketingVideo";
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
import {
  MIXPAD_S_COLUMNS,
  MIXPAD_S_PICS,
  MIXPAD_S_SCREEN,
} from "./MixpadSOverview";
import { MIXPAD_S_WORDS } from "./pictureWords";

/**
 * MixPad S on phones. orvibo.com's own phone page for it can no longer be read, so this lays the desktop page out
 * for a 750-wide screen (rem = a hundredth of it): the words above, each picture cropped to its subject, the
 * pictures' small notes as page text where a phone would shrink them out of reach.
 */
const TITLE = "text-balance text-[0.4rem] leading-[1.35] font-bold";
const DESC = "mt-[0.2rem] text-[0.26rem] leading-[1.6]";

/** Picture px boxes (left, top, right, bottom) the phone shows. */
type Box = readonly [number, number, number, number];

/** A part of a picture (`box`, in its px), as wide as its column, with the picture's words where they fall. */
function Crop({
  picture,
  box,
  locale,
  text,
  className,
  children,
}: {
  picture: TextImagePicture;
  box: Box;
  locale: Locale;
  text: ProductPageText;
  className?: string;
  children?: ReactNode;
}) {
  const [x0, y0, x1, y1] = box;
  const w = x1 - x0;
  const cqw = (px: number) => `${(px / w) * 100}cqw`;
  return (
    <TextImage
      picture={picture}
      locale={locale}
      text={text}
      fit={{ size: cqw(picture.width), x: cqw(-x0), y: cqw(-y0) }}
      className={cn("w-full", className)}
      style={{ aspectRatio: `${w} / ${y1 - y0}` }}
    >
      {children}
    </TextImage>
  );
}

/** sec3's three photos and sec6's three, side by side on the desktop picture. */
const SEC3_PHOTOS: Box[] = [
  [142, 381, 681, 886],
  [681, 381, 1220, 886],
  [1220, 381, 1758, 886],
];
const SEC6_PHOTOS: Box[] = [
  [191, 392, 668, 693],
  [703, 392, 1213, 693],
  [1248, 392, 1757, 693],
];
const SEC4_TILES: Box[] = [
  [159, 378, 939, 816],
  [978, 378, 1758, 816],
  [159, 853, 939, 1293],
  [978, 853, 1758, 1293],
];
/** sec7's room around the panel. The film sits on the panel's screen, in % of the whole picture (a TextImage's
 * children are placed on the picture, not on the crop). */
const ROOM: Box = [560, 300, 1360, 1109];
const FILM = {
  left: `${(MIXPAD_S_SCREEN.x / MIXPAD_S_PICS.room.width) * 100}%`,
  top: `${(MIXPAD_S_SCREEN.y / MIXPAD_S_PICS.room.height) * 100}%`,
  width: `${(MIXPAD_S_SCREEN.width / MIXPAD_S_PICS.room.width) * 100}%`,
  height: `${(MIXPAD_S_SCREEN.height / MIXPAD_S_PICS.room.height) * 100}%`,
};

/** sec8's appliances, as on its pills. */
const APPLIANCES = [
  "tv",
  "robot",
  "rack",
  "purifier",
  "rice",
  "dispenser",
  "heater",
  "dishwasher",
  "fan",
  "bread",
  "washer",
  "fridge",
  "dryer",
  "ac",
  "cooler",
  "oven",
  "fanheater",
  "light",
] as const;

/** sec10's four notes: title key, text key. */
const NOTES = [
  ["pic.speaker_t", "pic.speaker_d"],
  ["pic.frame_t", "pic.frame_d"],
  ["pic.light_t", "pic.light_d"],
  ["pic.screen_t", "pic.screen_d"],
] as const;

export function MixpadSPhone({ locale, text, common }: ProductViewProps) {
  const { t, ts, lines } = productPageHelpers(locale, text);
  // Desktop line breaks, dropped on a phone's narrow column.
  const flat = (key: string) => ts(key).replace(/\n/g, " ");
  const head = (key: string, tone: "black" | "white" = "black") => (
    <div className="px-[0.4rem] text-center">
      <h2
        className={cn(TITLE, tone === "white" ? "text-white" : "text-[#111]")}
      >
        {flat(`${key}.title`)}
      </h2>
      {text[`${key}.desc`] && (
        <p
          className={cn(
            DESC,
            tone === "white" ? "text-white/75" : "text-[#333]",
          )}
        >
          {t(`${key}.desc`)}
        </p>
      )}
    </div>
  );
  const crop = (picture: TextImagePicture, box: Box, className?: string) => (
    <Crop
      picture={picture}
      box={box}
      locale={locale}
      text={text}
      className={className}
    />
  );
  const swipe =
    "flex snap-x snap-mandatory gap-[0.2rem] overflow-x-auto px-[0.4rem] [scrollbar-width:none]";

  return (
    <div className="font-orvibo text-[0.24rem] leading-[1.6] text-[#111]">
      <div id="overview-phone" className="overflow-hidden bg-white">
        {/* sec1: the name and the four features, then the panel */}
        <section className="bg-black px-[0.4rem] pt-[0.8rem] text-white">
          <h2 className="text-center">
            <span className="block text-[0.28rem] leading-[1.5] text-white/80">
              {t("sec1.subtitle")}
            </span>
            <span className="mt-[0.1rem] block text-balance text-[0.5rem] leading-[1.3] font-bold">
              {flat("sec1.title")}
            </span>
          </h2>
          <ul className="mx-auto mt-[0.4rem] w-fit space-y-[0.12rem] text-[0.26rem] leading-[1.5] text-white/85">
            {[1, 2, 3, 4].map((n) => (
              <li key={n} className="flex items-center gap-[0.16rem]">
                <span className="size-[0.1rem] shrink-0 rounded-full bg-white/60" />
                {t(`pic.feature${n}`)}
              </li>
            ))}
          </ul>
          {crop(MIXPAD_S_WORDS.sec1, [1020, 60, 1780, 867], "mt-[0.3rem]")}
        </section>
        {/* sec2 */}
        <section className="bg-[#140f10] pt-[0.8rem]">
          {head("sec2", "white")}
          {crop(MIXPAD_S_PICS.devices, [380, 300, 1900, 1100], "mt-[0.4rem]")}
        </section>
        {/* sec3: a card per way of control, to swipe */}
        <section className="py-[0.8rem]">
          {head("sec3")}
          <div className={cn(swipe, "mt-[0.4rem]")}>
            {MIXPAD_S_COLUMNS.map((n, i) => (
              <div key={n} className="w-[5.6rem] shrink-0 snap-center">
                {crop(
                  MIXPAD_S_WORDS.sec3,
                  SEC3_PHOTOS[i] as Box,
                  "rounded-[0.12rem]",
                )}
                <div className="mt-[0.24rem] text-[0.22rem] text-[#999]">
                  {t(`sec3.c_subtitle${n}`)}
                </div>
                <h3 className="text-[0.3rem] leading-[1.4] font-bold">
                  {t(`sec3.c_title${n}`)}
                </h3>
                <p className="mt-[0.08rem] text-[0.24rem] leading-[1.55] text-[#111]/75">
                  {flat(`sec3.c_desc${n}`)}
                </p>
              </div>
            ))}
          </div>
        </section>
        {/* sec4 */}
        <section className="bg-[#f5f5f5] py-[0.8rem]">
          {head("sec4")}
          <div className="mt-[0.4rem] grid grid-cols-2 gap-[0.12rem] px-[0.4rem]">
            {SEC4_TILES.map((box) => (
              <div key={box.join()}>{crop(MIXPAD_S_WORDS.sec4, box)}</div>
            ))}
          </div>
        </section>
        {/* sec5 */}
        <section className="bg-[#f5f5f5] pb-[0.8rem]">{head("sec5")}</section>
        {/* sec6 */}
        <section className="py-[0.8rem]">
          {head("sec6")}
          <div className={cn(swipe, "mt-[0.4rem]")}>
            {MIXPAD_S_COLUMNS.map((n, i) => (
              <div key={n} className="w-[5.6rem] shrink-0 snap-center">
                {crop(
                  MIXPAD_S_WORDS.sec6,
                  SEC6_PHOTOS[i] as Box,
                  "rounded-[0.12rem]",
                )}
                <h3 className="mt-[0.24rem] text-[0.3rem] leading-[1.4] font-bold">
                  {t(`sec6.c_title${n}`)}
                </h3>
                <p className="mt-[0.08rem] text-[0.24rem] leading-[1.55] text-[#111]/75">
                  {flat(`sec6.c_desc${n}`)}
                </p>
              </div>
            ))}
          </div>
        </section>
        {/* sec7: the film on the panel's screen */}
        <section className="bg-[#d2d7db] pt-[0.8rem]">
          {head("sec7")}
          <Crop
            picture={MIXPAD_S_PICS.room}
            box={ROOM}
            locale={locale}
            text={text}
            className="mt-[0.3rem]"
          >
            <div
              className="absolute"
              style={{
                left: FILM.left,
                top: FILM.top,
                width: FILM.width,
                height: FILM.height,
              }}
            >
              <MarketingVideo
                bare
                src={MIXPAD_S_PICS.film}
                className="size-full bg-black object-contain"
              />
            </div>
          </Crop>
        </section>
        {/* sec8: the appliances as a list, then the panel among them */}
        <section className="bg-[#f8f8f8] pt-[0.8rem]">
          {head("sec8")}
          <ul className="mt-[0.4rem] flex flex-wrap justify-center gap-[0.12rem] px-[0.4rem]">
            {APPLIANCES.map((k) => (
              <li
                key={k}
                className="rounded-full border border-[#cfcfcf] bg-white px-[0.2rem] text-[0.22rem] leading-[0.5rem] text-[#333]"
              >
                {t(`pic.${k}`)}
              </li>
            ))}
          </ul>
          {crop(MIXPAD_S_WORDS.sec8, [300, 560, 1620, 1344], "mt-[0.3rem]")}
        </section>
        {/* sec9: the colours */}
        <section className="py-[0.8rem]">
          {head("sec9")}
          <div className="mt-[0.4rem] space-y-[0.12rem]">
            {MIXPAD_S_PICS.colors.map((picture) => (
              <TextImage
                key={picture.src}
                picture={picture}
                locale={locale}
                text={text}
              />
            ))}
          </div>
        </section>
        {/* sec10: the panel, then its four notes */}
        <section className="bg-black pt-[0.8rem] pb-[0.6rem] text-white">
          {head("sec10", "white")}
          {crop(MIXPAD_S_WORDS.sec10, [400, 200, 1240, 860], "mt-[0.3rem]")}
          <dl className="mt-[0.3rem] grid gap-y-[0.36rem] px-[0.6rem]">
            {NOTES.map(([title, desc]) => (
              <div key={title}>
                <dt className="text-[0.28rem] leading-[1.4] font-bold">
                  {t(title)}
                </dt>
                <dd className="mt-[0.08rem] text-[0.24rem] leading-[1.55] text-white/70">
                  {lines(ts(desc))}
                </dd>
              </div>
            ))}
          </dl>
        </section>
        {/* sec11 */}
        <section className="bg-[#0a0a0a] pt-[0.8rem]">
          {head("sec11", "white")}
          {crop(MIXPAD_S_WORDS.sec11, [540, 382, 1260, 1180], "mt-[0.3rem]")}
        </section>
        {/* sec12 */}
        <section className="bg-[#1d1b19] pt-[0.8rem]">
          {head("sec12", "white")}
          {crop(MIXPAD_S_PICS.box, [420, 250, 1500, 1000], "mt-[0.2rem]")}
        </section>
      </div>
      <div className="bg-[#202020] px-[0.4rem] py-[0.6rem]">
        <p className="text-[0.22rem] leading-[1.6] font-medium text-white/80">
          {lines(common.productDisclaimer)}
        </p>
      </div>
    </div>
  );
}
