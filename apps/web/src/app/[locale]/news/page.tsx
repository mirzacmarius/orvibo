import { CompanyContactBand } from "@/components/orvibo/company/CompanyContactBand";
import { NewsCard } from "@/components/orvibo/company/news";
import { SiteShell } from "@/components/orvibo/layout";
import { PageHero } from "@/components/orvibo/sections/site/PageHero";
import { getCompanyCopy } from "@/lib/orvibo/company/copy";
import {
  type CompanyPageProps,
  companyMetadata,
} from "@/lib/orvibo/company/page";
import { orviboRoutes } from "@/lib/orvibo/routes";
import { notFound } from "next/navigation";
import { isLocale } from "../dictionaries";

export const generateMetadata = companyMetadata("news", "/news");

/** News and insights, after global.orvibo.com/news: the latest article large, the rest in a grid. */
export default async function NewsPage({ params }: CompanyPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = getCompanyCopy(locale, "news");
  const common = getCompanyCopy(locale, "common");
  const base = `/${locale}`;
  const routes = orviboRoutes(base);

  return (
    <SiteShell base={base}>
      <div className="ov-page">
        <PageHero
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

        <section className="pb-[clamp(64px,9vw,120px)] pt-[clamp(40px,5vw,72px)]">
          <div className="ov-wrap grid grid-cols-3 gap-[clamp(16px,2vw,28px)] max-[980px]:grid-cols-2 max-[640px]:grid-cols-1">
            {copy.items.map((item, index) => (
              <NewsCard
                big={index === 0}
                href={routes.newsArticle(item.slug)}
                item={item}
                key={item.slug}
                locale={locale}
                more={copy.more}
              />
            ))}
          </div>
        </section>

        <CompanyContactBand
          common={common}
          copy={copy.contact}
          href={`${routes.contact}#inquiry`}
        />
      </div>
    </SiteShell>
  );
}
