import { cn } from "@v1/ui/utils";
import Image from "next/image";
import type { ReactNode } from "react";
import {
  TextImage,
  type TextImageFit,
} from "@/components/orvibo/product/TextImage";
import { productPageHelpers } from "@/components/orvibo/product/productPageHelpers";
import type { ProductViewProps } from "@/lib/orvibo/products/types";
import { RoundmirrorModes } from "./RoundmirrorModes";
import {
  ROUNDMIRROR_PICTURES,
  ROUNDMIRROR_SPECS,
  RoundmirrorBackground,
} from "./RoundmirrorOverview";
import { ROUNDMIRROR_WORDS } from "./pictureWords";

/**
 * The phone layout (orvibo.com had no phone page for the round mirror, so it follows the desktop one): each
 * section's words above its picture, and the pictures cropped to what matters at 750 px (the fits below; their
 * words are set larger there through the labels' `phone` sizes in pictureWords.ts).
 */
const CROPS = {
  // the four feature icons and their names
  sec3: { fit: { size: "16rem", x: 50, y: 56.7 }, box: "h-[3.4rem]" },
  // the mirror with the scale's reading (the device icons are named in the text above)
  sec4: { fit: { size: "25.26rem", x: 25.2, y: 63.9 }, box: "h-[7.2rem]" },
  // the mirror among the devices it controls
  sec5: { fit: { size: "15.65rem", x: 50, y: 83 }, box: "h-[6.4rem]" },
  // the four rooms
  sec7: { fit: { size: "9.72rem", x: 50, y: 70.4 }, box: "h-[4.3rem]" },
} satisfies Record<string, { fit: TextImageFit; box: string }>;

function Band({
  title,
  text,
  className,
}: {
  title: ReactNode;
  text: ReactNode;
  className: string;
}) {
  return (
    <div
      className={cn(
        "px-[0.4rem] pt-[0.8rem] pb-[0.4rem] text-center",
        className,
      )}
    >
      <h2 className="text-[0.44rem] leading-[0.6rem] font-bold">{title}</h2>
      <p className="mt-[0.2rem] text-[0.26rem] leading-[0.42rem] font-normal">
        {text}
      </p>
    </div>
  );
}

export function RoundmirrorPhone({ locale, text, common }: ProductViewProps) {
  const { t, ts, bg, img, lines } = productPageHelpers(locale, text);
  /** A desktop paragraph's lines, flowing on a phone. */
  const flow = (key: string) => ts(key).replaceAll("\n", " ");
  const crop = (name: keyof typeof CROPS) => (
    <div className={cn("relative isolate", CROPS[name].box)}>
      <TextImage
        picture={ROUNDMIRROR_WORDS[name]}
        locale={locale}
        text={text}
        fit={CROPS[name].fit}
        className="absolute inset-0"
      />
    </div>
  );

  return (
    <div className="bg-white font-orvibo text-[0.26rem] leading-[0.42rem] text-[#111]">
      <div>
        {/* rm_sec1: banner, cropped to the mirror on the right */}
        <section
          className="relative h-[8.6rem] bg-cover bg-[position:85%_50%] bg-no-repeat px-[0.4rem] pt-[1.1rem] text-center text-white"
          style={bg(ROUNDMIRROR_PICTURES.banner)}
        >
          <span
            role="img"
            aria-label={ts("alt.banner")}
            className="absolute inset-0"
          />
          <h2 className="relative text-[0.56rem] leading-[0.7rem] font-bold">
            {t("rm_sec1.rm1_text")}
          </h2>
          <p className="relative mt-[0.16rem] text-[0.24rem] leading-[0.38rem] font-normal">
            {t("rm_sec1.rm1_text2")}
          </p>
        </section>

        {/* rm_sec2: one mirror, two modes */}
        <RoundmirrorModes
          variant="phone"
          background={
            <RoundmirrorBackground
              locale={locale}
              text={text}
              alt={ts("alt.mirror")}
              fitX={0}
            />
          }
          title={t("rm_sec2.rm2_title")}
          rest={{
            title: ts("rm_sec2.rest_title"),
            text: flow("rm_sec2.rest_text"),
          }}
          awake={{
            title: ts("rm_sec2.awake_title"),
            text: flow("rm_sec2.awake_text"),
          }}
        />

        {/* rm_sec3 */}
        <section className="bg-[#040404] text-white">
          <Band
            title={t("rm_sec3.rm3_text")}
            text={flow("rm_sec3.rm3_text2")}
            className=""
          />
          {crop("sec3")}
        </section>

        {/* rm_sec4 */}
        <section className="bg-[#b9bebd]">
          <Band
            title={t("rm_sec4.rm4_text")}
            text={flow("rm_sec4.rm4_text2")}
            className="text-[#1a1a1a]"
          />
          {crop("sec4")}
        </section>

        {/* rm_sec5 */}
        <section className="bg-[#d7d9db]">
          <Band
            title={t("rm_sec5.rm5_text")}
            text={flow("rm_sec5.rm5_text2")}
            className="text-[#1a1a1a]"
          />
          {crop("sec5")}
        </section>

        {/* rm_sec6: the frame */}
        <section className="bg-[#111111] text-white">
          <Band
            title={t("rm_sec6.rm6_text")}
            text={flow("rm_sec6.rm6_text2")}
            className=""
          />
          <div
            role="img"
            aria-label={ts("alt.edge")}
            className="h-[6.4rem] bg-[length:16.04rem_auto] bg-[position:0%_50%] bg-no-repeat"
            style={bg(ROUNDMIRROR_PICTURES.edge)}
          />
        </section>

        {/* rm_sec7: any room */}
        <section className="bg-[#0c0c0c] pb-[0.4rem] text-white">
          <Band
            title={t("rm_sec7.rm7_text")}
            text={flow("rm_sec7.rm7_text2")}
            className=""
          />
          {crop("sec7")}
        </section>

        {/* rm_sec8: the spec block */}
        <section className="bg-white px-[0.4rem] pt-[0.8rem] pb-[0.6rem]">
          <h2 className="text-[0.36rem] leading-[0.5rem] font-bold">
            {t("rm_sec8.rm8_product_title")}
          </h2>
          <Image
            src={img(ROUNDMIRROR_PICTURES.product)}
            alt={ts("alt.product")}
            width={637}
            height={839}
            unoptimized
            className="mx-auto mt-[0.3rem] h-auto w-[3.4rem]"
          />
          <h2 className="mt-[0.6rem] border-[#cccccc] border-t pt-[0.5rem] text-[0.36rem] leading-[0.5rem] font-bold">
            {t("rm_sec8.rm8_parameter_title")}
          </h2>
          <dl className="mt-[0.2rem] text-[0.24rem] leading-[0.36rem]">
            {ROUNDMIRROR_SPECS.map((k) => (
              <div
                key={k}
                className="flex border-[#eeeeee] border-b py-[0.14rem]"
              >
                <dt className="w-[2.6rem] shrink-0 pr-[0.2rem] font-medium text-[#111]">
                  {t(`spec.${k}`)}
                </dt>
                <dd className="font-normal text-[#2f2f2f]">
                  {t(`spec.${k}_v`)}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-[0.3rem] text-[0.2rem] leading-[0.32rem] font-normal text-[#666]">
            {t("rm_sec8.data_source_tips")}
          </p>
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
