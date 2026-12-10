import { CompanyContactBand } from "@/components/orvibo/company/CompanyContactBand";
import {
  Band,
  Bleed,
  Figures,
  InfoCards,
  Split,
  SplitText,
} from "@/components/orvibo/company/parts";
import { SiteShell } from "@/components/orvibo/layout";
import { Crumbs } from "@/components/orvibo/sections/site/PageHero";
import { SectionHead } from "@/components/orvibo/sections/site/SectionHead";
import { ArrowLink } from "@/components/orvibo/ui/siteButton";
import { getCompanyCopy } from "@/lib/orvibo/company/copy";
import { companyImage } from "@/lib/orvibo/company/media";
import {
  type CompanyPageProps,
  companyMetadata,
} from "@/lib/orvibo/company/page";
import { orviboRoutes } from "@/lib/orvibo/routes";
import { scene } from "@/lib/orvibo/siteMedia";
import { notFound } from "next/navigation";
import { isLocale } from "../dictionaries";

export const generateMetadata = companyMetadata("about", "/about");

/** About ORVIBO, after global.orvibo.com/about. */
export default async function AboutPage({ params }: CompanyPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = getCompanyCopy(locale, "about");
  const common = getCompanyCopy(locale, "common");
  const base = `/${locale}`;
  const routes = orviboRoutes(base);
  const solutionLinks = [
    { href: routes.solution("developers"), image: scene("dev-tower") },
    { href: routes.solution("hospitality"), image: scene("hotel-room") },
    { href: routes.solution("homes"), image: scene("living-panel") },
  ];

  return (
    <SiteShell base={base}>
      <div className="ov-page">
        <section className="bg-ov-dark bg-[radial-gradient(70%_110%_at_88%_-10%,rgba(184,153,106,0.16)_0%,rgba(184,153,106,0)_60%)] pb-[clamp(40px,5vw,72px)] pt-[clamp(56px,8vw,112px)] text-ov-on">
          <div className="ov-wrap">
            <Crumbs
              className="mb-[22px] text-ov-on-2"
              items={[
                { label: common.crumbs.home, href: routes.home },
                { label: copy.hero.eyebrow },
              ]}
              label={common.crumbs.label}
            />
            <Split
              media={
                <Bleed
                  alt={copy.hero.alt}
                  dark
                  image={companyImage("s/campus")}
                  priority
                />
              }
            >
              <p className="ov-eyebrow mb-[20px] text-ov-gold-2">
                {copy.hero.eyebrow}
              </p>
              <h1 className="ov-h1 text-[clamp(40px,4.4vw,66px)]">
                {copy.hero.title}
              </h1>
              <p className="ov-lead mt-[20px] max-w-[62ch] text-ov-on-2">
                {copy.hero.lead}
              </p>
              <p className="mt-[16px] max-w-[62ch]">{copy.hero.text}</p>
            </Split>
          </div>
        </section>

        <Band tone="white">
          <SectionHead
            eyebrow={copy.numbers.eyebrow}
            title={copy.numbers.title}
          />
          <Figures items={copy.numbers.items} />
        </Band>

        <Band>
          <Split
            media={
              <Bleed
                alt={copy.abroad.alt}
                image={companyImage("s/house-model-c")}
              />
            }
            reverse
          >
            <SplitText {...copy.abroad} />
          </Split>
        </Band>

        <Band tone="white">
          <SectionHead
            action={
              <ArrowLink href={routes.solutions}>
                {copy.solutions.link}
              </ArrowLink>
            }
            eyebrow={copy.solutions.eyebrow}
            title={copy.solutions.title}
          />
          <InfoCards
            cards={copy.solutions.cards.map((card, index) => ({
              ...card,
              imageAlt: card.alt,
              href: solutionLinks[index]?.href,
              image: solutionLinks[index]?.image,
            }))}
          />
        </Band>

        <Band>
          <SectionHead
            eyebrow={copy.awards.eyebrow}
            title={copy.awards.title}
          />
          <Figures items={copy.awards.items} />
        </Band>

        <CompanyContactBand
          common={common}
          copy={copy.contact}
          href={`${routes.contact}#inquiry`}
        />
      </div>
    </SiteShell>
  );
}
