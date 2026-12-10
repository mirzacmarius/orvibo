import { CompanyContactBand } from "@/components/orvibo/company/CompanyContactBand";
import { SiteShell } from "@/components/orvibo/layout";
import { ImageCards } from "@/components/orvibo/sections/site/ImageCards";
import { Crumbs } from "@/components/orvibo/sections/site/PageHero";
import { SiteImg } from "@/components/orvibo/sections/site/SiteImg";
import { getCompanyCopy } from "@/lib/orvibo/company/copy";
import {
  type CompanyPageProps,
  companyMetadata,
} from "@/lib/orvibo/company/page";
import { orviboRoutes } from "@/lib/orvibo/routes";
import { getSiteCopy } from "@/lib/orvibo/siteCopy";
import { scene } from "@/lib/orvibo/siteMedia";
import { notFound } from "next/navigation";
import { isLocale } from "../dictionaries";

export const generateMetadata = companyMetadata("solutions", "/solutions");

/** Solutions, after global.orvibo.com/solutions: a photograph and the three solutions. */
export default async function SolutionsPage({ params }: CompanyPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = getCompanyCopy(locale, "solutions");
  const common = getCompanyCopy(locale, "common");
  const base = `/${locale}`;
  const routes = orviboRoutes(base);
  const targets = [
    { href: routes.solution("homes"), image: scene("living-panel") },
    { href: routes.solution("developers"), image: scene("dev-tower") },
    { href: routes.solution("hospitality"), image: scene("hotel-room") },
  ];
  const crumb = getSiteCopy(locale).header.solutions;

  return (
    <SiteShell base={base} header="overlay">
      <div className="ov-page">
        <section className="relative isolate flex min-h-[min(80vh,760px)] items-center justify-center overflow-hidden bg-ov-dark text-center text-white max-[760px]:min-h-[78vh]">
          <div className="absolute inset-0 -z-[1]">
            <SiteImg
              alt={copy.alt}
              image={scene("b-lakehouse", "50% 55%")}
              priority
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.5)_0%,rgba(0,0,0,0.18)_48%,rgba(0,0,0,0.55)_100%)]" />
          </div>
          <div className="ov-wrap flex flex-col items-center pb-[72px] pt-[calc(var(--ov-hdr)+72px)]">
            <Crumbs
              className="mb-[22px] text-[rgba(255,255,255,0.78)]"
              items={[
                { label: common.crumbs.home, href: routes.home },
                { label: crumb },
              ]}
              label={common.crumbs.label}
            />
            <h1 className="ov-h2 max-w-[16ch] text-[clamp(36px,4.4vw,64px)]">
              {copy.hero.title}
            </h1>
            <p className="ov-lead mt-[14px] max-w-[46ch] text-[rgba(255,255,255,0.84)]">
              {copy.hero.lead}
            </p>
          </div>
        </section>

        <ImageCards
          cards={copy.cards.map((card, index) => ({
            href: targets[index]?.href ?? routes.solutions,
            image: targets[index]?.image ?? scene("living-panel"),
            tag: card.tag,
            title: card.title,
            more: card.more,
          }))}
          label={crumb}
        />

        <CompanyContactBand
          common={common}
          copy={copy.contact}
          href={`${routes.contact}#inquiry`}
        />
      </div>
    </SiteShell>
  );
}
