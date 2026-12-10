import {
  FAMILY_IDS,
  familyThumb,
  familyThumbIsPhoto,
} from "@/lib/orvibo/catalog";
import { DEFAULT_LOCALE, type Locale, isLocale } from "@/lib/orvibo/i18n";
import { orviboRoutes } from "@/lib/orvibo/routes";
import { getSiteCopy } from "@/lib/orvibo/siteCopy";
import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { type HeaderMode, SiteHeader } from "./SiteHeader";
import { SiteScrollTop } from "./SiteScrollTop";

interface SiteShellProps {
  /** Locale prefix of the page's links, e.g. `/ro`. */
  base: string;
  children: ReactNode;
  /** See `HeaderMode`; `overlay` pulls the page up under the header. */
  header?: HeaderMode;
  /** @deprecated The shell reads its own copy (`getSiteCopy`); kept so older callers compile. */
  dict?: unknown;
}

/** Header, footer and "back to top" button of every page, in global.orvibo.com's look. */
export function SiteShell({
  base,
  children,
  header = "sticky",
}: SiteShellProps) {
  const code = base.replace(/^\//, "");
  const locale: Locale = isLocale(code) ? code : DEFAULT_LOCALE;
  const copy = getSiteCopy(locale);
  const routes = orviboRoutes(base);

  const families = FAMILY_IDS.map((id) => ({
    id,
    href: `${routes.productList}#${id}`,
    name: copy.families[id].name,
    text: copy.families[id].menu,
    thumb: familyThumb(id, locale),
    thumbCover: familyThumbIsPhoto(id),
  }));
  const solutions = [
    {
      href: routes.solution("homes"),
      title: copy.solutions.homes.title,
      text: copy.solutions.homes.text,
      thumb: "/site/s/r/living-panel-800.webp",
    },
    {
      href: routes.solution("developers"),
      title: copy.solutions.developments.title,
      text: copy.solutions.developments.text,
      thumb: "/site/s/r/dev-tower-800.webp",
    },
    {
      href: routes.solution("hospitality"),
      title: copy.solutions.hotels.title,
      text: copy.solutions.hotels.text,
      thumb: "/site/s/r/hotel-room-800.webp",
    },
  ];

  return (
    <div className="min-h-screen min-w-0">
      <SiteHeader
        contactHref={routes.contact}
        copy={copy.header}
        families={families}
        featured={{
          href: routes.product("mixpad_7"),
          image: "/site/s/r/panels-dark-800.webp",
        }}
        homeHref={routes.home}
        links={[
          { href: routes.projects, label: copy.header.projects },
          { href: routes.news, label: copy.header.news },
          { href: routes.partners, label: copy.header.partner, accent: true },
          { href: routes.support, label: copy.header.support },
          { href: routes.aboutUs, label: copy.header.about },
        ]}
        locale={locale}
        mode={header}
        productsHref={routes.productList}
        projectsHref={routes.projects}
        solutions={solutions}
      />
      <main
        className={
          header === "overlay" ? "mt-[calc(-1*var(--ov-hdr))]" : undefined
        }
        id="main"
        tabIndex={-1}
      >
        {children}
      </main>
      <SiteFooter
        columns={[
          {
            title: copy.footer.products,
            links: families.map(({ href, name }) => ({ href, label: name })),
          },
          {
            title: copy.footer.solutions,
            links: [
              ...solutions.map(({ href, title }) => ({ href, label: title })),
              { href: routes.projects, label: copy.header.projects },
            ],
          },
          {
            title: copy.footer.company,
            links: [
              { href: routes.aboutUs, label: copy.footer.aboutOrvibo },
              { href: routes.news, label: copy.header.news },
              { href: routes.partners, label: copy.header.partner },
              { href: routes.store, label: copy.footer.whereToBuy },
              { href: routes.contact, label: copy.footer.contact },
            ],
          },
          {
            title: copy.footer.support,
            links: [
              { href: routes.support, label: copy.footer.supportCenter },
              { href: `${routes.support}#app`, label: copy.footer.app },
              { href: routes.privacy, label: copy.footer.privacy },
            ],
          },
        ]}
        copy={copy.footer}
        homeHref={routes.home}
        homeLabel={copy.header.home}
        languageLabel={copy.header.language}
      />
      <SiteScrollTop label={copy.header.scrollTop} />
    </div>
  );
}
