import { cn } from "@v1/ui/utils";
import type { ComponentType } from "react";
import { WhatsAppButton } from "@/components/orvibo/company/parts";
import { SectionHead } from "@/components/orvibo/sections/site/SectionHead";
import { SiteImg } from "@/components/orvibo/sections/site/SiteImg";
import { ButtonLink } from "@/components/orvibo/ui/siteButton";
import { familyOf } from "@/lib/orvibo/catalog";
import {
  ORVIBO_CONTACT,
  mailtoLink,
  whatsappLink,
} from "@/lib/orvibo/company/contact";
import { fillCopy, getCompanyCopy } from "@/lib/orvibo/company/copy";
import { companyImage } from "@/lib/orvibo/company/media";
import type { ProductViewProps } from "@/lib/orvibo/products/types";
import { orviboRoutes } from "@/lib/orvibo/routes";
import { getSiteCopy } from "@/lib/orvibo/siteCopy";
import {
  GLOBAL_PRODUCTS,
  type GlobalProduct,
  type GlobalProductSlug,
} from "./globalProducts";

const PARTNER_HUB = "https://orvibopartner.com/";

/** `ks.1`, `ks.2`… of the page text, in order. */
function keySpecs(text: ProductViewProps["text"]): string[] {
  const specs: string[] = [];
  for (let n = 1; ; n += 1) {
    const spec = text[`ks.${n}`];
    if (!spec) return specs;
    specs.push(spec);
  }
}

/**
 * A product page after global.orvibo.com's (`.phero.pdx`, `.pband`, `.kss`):
 * the name and the product centred on grey, a scene across the page, then
 * the key specifications as tiles over a short table. One layout for every
 * width; the family cards and the contact band come from ProductPageShell.
 */
