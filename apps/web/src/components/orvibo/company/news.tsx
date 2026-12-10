import { cn } from "@v1/ui/utils";
import NextLink from "next/link";
import { SiteImg } from "@/components/orvibo/sections/site/SiteImg";
import { ArrowIcon } from "@/components/orvibo/ui/icons";
import { siteButton } from "@/components/orvibo/ui/siteButton";
import type { CompanyCopy } from "@/lib/orvibo/company/copy";
import { copyImage } from "@/lib/orvibo/company/media";
import type { Locale } from "@/lib/orvibo/i18n";
import type { OrviboRoutes } from "@/lib/orvibo/routes";
import { RichText } from "./RichText";

/*
 * News and its articles, after global.orvibo.com/news (`.nlist`, `.ncard`,
 * `.nmeta`, `.art`, `.toc`, `.art-cta`).
 */

type NewsCopy = CompanyCopy<"news">;
export type NewsItem = NewsCopy["items"][number];
export type Article = NewsCopy["articles"][keyof NewsCopy["articles"]];
/** A block of article text, as written in `news.<locale>.json`. */
type Block =
  | { h2: string; id: string }
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { table: { head: string[]; rows: string[][] } }
  | { figure: { image: string; alt: string; caption: string } };

function blocks(article: Article): Block[] {
  return article.body;
}

/** Articles whose links describe global.orvibo.com itself, so they point there. */
export const EXTERNAL_ARTICLES = new Set(["new-global-website"]);

