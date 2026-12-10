import { SiteShell } from "@/components/orvibo/layout";
import { ContactBand } from "@/components/orvibo/sections/site/ContactBand";
import { FamilyChips } from "@/components/orvibo/sections/site/FamilyChips";
import { PageHero } from "@/components/orvibo/sections/site/PageHero";
import { ProductGrid } from "@/components/orvibo/sections/site/ProductCards";
import { SiteImg } from "@/components/orvibo/sections/site/SiteImg";
import { ButtonLink } from "@/components/orvibo/ui/siteButton";
import {
  FAMILY_IDS,
  familyProducts,
  familyScene,
  isPhotoProduct,
  productImage,
  productTagline,
} from "@/lib/orvibo/catalog";
import { orviboRoutes } from "@/lib/orvibo/routes";
import { localeAlternates } from "@/lib/orvibo/site";
import { countBeforeNoun, fill, getSiteCopy } from "@/lib/orvibo/siteCopy";
import { scene } from "@/lib/orvibo/siteMedia";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  formatPageTitle,
  getDictionary,
  getProductCopy,
  isLocale,
} from "../dictionaries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = getSiteCopy(locale).productsPage.meta;
  return {
    title: formatPageTitle(copy.title),
    description: copy.description,
    alternates: localeAlternates(locale, "/product"),
  };
}

/** Produse: every product with a page, by family, as on global.orvibo.com/products. */
export default async function ProductListPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);
  const copy = getSiteCopy(locale);
  const page = copy.productsPage;
  const base = `/${locale}`;
  const routes = orviboRoutes(base);

  const families = FAMILY_IDS.map((id) => ({
    id,
    name: copy.families[id].name,
    chip: copy.families[id].chip,
    text: copy.families[id].text,
    scene: familyScene(id),
    products: familyProducts(id).map(({ slug }) => ({
      slug,
      href: routes.product(slug),
      name: getProductCopy(dict, slug)?.title ?? slug,
      tagline: productTagline(slug, locale),
      image: productImage(slug, locale),
      photo: isPhotoProduct(slug),
    })),
  })).filter((family) => family.products.length > 0);
  const count = families.reduce(
    (sum, family) => sum + family.products.length,
    0,
  );

  return (
    <SiteShell base={base}>
      <div className="ov-page">
        <PageHero
          actions={
            <ButtonLink href={`${routes.store}#lista`}>{page.cta}</ButtonLink>
          }
          align="center"
          crumbs={[
            { label: page.breadcrumbHome, href: routes.home },
            { label: page.eyebrow },
          ]}
          crumbsLabel={copy.productPage.breadcrumb}
          eyebrow={page.eyebrow}
          image={scene("panels-dark")}
          title={page.title}
          lead={fill(page.lead, {
            count: countBeforeNoun(locale, count),
            families: countBeforeNoun(locale, families.length),
          })}
        />

        <div className="sticky top-[var(--ov-hdr)] z-20 bg-ov-paper py-[12px]">
          <FamilyChips
            items={families.map((family) => ({
              id: family.id,
              name: family.chip,
              count: family.products.length,
            }))}
            label={page.chips}
          />
        </div>

        <div className="ov-wrap pb-[clamp(64px,8vw,110px)]">
          {families.map((family) => (
            <section
              aria-labelledby={`ov-family-${family.id}`}
              className="scroll-mt-[calc(var(--ov-hdr)+72px)] pt-[clamp(56px,7vw,96px)]"
              id={family.id}
              key={family.id}
            >
              <div className="text-center">
                <h2 className="ov-h2" id={`ov-family-${family.id}`}>
                  {family.name}
                </h2>
                <p className="ov-lead mx-auto mt-[14px] max-w-[52ch] text-ov-muted">
                  {family.text}
                </p>
              </div>
              {family.scene ? (
                <div className="mb-[clamp(16px,2vw,24px)] mt-[clamp(24px,3vw,36px)] aspect-[21/8] overflow-hidden rounded-[14px] bg-[#e4e3e0] max-[760px]:mx-[calc(-1*var(--ov-pad))] max-[760px]:aspect-[16/10] max-[760px]:rounded-none">
                  <SiteImg
                    alt={family.name}
                    image={family.scene}
                    sizes="(max-width: 760px) 160vw, 1280px"
                  />
                </div>
              ) : (
                <div className="h-[clamp(24px,3vw,36px)]" />
              )}
              <ProductGrid
                detailsLabel={page.details}
                inquiryHref={routes.quote}
                inquiryLabel={copy.productPage.inquiry}
                products={family.products}
              />
            </section>
          ))}
        </div>

        <ContactBand
          cta={copy.contact.cta}
          eyebrow={copy.contact.eyebrow}
          href={routes.contact}
          lead={copy.contact.lead}
          title={copy.contact.title}
        />
      </div>
    </SiteShell>
  );
}
