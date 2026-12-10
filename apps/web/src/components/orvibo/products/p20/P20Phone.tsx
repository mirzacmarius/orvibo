import type { ReactNode } from "react";
import { MarketingVideo } from "@/components/orvibo/MarketingVideo";
import { TextImage } from "@/components/orvibo/product/TextImage";
import { productPageHelpers } from "@/components/orvibo/product/productPageHelpers";
import type { ProductViewProps } from "@/lib/orvibo/products/types";
import { KeyGlyph, P20_PICS } from "./P20Overview";
import { P20_WORDS } from "./pictureWords";

/**
 * The P20 lock on phones. orvibo.com's own phone page for it can no longer be read, so this lays the desktop
 * page out for a 750-wide screen (rem = a hundredth of it): the same pictures, cropped to their subject, with the
 * words above them.
 */
const TITLE = "text-balance text-[0.4rem] leading-[1.35] font-bold text-white";
const DESC = "mt-[0.2rem] text-[0.26rem] leading-[1.6] text-white/70";

function Head({ title, desc }: { title: ReactNode; desc?: ReactNode }) {
  return (
    <div className="px-[0.4rem] text-center">
      <h2 className={TITLE}>{title}</h2>
      {desc && <p className={DESC}>{desc}</p>}
    </div>
  );
}

function TextCard({ title, desc }: { title: ReactNode; desc: ReactNode }) {
  return (
    <div className="rounded-[0.16rem] bg-[#111111] px-[0.4rem] py-[0.44rem]">
      <h3 className="text-[0.32rem] leading-[1.4] font-bold text-white">
        {title}
      </h3>
      <p className={DESC}>{desc}</p>
    </div>
  );
}

