import { type PageCopy, isLocale } from "@/app/[locale]/dictionaries";
import { SiteShell } from "@/components/orvibo/layout";
import { ContactBand } from "@/components/orvibo/sections/site/ContactBand";
import { PageHero } from "@/components/orvibo/sections/site/PageHero";
import { FamilyGrid } from "@/components/orvibo/sections/site/ProductCards";
import { SectionHead } from "@/components/orvibo/sections/site/SectionHead";
import { ButtonLink } from "@/components/orvibo/ui/siteButton";
import {
  FAMILY_IDS,
  familyProducts,
  familyThumb,
  familyThumbIsPhoto,
} from "@/lib/orvibo/catalog";
import type { Locale } from "@/lib/orvibo/i18n";
import { orviboRoutes } from "@/lib/orvibo/routes";
import { getSiteCopy } from "@/lib/orvibo/siteCopy";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

interface OrviboPageShellProps {
  locale: string;
  copy: PageCopy;
  /** Replaces the product families under the title. */
  children?: ReactNode;
}

/**
 * A page that is not built yet ("coming soon", noindex): its title and lead,
 * then the product families and the contact band.
 */
export async function OrviboPageShell({
  locale,
  copy,
  children,
}: OrviboPageShellProps) {
  if (!isLocale(locale)) notFound();

  const site = getSiteCopy(locale);
  const base = `/${locale}`;
  const routes = orviboRoutes(base);

  return (
    <SiteShell base={base}>
      <div className="ov-page">
        <PageHero
          actions={
            <>
              <ButtonLink href={routes.productList}>
                {site.comingSoon.cta}
              </ButtonLink>
              <ButtonLink href={routes.home} variant="line">
                {site.comingSoon.home}
              </ButtonLink>
            </>
          }
          crumbs={[
            { label: site.productPage.home, href: routes.home },
            { label: copy.title },
          ]}
          crumbsLabel={site.productPage.breadcrumb}
          eyebrow={site.comingSoon.eyebrow}
          lead={
            <>
              {copy.lead ? <span className="block">{copy.lead}</span> : null}
              <span className={copy.lead ? "mt-[12px] block" : "block"}>
                {site.comingSoon.lead}
              </span>
            </>
          }
          title={copy.title}
        />
        <section className="pb-[clamp(64px,8vw,110px)]">
          <div className="ov-wrap">
            {children ?? <ProductFamilies locale={locale} />}
          </div>
        </section>
        <ContactBand
          cta={site.contact.cta}
          eyebrow={site.contact.eyebrow}
          href={routes.contact}
          lead={site.contact.lead}
          title={site.contact.title}
        />
      </div>
    </SiteShell>
  );
}

/** The product families as cards, under a heading. */
export function ProductFamilies({ locale }: { locale: Locale }) {
  const site = getSiteCopy(locale);
  const routes = orviboRoutes(`/${locale}`);
  return (
    <>
      <SectionHead
        className="!mb-[clamp(24px,3vw,40px)]"
        title={site.comingSoon.explore}
      />
      <FamilyGrid
        families={FAMILY_IDS.filter((id) => familyProducts(id).length > 0).map(
          (id) => ({
            id,
            href: `${routes.productList}#${id}`,
            name: site.families[id].name,
            text: site.families[id].text,
            thumb: familyThumb(id, locale),
            thumbCover: familyThumbIsPhoto(id),
          }),
        )}
      />
    </>
  );
}
