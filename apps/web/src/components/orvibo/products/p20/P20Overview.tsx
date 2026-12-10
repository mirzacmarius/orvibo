import { MarketingVideo } from "@/components/orvibo/MarketingVideo";
import { ProductReveal } from "@/components/orvibo/product/ProductReveal";
import { TextImage } from "@/components/orvibo/product/TextImage";
import { productPageHelpers } from "@/components/orvibo/product/productPageHelpers";
import type { ProductViewProps } from "@/lib/orvibo/products/types";
import type { ReactNode } from "react";
import { P20_WORDS } from "./pictureWords";

const CN = "/guanwang_second/front/images/products/mixpad_p20";
export const P20_PICS = {
  pair: `${CN}/sec01-cfdd3e48cf.webp`,
  radar: `${CN}/sec04-9049397b5e.webp`,
  guard: `${CN}/sec06-1a20251dde.webp`,
  looks: `${CN}/sec11-c186df6867.webp`,
  body: `${CN}/sec12-3361f51796.webp`,
  battery: `${CN}/sec14-83a220f703.webp`,
  scene: `${CN}/sec15-0ff65e5807.webp`,
  glow: "/guanwang_second/front/images/products/camera/sec12_bg-51eeb37d3c.webp",
  digits: "/orvibo/products/p20/words/sec14.svg",
  film: "/orvibo/videos/mixpad_p20.mp4",
};

const TITLE = "text-white text-[0.54rem] leading-[0.72rem] font-bold";
const DESC =
  "mt-[0.3rem] text-white/70 text-[0.22rem] leading-[0.4rem] font-medium";
const CARD_TITLE = "text-white text-[0.36rem] leading-[0.5rem] font-bold";

/** The five safeguards on the door picture: where each line sits, and how far it reaches towards the lock. */
const GUARDS = [
  ["", "top-[5.34rem]", "w-[10.4rem]"],
  ["2", "top-[6.72rem]", "w-[8.72rem]"],
  ["3", "bottom-[3.92rem]", "w-[11rem]"],
  ["4", "bottom-[2.56rem]", "w-[10.82rem]"],
  ["5", "bottom-[1.21rem]", "w-[11.52rem]"],
] as const;

/** The things the lock can switch on: the bubbles around it, as on orvibo.com. */
const BUBBLES = [
  ["", "text-[0.26rem] w-[2.38rem] h-[2.38rem] left-[3rem] top-[3.86rem]"],
  ["2", "text-[0.22rem] w-[1.94rem] h-[1.94rem] left-[4.8rem] top-[1.6rem]"],
  ["3", "text-[0.26rem] w-[2.24rem] h-[2.24rem] right-[3.72rem] top-[2.7rem]"],
  ["4", "text-[0.26rem] w-[2.24rem] h-[2.24rem] right-[4.6rem] top-[6.12rem]"],
  [
    "5",
    "text-[0.16rem] opacity-[0.22] w-[1.48rem] h-[1.48rem] right-[2.3rem] top-[1.12rem]",
  ],
  [
    "6",
    "text-[0.26rem] opacity-[0.54] w-[1.52rem] h-[1.52rem] right-[2.4rem] top-[5rem]",
  ],
  [
    "7",
    "text-[0.2rem] opacity-[0.22] w-[1.52rem] h-[1.52rem] right-[1.76rem] top-[7.3rem]",
  ],
  [
    "8",
    "text-[0.16rem] opacity-[0.12] w-[0.86rem] h-[0.86rem] left-[2.4rem] top-[6.86rem]",
  ],
  [
    "9",
    "text-[0.18rem] opacity-[0.52] w-[1.52rem] h-[1.52rem] left-[1.72rem] top-[1.22rem]",
  ],
  ["10", "text-[0.22rem] w-[1.52rem] h-[1.52rem] left-[1.48rem] top-[2.16rem]"],
] as const;

const WAVE =
  "rounded-full absolute opacity-0 overflow-hidden bg-[image:radial-gradient(rgb(0,0,0)_0px,rgb(16,50,92)_100%)] z-[3]";

/** A key, drawn for the eighth way to unlock (orvibo.com never had its picture). */
export function KeyGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="20" cy="32" r="11" />
      <circle cx="20" cy="32" r="3.5" />
      <path d="M31 32h27M50 32v8M43 32v6" />
    </svg>
  );
}

function TextCard({ title, desc }: { title: ReactNode; desc: ReactNode }) {
  return (
    <ProductReveal className="rounded-[0.2rem] bg-[#111111] px-[0.6rem] py-[0.7rem]">
      <div className={CARD_TITLE}>{title}</div>
      <div className={DESC}>{desc}</div>
    </ProductReveal>
  );
}