export function P20Phone({ locale, text, common }: ProductViewProps) {
  const { t, ts, bg, pseudoBg, lines } = productPageHelpers(locale, text);
  // Desktop line breaks, dropped on a phone's narrow column.
  const flat = (key: string) => ts(key).replaceAll("\n", " ");
  const gold =
    "font-bold bg-[image:linear-gradient(299deg,rgb(255,243,228)_0px,rgb(212,191,166)_46%,rgb(212,191,166)_56%,rgb(255,249,242)_86%,rgb(253,233,208)_100%)] bg-clip-text [-webkit-text-fill-color:transparent]";

  return (
    <div className="font-orvibo text-[0.24rem] leading-[1.6] text-white">
      <div id="overview-phone" className="bg-black overflow-hidden">
        {/* banner: the title above, the bedroom photo on the lock's side */}
        <section className="px-[0.4rem] pt-[0.8rem] pb-[0.4rem] text-center">
          <h2>
            <span className={`block text-[0.32rem] leading-[1.4] ${gold}`}>
              {t("p20_banner.title_text")}
            </span>
            <span className={`block text-[0.56rem] leading-[1.3] ${gold}`}>
              {t("p20_banner.title_text2")}
            </span>
          </h2>
          <p className="mt-[0.2rem] text-[0.22rem] leading-[1.6] text-[#ffebd2]">
            {t("p20_banner.banner_desc")} · {t("p20_banner.banner_desc2")} ·{" "}
            {t("p20_banner.banner_desc3")}
          </p>
        </section>
        <TextImage
          picture={P20_WORDS.banner}
          locale={locale}
          text={text}
          fit={{ size: "cover", x: 72, y: 50 }}
          className="h-[5.2rem]"
        />
        {/* the lock, front and back */}
        <div
          className="mx-auto my-[0.6rem] w-[3.6rem] aspect-[713/1068] bg-cover bg-no-repeat"
          style={bg(P20_PICS.pair)}
        />
        {/* every MixPad: a row of cards to swipe */}
        <section className="pb-[0.8rem]">
          <Head title={t("sec2.title")} />
          <div className="mt-[0.4rem] flex snap-x snap-mandatory gap-[0.2rem] overflow-x-auto px-[0.4rem] [scrollbar-width:none]">
            {P20_WORDS.sec2.map((picture) => (
              <div
                key={picture.src}
                className="w-[5.6rem] shrink-0 snap-center overflow-hidden rounded-[0.16rem]"
              >
                <TextImage picture={picture} locale={locale} text={text} />
              </div>
            ))}
          </div>
        </section>
        <section className="space-y-[0.2rem] px-[0.4rem] pb-[0.8rem]">
          <TextCard title={t("sec3.title")} desc={t("sec3.desc")} />
          <TextCard title={t("sec3.title2")} desc={t("sec3.desc2")} />
        </section>
        {/* radar-grade detection */}
        <section className="bg-[#101010] py-[0.8rem]">
          <Head title={t("sec4.title")} desc={t("sec4.desc")} />
          <div
            className="mx-[0.4rem] mt-[0.4rem] aspect-[1600/770] rounded-[0.16rem] bg-cover bg-no-repeat"
            style={bg(P20_PICS.radar)}
          />
        </section>
        <section className="py-[0.8rem]">
          <Head title={t("sec5.title")} desc={t("sec5.desc")} />
        </section>
        {/* five safeguards: the door picture, then the list */}
        <section className="pb-[0.8rem]">
          <Head title={t("sec6.title")} desc={flat("sec6.desc")} />
          <div
            className="mt-[0.4rem] h-[5.4rem] bg-cover bg-[position:78%_50%] bg-no-repeat"
            style={bg(P20_PICS.guard)}
          />
          <ul className="mt-[0.3rem] space-y-[0.26rem] px-[0.4rem]">
            {["", "2", "3", "4", "5"].map((n) => (
              <li key={n} className="border-b border-white/20 pb-[0.2rem]">
                <p className="text-[0.28rem] leading-[1.5] font-medium">
                  {t(`sec6.item_title${n}`)}
                </p>
                <p className="text-[0.24rem] leading-[1.5] text-white/55">
                  {t(`sec6.item_desc${n}`)}
                </p>
              </li>
            ))}
          </ul>
        </section>
        <section className="space-y-[0.2rem] px-[0.4rem] pb-[0.8rem]">
          <TextCard title={flat("sec8.title")} desc={t("sec8.desc")} />
          <TextCard title={t("sec9.title")} desc={t("sec9.desc")} />
        </section>
        {/* eight ways to unlock */}
        <section className="pb-[0.8rem]">
          <Head title={t("sec10.title")} />
          <div className="mt-[0.4rem] grid grid-cols-2 gap-[0.2rem] px-[0.4rem]">
            {P20_WORDS.unlock.map((picture) => (
              <TextImage
                key={picture.src}
                picture={picture}
                locale={locale}
                text={text}
              />
            ))}
            <div className="relative aspect-[396/430] overflow-hidden rounded-[0.16rem] bg-[#151515]">
              <div className="flex h-[70.9%] items-center justify-center bg-[#1d1d1d] text-white/80">
                <KeyGlyph className="size-[1.2rem]" />
              </div>
              <p className="absolute inset-x-[0.1rem] top-[84.5%] -translate-y-1/2 text-center text-[0.24rem] leading-[1.2] font-semibold">
                {t("sec10.key")}
              </p>
            </div>
          </div>
        </section>
        {/* the chip */}
        <section className="pt-[0.4rem]">
          <Head title={t("sec7.title")} desc={flat("sec7.desc")} />
          <MarketingVideo
            bare
            src={P20_PICS.film}
            className="mt-[0.2rem] w-full aspect-[1920/1018]"
          />
        </section>
        <section className="pt-[0.8rem]">
          <Head title={t("sec11.title")} desc={flat("sec11.desc")} />
          <div
            className="mt-[0.3rem] h-[5rem] bg-cover bg-[position:50%_70%] bg-no-repeat"
            style={bg(P20_PICS.looks)}
          />
        </section>
        <section>
          <div
            className="h-[4.4rem] bg-cover bg-[position:62%_50%] bg-no-repeat"
            style={bg(P20_PICS.body)}
          />
          <div className="pt-[0.3rem] pb-[0.8rem]">
            <Head title={t("sec12.title")} desc={t("sec12.desc")} />
          </div>
        </section>
        {/* child lock */}
        <section className="pb-[0.8rem]">
          <Head title={t("sec13.title")} desc={t("sec13.desc")} />
          <div className="mt-[0.4rem] grid grid-cols-2 gap-[0.2rem] px-[0.4rem]">
            {(
              [
                ["sec13_1", "sec13.pets"],
                ["sec13_2", "sec13.kids"],
              ] as const
            ).map(([pic, key]) => (
              <figure key={pic}>
                <div
                  className="aspect-[584/392] rounded-[0.1rem] bg-cover bg-no-repeat"
                  style={bg(`/orvibo/products/p20/words/${pic}.webp`)}
                />
                <figcaption className="mt-[0.12rem] text-center text-[0.22rem] leading-[1.4] font-semibold">
                  {t(key)}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
        {/* 8760 hours */}
        <section className="pb-[0.4rem]">
          <Head title={t("sec14.title")} desc={t("sec14.desc")} />
          <div className="relative mx-auto mt-[0.4rem] w-[5.6rem] aspect-[981/267]">
            <div
              className="size-full bg-cover bg-no-repeat"
              style={bg(P20_PICS.digits)}
            />
            <span className="absolute left-[89.3%] top-[14.3%] -translate-y-1/2 text-[0.26rem] leading-none font-semibold text-[#dedede]">
              {t("pic.hours")}
            </span>
          </div>
          <div
            className="mt-[0.2rem] aspect-[1918/632] bg-cover bg-no-repeat"
            style={bg(P20_PICS.battery)}
          />
        </section>
        {/* the lock as a scene switch: the lock, then what it can switch */}
        <section
          className="relative bg-[image:linear-gradient(rgb(0,0,0)_0px,rgb(18,19,20)_100%)] pt-[0.6rem] pb-[0.8rem] after:absolute after:inset-x-0 after:bottom-0 after:h-[2rem] after:bg-[image:var(--after-bg)] after:bg-cover after:bg-center after:bg-no-repeat after:content-['']"
          style={pseudoBg("after", P20_PICS.glow)}
        >
          <Head title={t("sec15.title")} desc={flat("sec15.desc")} />
          <div
            className="relative z-[1] mx-auto mt-[0.4rem] w-[2.6rem] aspect-[589/945] bg-cover bg-no-repeat"
            style={bg(P20_PICS.scene)}
          />
          <ul className="relative z-[1] mt-[0.4rem] flex flex-wrap justify-center gap-[0.14rem] px-[0.4rem]">
            {["", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"].map(
              (n) => (
                <li
                  key={n}
                  className="rounded-full bg-[#31445b] px-[0.24rem] py-[0.08rem] text-[0.22rem] leading-[1.5]"
                >
                  {ts(`sec15.dialog_item${n}`).replaceAll("\n", " ")}
                </li>
              ),
            )}
          </ul>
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
