import {
  type Locale,
  getDictionary,
  getProductCopy,
  isLocale,
} from "@/app/[locale]/dictionaries";
import { SiteShell } from "@/components/orvibo/layout";
import { ProductDetailNav } from "@/components/orvibo/product/ProductDetailNav";
import { ContactBand } from "@/components/orvibo/sections/site/ContactBand";
import { ProductGrid } from "@/components/orvibo/sections/site/ProductCards";
import { SectionHead } from "@/components/orvibo/sections/site/SectionHead";
import { ArrowLink } from "@/components/orvibo/ui/siteButton";
import {
  familyOf,
  familyProducts,
  isPhotoProduct,
  productImage,
  productTagline,
} from "@/lib/orvibo/catalog";
import type { ProductDefinition } from "@/lib/orvibo/products/types";
import { orviboRoutes } from "@/lib/orvibo/routes";
import { fill, getSiteCopy } from "@/lib/orvibo/siteCopy";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

interface ProductPageShellProps {
  locale: string;
  product: ProductDefinition;
  children: ReactNode;
  /** Extra classes on sticky sub-nav (e.g. `pZindex` on MixStation). */
  navClassName?: string;
}

/**
 * A product page: the site header (which scrolls away, so the product's own
 * menu can stick), the orvibo.com/cn page, then the rest of its family and the
 * contact band in the new look.
 */
export async function ProductPageShell({
  locale,
  product,
  children,
  navClassName,
}: ProductPageShellProps) {
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale as Locale);
  const site = getSiteCopy(locale);
  const base = `/${locale}`;
  const routes = orviboRoutes(base);
  const family = familyOf(product.slug);
  const relatives = family
    ? familyProducts(family)
        .filter(({ slug }) => slug !== product.slug)
        .map(({ slug }) => ({
          slug,
          href: routes.product(slug),
          name: getProductCopy(dict, slug)?.title ?? slug,
          tagline: productTagline(slug, locale),
          image: productImage(slug, locale),
          photo: isPhotoProduct(slug),
        }))
    : [];

  return (
    <div
      className={`orvibo-product orvibo-inner min-w-0 bg-transparent text-[#111] ${product.rootClass}`}
    >
      <SiteShell base={base} header="static">
        <ProductDetailNav
          base={base}
          crumbs={{
            label: site.productPage.breadcrumb,
            products: site.productPage.products,
            productsHref: family
              ? `${routes.productList}#${family}`
              : routes.productList,
          }}
          slug={product.slug}
          stickyClassName={navClassName}
          tabs={product.tabs}
          title={product.title}
        />
        <div className="w-full overflow-x-clip bg-transparent">{children}</div>
        <div className="ov-page">
          {family && relatives.length > 0 ? (
            <section
              aria-labelledby="ov-family-more"
              className="py-[clamp(64px,8vw,110px)]"
            >
              <div className="ov-wrap">
                <SectionHead
                  action={
                    <ArrowLink href={`${routes.productList}#${family}`}>
                      {site.productPage.allInFamily}
                    </ArrowLink>
                  }
                  eyebrow={site.families[family].name}
                  id="ov-family-more"
                  title={site.productPage.moreInFamily}
                />
                <ProductGrid
                  detailsLabel={site.productsPage.details}
                  inquiryHref={routes.contact}
                  inquiryLabel={site.productPage.inquiry}
                  products={relatives}
                />
              </div>
            </section>
          ) : null}
          <ContactBand
            cta={site.contact.cta}
            eyebrow={site.contact.eyebrow}
            href={routes.contact}
            lead={site.contact.lead}
            title={fill(site.contact.productTitle, { name: product.title })}
          />
        </div>
      </SiteShell>
    </div>
  );
}