export function P20Overview({ locale, text, common }: ProductViewProps) {
  const { t, bg, pseudoBg, lines } = productPageHelpers(locale, text);
  const gold =
    "font-bold bg-[image:linear-gradient(299deg,rgb(255,243,228)_0px,rgb(212,191,166)_46%,rgb(212,191,166)_56%,rgb(255,249,242)_86%,rgb(253,233,208)_100%)] bg-clip-text [-webkit-text-fill-color:transparent]";

  return (
    <div className="font-orvibo text-[16px] leading-[1.6] text-[#000000]">
      <div id="overview" className="w-full bg-black overflow-hidden">
        {/* banner: the lock seen from the bedroom */}
        <section className="relative isolate h-[9.5rem] overflow-hidden">
          <TextImage
            picture={P20_WORDS.banner}
            locale={locale}
            text={text}
            fit={{ size: "cover", x: 50, y: 50 }}
            className="absolute inset-0 -z-10"
          />
          <div className="absolute top-[1.93rem] left-[2.36rem]">
            <h1>
              <span className={`block text-[0.4rem] leading-[0.56rem] ${gold}`}>
                {t("p20_banner.title_text")}
              </span>
              <span
                className={`block mt-[0.06rem] text-[0.66rem] leading-[0.9rem] ${gold}`}
              >
                {t("p20_banner.title_text2")}
              </span>
            </h1>
            <div className="mt-[0.3rem] flex items-center text-[0.18rem] leading-[0.26rem] font-medium text-[#ffebd2]">
              {t("p20_banner.banner_desc")}
              <span className="mx-[0.16rem] w-[1px] h-[0.16rem] bg-[#ffebd2]" />
              {t("p20_banner.banner_desc2")}
              <span className="mx-[0.16rem] w-[1px] h-[0.16rem] bg-[#ffebd2]" />
              {t("p20_banner.banner_desc3")}
            </div>
          </div>
        </section>
        {/* sec1: the lock, front and back */}
        <div className="flex justify-center pt-[1.31rem] pb-[1.6rem]">
          <ProductReveal
            className="bg-no-repeat bg-cover w-[7.13rem] h-[10.68rem]"
            style={bg(P20_PICS.pair)}
          />
        </div>
        {/* sec2: see visitors on any MixPad */}
        <div className="pb-[1.3rem] flex flex-col items-center">
          <div className="w-[16rem]">
            <ProductReveal className={`text-left ${TITLE}`}>
              {t("sec2.title")}
            </ProductReveal>
            <div className="mt-[0.7rem] grid grid-cols-2 gap-[0.32rem]">
              {P20_WORDS.sec2.map((picture) => (
                <ProductReveal
                  key={picture.src}
                  className="rounded-[0.2rem] overflow-hidden"
                >
                  <TextImage picture={picture} locale={locale} text={text} />
                </ProductReveal>
              ))}
            </div>
          </div>
        </div>
        {/* sec3: from the bedroom and the kitchen (orvibo.com's two pictures were never published) */}
        <div className="pt-[0.6rem] pb-[1.6rem] flex justify-center">
          <div className="w-[16rem] grid grid-cols-2 gap-[0.32rem]">
            <TextCard title={t("sec3.title")} desc={t("sec3.desc")} />
            <TextCard title={t("sec3.title2")} desc={t("sec3.desc2")} />
          </div>
        </div>
        {/* sec4: radar-grade detection */}
        <div className="pt-[1.32rem] pb-[1.87rem] flex flex-col items-center bg-[#101010]">
          <ProductReveal className="text-center">
            <h2 className={TITLE}>{t("sec4.title")}</h2>
            <div className={DESC}>{t("sec4.desc")}</div>
          </ProductReveal>
          <ProductReveal
            className="mt-[1.42rem] rounded-[0.2rem] bg-no-repeat bg-cover w-[16rem] h-[7.7rem]"
            style={bg(P20_PICS.radar)}
          />
        </div>
        {/* sec5: a wider view (its picture was never published either) */}
        <div className="py-[1.4rem] flex justify-center">
          <ProductReveal className="text-center">
            <h2 className={TITLE}>{t("sec5.title")}</h2>
            <div className={DESC}>{t("sec5.desc")}</div>
          </ProductReveal>
        </div>
        {/* sec6: five safeguards along the door */}
        <div className="relative w-full h-[13.66rem] overflow-hidden">
          <ProductReveal className="absolute left-[2.38rem] top-[1.9rem] z-[9]">
            <h2 className={`text-left ${TITLE}`}>{t("sec6.title")}</h2>
            <div className={`text-left max-w-[6.6rem] ${DESC}`}>
              {t("sec6.desc")}
            </div>
          </ProductReveal>
          <div
            className="bg-no-repeat bg-cover relative w-full h-full"
            style={bg(P20_PICS.guard)}
          >
            {GUARDS.map(([n, at, width]) => (
              <div
                key={n}
                className={`absolute left-[2.38rem] h-[1.66rem] flex items-center z-[8] ${at} ${width}`}
              >
                <ProductReveal className="w-full relative z-[5]">
                  <div className="text-[0.22rem] leading-[0.3rem] font-medium text-white">
                    {t(`sec6.item_title${n}`)}
                  </div>
                  <div className="mt-[0.11rem] w-full h-[1px] bg-[#707070] opacity-[0.54]" />
                  <div className="mt-[0.14rem] text-[0.16rem] leading-[0.22rem] font-normal text-white opacity-[0.51]">
                    {t(`sec6.item_desc${n}`)}
                  </div>
                </ProductReveal>
              </div>
            ))}
          </div>
        </div>
        {/* sec8, sec9: steel plates, touch to open */}
        <div className="pt-[1.2rem] pb-[0.4rem] flex justify-center">
          <div className="w-[16rem] grid grid-cols-2 gap-[0.32rem]">
            <TextCard title={t("sec8.title")} desc={t("sec8.desc")} />
            <TextCard title={t("sec9.title")} desc={t("sec9.desc")} />
          </div>
        </div>
        {/* sec10: eight ways to unlock */}
        <div className="pt-[1.2rem] pb-[1.6rem] flex flex-col items-center">
          <ProductReveal className="text-center">
            <h2 className={TITLE}>{t("sec10.title")}</h2>
          </ProductReveal>
          <div className="mt-[0.95rem] grid grid-cols-4 gap-x-[0.32rem] gap-y-[0.3rem] w-[16.8rem]">
            {P20_WORDS.unlock.map((picture) => (
              <ProductReveal key={picture.src}>
                <TextImage picture={picture} locale={locale} text={text} />
              </ProductReveal>
            ))}
            <ProductReveal className="relative aspect-[396/430] rounded-[0.2rem] bg-[#151515] overflow-hidden">
              <div className="flex h-[70.9%] items-center justify-center bg-[#1d1d1d] text-white/80">
                <KeyGlyph className="w-[1.3rem] h-[1.3rem]" />
              </div>
              <div className="absolute inset-x-[0.2rem] top-[84.5%] -translate-y-1/2 text-center text-[0.21rem] leading-[0.28rem] font-semibold text-white">
                {t("sec10.key")}
              </div>
            </ProductReveal>
          </div>
        </div>
        {/* sec7: the chip (a film) */}
        <div className="relative">
          <ProductReveal className="absolute left-0 top-[1.32rem] w-full z-[2] text-center">
            <h2 className={TITLE}>{t("sec7.title")}</h2>
            <div className={`max-w-[12.5rem] mx-auto ${DESC}`}>
              {t("sec7.desc")}
            </div>
          </ProductReveal>
          <MarketingVideo
            bare
            src={P20_PICS.film}
            className="w-full aspect-[1920/1018]"
          />
        </div>
        {/* sec11: the finish */}
        <div
          className="pt-[1.32rem] bg-no-repeat bg-cover h-[14rem]"
          style={bg(P20_PICS.looks)}
        >
          <ProductReveal className="text-center">
            <h2 className={TITLE}>{t("sec11.title")}</h2>
            <div className={`max-w-[12rem] mx-auto ${DESC}`}>
              {t("sec11.desc")}
            </div>
          </ProductReveal>
        </div>
        {/* sec12: one-piece body */}
        <div
          className="bg-no-repeat bg-cover relative h-[10rem]"
          style={bg(P20_PICS.body)}
        >
          <ProductReveal className="absolute top-[3.77rem] left-[2.16rem] max-w-[6rem]">
            <h2 className={`text-left ${TITLE}`}>{t("sec12.title")}</h2>
            <div className={`text-left ${DESC}`}>{t("sec12.desc")}</div>
          </ProductReveal>
        </div>
        {/* sec13: child lock */}
        <div className="pt-[2.26rem] pb-[1.03rem] flex flex-col items-center">
          <ProductReveal className="text-center max-w-[14rem]">
            <h2 className={TITLE}>{t("sec13.title")}</h2>
            <div className={DESC}>{t("sec13.desc")}</div>
          </ProductReveal>
          <div className="mt-[1.09rem] flex gap-[0.52rem]">
            {(
              [
                ["sec13_1", "sec13.pets"],
                ["sec13_2", "sec13.kids"],
              ] as const
            ).map(([pic, key]) => (
              <ProductReveal key={pic} className="w-[5.84rem]">
                <div
                  className="rounded-[0.1rem] bg-no-repeat bg-cover w-full h-[3.92rem]"
                  style={bg(`/orvibo/products/p20/words/${pic}.webp`)}
                />
                <div className="mt-[0.16rem] text-center text-[0.22rem] leading-[0.3rem] font-semibold text-white">
                  {t(key)}
                </div>
              </ProductReveal>
            ))}
          </div>
        </div>
        {/* sec14: 8760 hours on standby */}
        <div className="relative h-[12.25rem] overflow-hidden">
          <ProductReveal className="absolute top-[0.96rem] left-0 w-full text-center">
            <h2 className={TITLE}>{t("sec14.title")}</h2>
            <div className={DESC}>{t("sec14.desc")}</div>
          </ProductReveal>
          <div className="absolute left-1/2 top-[3.62rem] -translate-x-1/2 z-[1] w-[9.82rem] h-[2.68rem]">
            <div
              className="bg-no-repeat bg-cover w-full h-full"
              style={bg(P20_PICS.digits)}
            />
            <span className="absolute left-[89.3%] top-[14.3%] -translate-y-1/2 text-[0.46rem] leading-none font-semibold text-[#dedede]">
              {t("pic.hours")}
            </span>
          </div>
          <div
            className="bg-no-repeat bg-cover absolute left-1/2 bottom-0 -translate-x-1/2 z-[5] w-[19.18rem] h-[6.32rem]"
            style={bg(P20_PICS.battery)}
          />
        </div>
        {/* sec15: the lock as a scene switch */}
        <div className="pt-[3.26rem] relative bg-[image:linear-gradient(rgb(0,0,0)_0px,rgb(18,19,20)_100%)]">
          <div className="absolute left-0 top-[1.31rem] z-[20] w-full text-center">
            <h2 className={TITLE}>{t("sec15.title")}</h2>
            <div className={`max-w-[15.8rem] mx-auto ${DESC}`}>
              {t("sec15.desc")}
            </div>
          </div>
          <div
            className="relative w-full h-[10rem] overflow-hidden after:bg-center after:content-[''] after:absolute after:left-0 after:bottom-[-3rem] after:w-full after:h-[5.73rem] after:bg-[image:var(--after-bg)] after:bg-cover after:bg-no-repeat after:z-[10]"
            style={pseudoBg("after", P20_PICS.glow)}
          >
            {BUBBLES.map(([n, place]) => (
              <div
                key={n}
                className={`rounded-full absolute flex justify-center items-center text-center leading-[1.25] text-white bg-[#31445b] overflow-hidden z-[5] ${place}`}
              >
                {t(`sec15.dialog_item${n}`)}
              </div>
            ))}
            <div className="absolute left-1/2 top-[2.26rem] z-[5] w-[5.3rem] h-[5.3rem] -translate-x-1/2">
              <div
                className={`${WAVE} w-full h-full top-0 left-0 animate-[circle-wave_2.1s_linear_1s_infinite]`}
              />
              <div
                className={`${WAVE} mt-[-4.83rem] ml-[-4.83rem] w-[9.66rem] h-[9.66rem] top-1/2 left-1/2 animate-[circle-wave_2.1s_linear_infinite]`}
              />
              <div
                className={`${WAVE} mt-[-3.43rem] ml-[-3.43rem] w-[6.86rem] h-[6.86rem] top-1/2 left-1/2 animate-[circle-wave_2.1s_linear_0.5s_infinite]`}
              />
              <div className="rounded-full absolute flex justify-center items-center text-center leading-[1.25] text-[0.22rem] text-white bg-[#31445b] overflow-hidden z-[5] w-[1.34rem] h-[1.34rem] right-[0.12rem] top-[-0.96rem]">
                {t("sec15.dialog_item11")}
              </div>
              <div className="rounded-full absolute flex justify-center items-center text-center leading-[1.25] text-[0.26rem] text-white bg-[#31445b] overflow-hidden z-[5] opacity-[0.54] w-[1.92rem] h-[1.92rem] left-[-0.66rem] bottom-[-0.52rem]">
                {t("sec15.dialog_item12")}
              </div>
              <div
                className="bg-no-repeat bg-cover absolute left-1/2 top-1/2 z-[15] w-[5.89rem] h-[9.45rem] -translate-x-1/2 -translate-y-1/2"
                style={bg(P20_PICS.scene)}
              />
            </div>
          </div>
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