export function formatNewsDate(datetime: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "ro" ? "ro-RO" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${datetime}T00:00:00Z`));
}

/** Kind of article (gold, spaced capitals) and its date. */
export function NewsMeta({
  item,
  locale,
  dark = false,
}: {
  item: Pick<NewsItem, "kind" | "datetime">;
  locale: Locale;
  dark?: boolean;
}) {
  return (
    <p
      className={cn(
        "flex flex-wrap items-center gap-x-[14px] gap-y-[6px] text-[13px]",
        dark ? "text-ov-on-2" : "text-ov-muted",
      )}
    >
      <span className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-ov-gold">
        {item.kind}
      </span>
      <time dateTime={item.datetime}>
        {formatNewsDate(item.datetime, locale)}
      </time>
    </p>
  );
}

/** A news card; `big` spans the row with the photograph beside the text. */
export function NewsCard({
  item,
  href,
  more,
  locale,
  big = false,
}: {
  item: NewsItem;
  href: string;
  more: string;
  locale: Locale;
  big?: boolean;
}) {
  return (
    <NextLink
      className={cn(
        "group flex flex-col overflow-hidden rounded-ov border border-[rgba(16,18,20,0.06)] bg-ov-card transition-[transform,box-shadow] duration-300 ease-ov hover:-translate-y-[3px] hover:shadow-ov-lift",
        big &&
          "col-span-full min-[981px]:grid min-[981px]:grid-cols-[1.2fr_1fr]",
      )}
      href={href}
    >
      <div
        className={cn(
          "overflow-hidden bg-ov-soft",
          big
            ? "aspect-video min-[981px]:aspect-auto min-[981px]:min-h-[360px]"
            : "aspect-[16/10]",
        )}
      >
        <SiteImg
          alt={item.alt}
          className="transition-transform duration-1000 ease-ov group-hover:scale-[1.04]"
          image={copyImage(item.image)}
          priority={big}
          sizes={
            big
              ? "(max-width: 980px) 100vw, 720px"
              : "(max-width: 640px) 100vw, (max-width: 980px) 50vw, 420px"
          }
        />
      </div>
      <div
        className={cn(
          "flex flex-1 flex-col gap-[10px] px-[22px] pb-[24px] pt-[22px]",
          big &&
            "min-[981px]:justify-center min-[981px]:gap-[14px] min-[981px]:p-[clamp(24px,3.2vw,48px)]",
        )}
      >
        <NewsMeta item={item} locale={locale} />
        <h3
          className={cn(
            "font-medium",
            big
              ? "text-[20px] leading-[1.25] min-[981px]:text-[clamp(26px,2.6vw,38px)] min-[981px]:leading-[1.12] min-[981px]:tracking-[-0.02em]"
              : "text-[20px] leading-[1.25]",
          )}
        >
          {item.title}
        </h3>
        <p
          className={cn(
            "leading-[1.55] text-ov-muted",
            big ? "text-[15.5px] min-[981px]:text-[16.5px]" : "text-[15.5px]",
          )}
        >
          {item.summary}
        </p>
        <span className="mt-auto inline-flex items-center gap-[8px] self-start pt-[8px] text-[15px] font-semibold">
          {more}
          <ArrowIcon className="size-[16px] transition-transform duration-300 ease-ov group-hover:translate-x-[3px]" />
        </span>
      </div>
    </NextLink>
  );
}

const LINK =
  "text-ov-ink underline decoration-ov-gold underline-offset-[3px] hover:decoration-2";

function ArticleBlock({
  block,
  routes,
  external,
}: {
  block: Block;
  routes: OrviboRoutes;
  external: boolean;
}) {
  const rich = (text: string) => (
    <RichText
      external={external}
      linkClassName={LINK}
      routes={routes}
      text={text}
    />
  );
  if ("h2" in block) {
    return (
      <h2
        className="mb-[0.6em] mt-[1.9em] scroll-mt-[calc(var(--ov-hdr)+24px)] text-[clamp(24px,2.2vw,30px)] font-medium leading-[1.22] tracking-[-0.015em] text-ov-ink first:mt-0"
        id={block.id}
      >
        {block.h2}
      </h2>
    );
  }
  if ("p" in block) return <p className="mb-[1.05em]">{rich(block.p)}</p>;
  if ("ul" in block || "ol" in block) {
    const ordered = "ol" in block;
    const items = ordered ? block.ol : block.ul;
    const List = ordered ? "ol" : "ul";
    return (
      <List
        className={cn(
          "mb-[1.25em] ps-[1.3em] marker:text-ov-gold",
          ordered ? "list-decimal" : "list-disc",
        )}
      >
        {items.map((item) => (
          <li className="my-[0.4em] ps-[0.2em]" key={item}>
            {rich(item)}
          </li>
        ))}
      </List>
    );
  }
  if ("table" in block) {
    const { head: columns, rows } = block.table;
    const [corner, ...head] = columns;
    return (
      <div className="mb-[1.5em] mt-[8px] overflow-x-auto rounded-ov border border-ov-line bg-white">
        <table className="w-full min-w-[520px] border-collapse text-[15px] leading-[1.5]">
          <thead>
            <tr>
              {[corner ?? "", ...head].map((cell, index) => (
                <th
                  className="border-b border-ov-line bg-ov-paper px-[14px] py-[12px] text-start align-top font-semibold text-ov-ink"
                  // eslint-disable-next-line react/no-array-index-key -- the header row of a static table; cells may repeat
                  key={`${index}-${cell}`}
                  scope="col"
                >
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([first = "", ...cells]) => (
              <tr className="[&:last-child>*]:border-b-0" key={first}>
                <th
                  className="border-b border-ov-line px-[14px] py-[12px] text-start align-top font-semibold text-ov-ink"
                  scope="row"
                >
                  {rich(first)}
                </th>
                {cells.map((cell, index) => (
                  <td
                    className="border-b border-ov-line px-[14px] py-[12px] align-top"
                    key={`${first}-${head[index]}`}
                  >
                    {rich(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if ("figure" in block) {
    const { figure } = block;
    const image = copyImage(figure.image);
    return (
      <figure className="mb-[1.6em] mt-[8px]">
        <img
          alt={figure.alt}
          className="h-auto w-full rounded-ov"
          decoding="async"
          height={image.height}
          loading="lazy"
          sizes="(max-width: 980px) 100vw, 720px"
          src={image.src}
          srcSet={image.srcSet}
          width={image.width}
        />
        {figure.caption ? (
          <figcaption className="mt-[8px] text-[13.5px] text-ov-muted">
            {figure.caption}
          </figcaption>
        ) : null}
      </figure>
    );
  }
  return null;
}

/** The article text: headings, paragraphs, lists, tables and figures. */
export function ArticleBody({
  article,
  routes,
  external = false,
}: {
  article: Article;
  routes: OrviboRoutes;
  external?: boolean;
}) {
  return (
    <article className="max-w-[720px] text-[18px] leading-[1.72] text-ov-ink-2 max-[640px]:text-[17px]">
      {blocks(article).map((block, index) => (
        <ArticleBlock
          block={block}
          external={external}
          // Blocks never move: their order is the article's.
          // eslint-disable-next-line react/no-array-index-key -- static article
          key={index}
          routes={routes}
        />
      ))}
    </article>
  );
}

/** The sticky side column: contents and a "Talk to our team" card. */
export function ArticleAside({
  article,
  tocLabel,
  cta,
  ctaHref,
}: {
  article: Article;
  tocLabel: string;
  cta: NewsCopy["cta"];
  ctaHref: string;
}) {
  const headings = blocks(article).flatMap((block) =>
    "h2" in block ? [{ id: block.id, title: block.h2 }] : [],
  );
  return (
    <aside className="sticky top-[calc(var(--ov-hdr)+24px)] flex flex-col gap-[22px] max-[980px]:hidden">
      {headings.length > 4 ? (
        <nav
          aria-label={tocLabel}
          className="border-s-2 border-ov-line ps-[16px]"
        >
          <b className="mb-[12px] block text-[11.5px] font-semibold uppercase tracking-[0.2em] text-ov-muted">
            {tocLabel}
          </b>
          <ol className="flex flex-col gap-[9px] text-[14.5px] leading-[1.4]">
            {headings.map((heading) => (
              <li key={heading.id}>
                <a
                  className="text-ov-ink-2 hover:text-ov-ink hover:underline hover:decoration-ov-gold"
                  href={`#${heading.id}`}
                >
                  {heading.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      ) : null}
      <div className="rounded-ov bg-ov-dark p-[22px] text-ov-on">
        <b className="block text-[18px] font-semibold leading-[1.3]">
          {cta.title}
        </b>
        <p className="mb-[16px] mt-[8px] text-[14.5px] leading-[1.55] text-ov-on-2">
          {cta.text}
        </p>
        <NextLink className={siteButton("light", "sm")} href={ctaHref}>
          {cta.button}
        </NextLink>
      </div>
    </aside>
  );
}
