import type { Dictionary } from "@/app/[locale]/dictionaries";
import { ProductFamilies } from "@/components/orvibo/OrviboPageShell";
import { PageHero } from "@/components/orvibo/sections/site/PageHero";
import { ButtonLink } from "@/components/orvibo/ui/siteButton";
import type { Locale } from "@/lib/orvibo/i18n";
import { orviboRoutes } from "@/lib/orvibo/routes";
import { getSiteCopy } from "@/lib/orvibo/siteCopy";
import { SiteShell } from "./SiteShell";

/** The site's 404 page, in the site shell of `locale`. */
export function NotFoundView({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const base = `/${locale}`;
  const routes = orviboRoutes(base);
  const site = getSiteCopy(locale);
  const copy = dict.shell.notFound;

  return (
    <SiteShell base={base}>
      <div className="ov-page">
        <PageHero
          actions={
            <>
              <ButtonLink href={routes.home}>{site.notFound.cta}</ButtonLink>
              <ButtonLink href={routes.productList} variant="line">
                {site.notFound.products}
              </ButtonLink>
            </>
          }
          eyebrow={site.notFound.eyebrow}
          lead={copy.description}
          title={copy.title}
        />
        <section className="pb-[clamp(64px,8vw,110px)]">
          <div className="ov-wrap">
            <ProductFamilies locale={locale} />
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
