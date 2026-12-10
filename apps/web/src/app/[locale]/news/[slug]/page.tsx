import { CompanyContactBand } from "@/components/orvibo/company/CompanyContactBand";
import {
  ArticleAside,
  ArticleBody,
  EXTERNAL_ARTICLES,
  NewsCard,
  NewsMeta,
} from "@/components/orvibo/company/news";
import { Band } from "@/components/orvibo/company/parts";
import { SiteShell } from "@/components/orvibo/layout";
import { Crumbs } from "@/components/orvibo/sections/site/PageHero";
import { SectionHead } from "@/components/orvibo/sections/site/SectionHead";
import { SiteImg } from "@/components/orvibo/sections/site/SiteImg";
import { ArrowLink } from "@/components/orvibo/ui/siteButton";
import { getCompanyCopy } from "@/lib/orvibo/company/copy";
import { copyImage } from "@/lib/orvibo/company/media";
import { LOCALES, type Locale, isLocale } from "@/lib/orvibo/i18n";
import { orviboRoutes } from "@/lib/orvibo/routes";
import { localeAlternates } from "@/lib/orvibo/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatPageTitle } from "../../dictionaries";

interface ArticlePageProps {
  params: Promise<{ locale: string; slug: string }>;
}

function findArticle(locale: Locale, slug: string) {
  const copy = getCompanyCopy(locale, "news");
  const item = copy.items.find((entry) => entry.slug === slug);
  const article = item
    ? copy.articles[slug as keyof typeof copy.articles]
    : undefined;
  return item && article ? { copy, item, article } : null;
}

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    getCompanyCopy(locale, "news").items.map((item) => ({
      locale,
      slug: item.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const found = findArticle(locale, slug);
  if (!found) return {};
  const { meta } = found.article;
  const image = copyImage(found.item.image);
  return {
    title: meta.title.includes("ORVIBO")
      ? { absolute: meta.title }
      : formatPageTitle(meta.title),
    description: meta.description,
    alternates: localeAlternates(locale, `/news/${slug}`),
    openGraph: {
      type: "article",
      publishedTime: found.item.datetime,
      images: [{ url: image.src, width: image.width, height: image.height }],
    },
  };
}

/** One news article, after global.orvibo.com/news/<slug>: text, contents, a contact card and more news. */
export default async function ArticlePage({ params }: ArticlePageProps) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const found = findArticle(locale, slug);
  if (!found) notFound();
  const { copy, item, article } = found;
  const common = getCompanyCopy(locale, "common");
  const base = `/${locale}`;
  const routes = orviboRoutes(base);
  const inquiry = `${routes.contact}#inquiry`;
  const related = copy.items.filter((entry) => entry.slug !== slug).slice(0, 3);
  const cover = copyImage(article.cover.image);

  return (
    <SiteShell base={base}>
      <div className="ov-page">
        <section className="pb-[clamp(28px,3vw,44px)] pt-[clamp(56px,8vw,112px)]">
          <div className="ov-wrap">
            <Crumbs
              className="mb-[22px] text-ov-muted"
              items={[
                { label: common.crumbs.home, href: routes.home },
                { label: copy.hero.eyebrow, href: routes.news },
                { label: article.title },
              ]}
              label={common.crumbs.label}
            />
            <NewsMeta item={item} locale={locale} />
            <h1 className="ov-h2 mt-[16px] max-w-[22ch]">{article.title}</h1>
            <p className="ov-lead mt-[20px] max-w-[66ch] text-ov-muted">
              {article.lead}
            </p>
          </div>
        </section>

        <div className="ov-wrap">
          <figure className="m-0 aspect-[21/9] overflow-hidden rounded-ov-lg bg-ov-soft max-[640px]:aspect-[16/10] max-[640px]:rounded-ov">
            <SiteImg alt={article.cover.alt} image={cover} priority />
          </figure>
        </div>

        <section className="py-[clamp(48px,6vw,80px)]">
          <div className="ov-wrap grid grid-cols-[minmax(0,1fr)] items-start gap-[clamp(32px,5vw,80px)] min-[981px]:grid-cols-[minmax(0,1fr)_290px]">
            <ArticleBody
              article={article}
              external={EXTERNAL_ARTICLES.has(slug)}
              routes={routes}
            />
            <ArticleAside
              article={article}
              cta={copy.cta}
              ctaHref={inquiry}
              tocLabel={copy.tocLabel}
            />
          </div>
        </section>

        <Band tone="white">
          <SectionHead
            action={
              <ArrowLink href={routes.news}>{copy.related.link}</ArrowLink>
            }
            eyebrow={copy.related.eyebrow}
            title={copy.related.title}
          />
          <div className="grid grid-cols-3 gap-[clamp(14px,2vw,24px)] max-[1023px]:grid-cols-2 max-[760px]:grid-cols-1">
            {related.map((entry) => (
              <NewsCard
                href={routes.newsArticle(entry.slug)}
                item={entry}
                key={entry.slug}
                locale={locale}
                more={copy.more}
              />
            ))}
          </div>
        </Band>

        <CompanyContactBand
          common={common}
          copy={copy.contact}
          href={inquiry}
        />
      </div>
    </SiteShell>
  );
}
