import Image from "next/image";
import { Fragment } from "react";
import { productPageHelpers } from "@/components/orvibo/product/productPageHelpers";
import type { ProductViewProps } from "@/lib/orvibo/products/types";

/** The parameters: label key, value key, in orvibo.com's order. */
const ROWS = [
  ["install_container.params_item", "install_container.params_item12"],
  ["install_container.params_item2", "spec.size"],
  ["install_container.params_item3", "install_container.params_item13"],
  ["install_container.params_item4", "install_container.params_item14"],
  ["install_container.params_item5", "install_container.params_item15"],
  ["install_container.params_item6", "spec.mixpad_range"],
  ["install_container.params_item7", "spec.pair_range"],
  ["install_container.params_item8", "install_container.params_item16"],
  ["install_container.params_item9", "spec.input"],
  ["install_container.params_item10", "install_container.params_item17"],
  ["install_container.params_item11", "install_container.params_item18"],
] as const;

/**
 * Segment tabs have no phone view, so this one is laid out in px on phones
 * and in orvibo.com's rem (as the ArtisBox Play tab) from `lg` up.
 */
const HEADING =
  "shrink-0 text-[22px] font-semibold tracking-[1px] text-[#111111] lg:w-[3rem] lg:text-[0.3rem] lg:tracking-[0.02rem]";

export function Artisbox1Spec({ locale, text, common }: ProductViewProps) {
  const { t, ts, img, lines } = productPageHelpers(locale, text);

  return (
    <div className="bg-white font-orvibo text-[16px] leading-[1.6] text-[#666666]">
      {/* artisbox__install */}
      <div
        id="spec"
        className="mx-auto px-[20px] lg:w-[12rem] lg:min-w-[1280px] lg:px-0"
      >
        <div className="flex flex-col gap-[16px] border-b border-b-[#cfcfcf] py-[40px] lg:h-[4.12rem] lg:flex-row lg:items-center lg:gap-0 lg:py-0">
          <h2 className={HEADING}>{t("install_container.appearance_title")}</h2>
          <Image
            src={img(
              "/guanwang_second/front/mobile/images/products/speaker/product-ddc84bdd52.webp",
            )}
            alt={ts("alt.product")}
            width={300}
            height={300}
            unoptimized
            className="mx-auto size-[200px] object-contain lg:mx-0 lg:size-[2.25rem]"
          />
        </div>
        <div className="flex flex-col gap-[20px] py-[40px] lg:min-h-[4.63rem] lg:flex-row lg:gap-0 lg:py-[0.92rem]">
          <h2 className={HEADING}>{t("install_container.params_title")}</h2>
          <dl className="grid grid-cols-1 content-start gap-y-[4px] text-[15px] leading-[1.4] lg:grid-cols-[auto_1fr] lg:gap-x-[0.08rem] lg:gap-y-[0.26rem] lg:pt-[0.08rem] lg:text-[0.2rem] lg:leading-[1.2em]">
            {ROWS.map(([label, value]) => (
              <Fragment key={label}>
                <dt className="mt-[12px] font-semibold text-[#333333] first:mt-0 lg:mt-0 lg:text-right lg:font-normal lg:text-inherit">
                  {t(label)}
                </dt>
                <dd>{t(value)}</dd>
              </Fragment>
            ))}
          </dl>
        </div>
      </div>
      {/* product_detail_tips */}
      <div className="bg-[#202020] px-[20px] py-[40px] lg:p-[60px]">
        <p className="mx-auto max-w-[1200px] text-[14px] leading-[24px] font-medium text-white/80">
          {lines(common.productDisclaimer)}
        </p>
      </div>
    </div>
  );
}