export function GlobalProductView({
  slug,
  locale,
  base,
  copy,
  text,
}: ProductViewProps & { slug: GlobalProductSlug }) {
  const product: GlobalProduct = GLOBAL_PRODUCTS[slug];
  const common = getCompanyCopy(locale, "common");
  const labels = common.productPage;
  const site = getSiteCopy(locale);
  const routes = orviboRoutes(base);
  const family = familyOf(slug);
  const name = copy.title;
  const hero = companyImage(product.hero);
  const specs = keySpecs(text);
  const rows = [
    product.model ? { th: labels.model, td: product.model } : null,
    family ? { th: labels.family, td: site.families[family].name } : null,
    { th: labels.app, td: labels.appValue },
  ].filter((row) => row !== null);

  return (
    <div className="ov-page">
      <section
        className="bg-ov-mist pt-[clamp(48px,7vw,96px)] text-center"
        id="overview"
      >
        <div className="ov-wrap">
          <div className="mx-auto max-w-[780px]">
            {family ? (
              <p className="ov-eyebrow mb-[14px] text-ov-muted">
                {site.families[family].name}
              </p>
            ) : null}
            <h2 className="ov-h1 text-balance">{name}</h2>
            <p className="ov-lead mx-auto mt-[16px] max-w-[50ch] text-ov-muted">
              {text.lead}
            </p>
            <div className="mt-[28px] flex flex-wrap justify-center gap-[12px]">
              <ButtonLink href={`${routes.contact}#inquiry`}>
                {common.productInquiry}
              </ButtonLink>
              <WhatsAppButton
                href={whatsappLink(fillCopy(labels.whatsappHello, { name }))}
                label={common.whatsapp}
              />
            </div>
          </div>
          {product.photo ? (
            <div className="mx-auto mt-[clamp(28px,4vw,48px)] aspect-[4/3] max-w-[760px] overflow-hidden rounded-ov-lg">
              <SiteImg
                alt={name}
                image={{ ...hero, position: product.photo }}
                priority
                sizes="(max-width: 760px) 90vw, 760px"
              />
            </div>
          ) : (
            <div className="mx-auto mt-[clamp(28px,4vw,48px)] grid aspect-[16/10] max-w-[780px] place-items-center px-[8%] pb-[6%] pt-[2%] max-[760px]:aspect-[4/3] max-[760px]:px-[6%] max-[760px]:pb-[8%] max-[760px]:pt-[4%]">
              <img
                alt={name}
                className="h-auto max-h-full w-auto drop-shadow-[0_28px_40px_rgba(0,0,0,0.18)]"
                decoding="async"
                fetchPriority="high"
                height={hero.height}
                sizes="(max-width: 760px) 80vw, 560px"
                src={hero.src}
                srcSet={hero.srcSet}
                style={
                  product.heroMax
                    ? {
                        maxWidth: `min(100%, ${product.heroMax[0]}px)`,
                        maxHeight: `min(100%, ${product.heroMax[1]}px)`,
                      }
                    : undefined
                }
                width={hero.width}
              />
            </div>
          )}
          <div
            className={cn(
              product.band
                ? "h-[clamp(40px,5vw,72px)]"
                : "h-[clamp(56px,7vw,96px)]",
            )}
          />
        </div>
      </section>
      {product.band ? (
        <section className="h-[min(80vh,780px)] overflow-hidden bg-ov-dark max-[760px]:aspect-[4/3] max-[760px]:h-auto">
          <SiteImg alt={name} image={product.band} />
        </section>
      ) : null}
      <section
        aria-labelledby="ov-product-specs"
        className="bg-white py-[clamp(64px,9vw,120px)]"
        id="specs"
      >
        <div className="ov-wrap">
          <SectionHead
            className="!mb-[clamp(28px,3vw,44px)]"
            id="ov-product-specs"
            layout="center"
            title={labels.specs}
          />
          {specs.length > 0 ? (
            <ul className="mx-auto grid max-w-[1080px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-[12px]">
              {specs.map((spec) => (
                <li
                  className="flex min-h-[120px] items-center justify-center text-balance rounded-ov bg-ov-tile px-[24px] py-[28px] text-center text-[clamp(17px,1.4vw,20px)] font-medium leading-[1.4] max-[760px]:min-h-0 max-[760px]:p-[20px]"
                  key={spec}
                >
                  {spec}
                </li>
              ))}
            </ul>
          ) : null}
          <table className="mx-auto mt-[clamp(28px,3vw,40px)] w-full max-w-[760px] border-collapse text-[15.5px]">
            <tbody>
              {rows.map((row) => (
                <tr key={row.th}>
                  <th className="w-[34%] border-b border-ov-line px-[12px] py-[14px] text-start align-top font-semibold text-ov-muted max-[760px]:w-[40%]">
                    {row.th}
                  </th>
                  <td className="border-b border-ov-line px-[12px] py-[14px] align-top">
                    {row.td}
                  </td>
                </tr>
              ))}
              <tr>
                <th className="w-[34%] border-b border-ov-line px-[12px] py-[14px] text-start align-top font-semibold text-ov-muted max-[760px]:w-[40%]">
                  {labels.datasheet}
                </th>
                <td className="border-b border-ov-line px-[12px] py-[14px] align-top">
                  <a
                    className="border-b border-current pb-[2px] font-medium hover:text-ov-gold-ink"
                    href={mailtoLink(
                      ORVIBO_CONTACT.sales,
                      fillCopy(labels.datasheetSubject, { name }),
                    )}
                  >
                    {labels.datasheetLink}
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
          <p className="mx-auto mt-[16px] max-w-[760px] text-center text-[14px] leading-[1.6] text-ov-muted">
            {labels.partnerNote}{" "}
            <a
              className="whitespace-nowrap border-b border-current pb-[1px] font-medium text-ov-ink hover:text-ov-gold-ink"
              href={PARTNER_HUB}
              rel="noreferrer noopener"
              target="_blank"
            >
              {labels.partnerLink}
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}

/** The registry's `View` of one of these products. */
export function globalProductView(
  slug: GlobalProductSlug,
): ComponentType<ProductViewProps> {
  function View(props: ProductViewProps) {
    return <GlobalProductView {...props} slug={slug} />;
  }
  View.displayName = `GlobalProductView(${slug})`;
  return View;
}
