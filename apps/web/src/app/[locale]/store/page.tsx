import { notFound } from "next/navigation";
import { QuoteBuilder } from "@/components/orvibo/company/QuoteBuilder";
import {
  Band,
  Faq,
  InfoCards,
  Steps,
  WhatsAppButton,
} from "@/components/orvibo/company/parts";
import { SiteShell } from "@/components/orvibo/layout";
import { PageHero } from "@/components/orvibo/sections/site/PageHero";
import { SectionHead } from "@/components/orvibo/sections/site/SectionHead";
import { ButtonLink } from "@/components/orvibo/ui/siteButton";
import {
  FAMILY_IDS,
  familyProducts,
  isPhotoProduct,
  productImage,
  productTagline,
} from "@/lib/orvibo/catalog";
import { ORVIBO_CONTACT, whatsappLink } from "@/lib/orvibo/company/contact";
import { getCompanyCopy } from "@/lib/orvibo/company/copy";
import { globalHref } from "@/lib/orvibo/company/links";
import {
  type CompanyPageProps,
  companyMetadata,
} from "@/lib/orvibo/company/page";
import { orviboRoutes } from "@/lib/orvibo/routes";
import { SITE_URL } from "@/lib/orvibo/site";
import { getSiteCopy } from "@/lib/orvibo/siteCopy";
import { getDictionary, getProductCopy, isLocale } from "../dictionaries";

export const generateMetadata = companyMetadata("store", "/store");

/**
 * Where to buy: orvibo.ro has no cart yet, so visitors build a product list
 * here and send it with the inquiry form, or take the partner, developer or
 * hotel route. (orvibo.com/cn's "orviboStore" listed shops in China.)
 */
export default async function StorePage({ params }: CompanyPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = getCompanyCopy(locale, "store");
  const common = getCompanyCopy(locale, "common");
  const site = getSiteCopy(locale);
  const dict = await getDictionary(locale);
  const base = `/${locale}`;
  const routes = orviboRoutes(base);

  const families = FAMILY_IDS.map((id) => ({
    id,
    name: site.families[id].chip,
    products: familyProducts(id).map(({ slug }) => ({
      slug,
      name: getProductCopy(dict, slug)?.title ?? slug,
      tagline: productTagline(slug, locale),
      image: productImage(slug, locale),
      photo: isPhotoProduct(slug),
      href: routes.product(slug),
    })),
  })).filter((family) => family.products.length > 0);

  return (
    <SiteShell base={base}>
      <div className="ov-page">
        <PageHero
          actions={
            <>
              <ButtonLink href="#lista" variant="light">
                {copy.hero.cta}
              </ButtonLink>
              <WhatsAppButton
                dark
                href={whatsappLink(common.whatsappHello)}
                label={copy.hero.whatsapp}
              />
            </>
          }
          className="bg-ov-dark"
          crumbs={[
            { label: common.crumbs.home, href: routes.home },
            { label: copy.hero.eyebrow },
          ]}
          crumbsLabel={common.crumbs.label}
          eyebrow={copy.hero.eyebrow}
          lead={copy.hero.lead}
          title={copy.hero.title}
          tone="dark"
        />

        <Band tight labelledBy="store-steps">
          <SectionHead
            eyebrow={copy.steps.eyebrow}
            id="store-steps"
            title={copy.steps.title}
          />
          <Steps items={copy.steps.items} />
        </Band>

        <Band
          className="scroll-mt-[var(--ov-hdr)]"
          id="lista"
          labelledBy="store-list"
          tone="white"
        >
          <SectionHead
            eyebrow={copy.builder.eyebrow}
            id="store-list"
            lead={copy.builder.lead}
            title={copy.builder.title}
          />
          <QuoteBuilder
            copy={copy.builder}
            families={families}
            formCopy={common.form}
            page={`${SITE_URL.replace("https://", "")}${routes.store}`}
            privacyHref={routes.privacy}
            to={ORVIBO_CONTACT.sales}
          />
        </Band>

        <Band labelledBy="store-ways">
          <SectionHead
            eyebrow={copy.ways.eyebrow}
            id="store-ways"
            title={copy.ways.title}
          />
          <InfoCards
            cards={copy.ways.items.map((item) => ({
              title: item.title,
              text: item.text,
              more: item.more,
              href: globalHref(routes, item.href),
            }))}
          />
        </Band>

        <Band labelledBy="store-faq" tone="white">
          <SectionHead
            eyebrow={copy.faq.eyebrow}
            id="store-faq"
            title={copy.faq.title}
          />
          <Faq items={copy.faq.items} />
        </Band>
      </div>
    </SiteShell>
  );
}
