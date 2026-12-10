import { SiteShell } from "@/components/orvibo/layout";
import { CineSection } from "@/components/orvibo/sections/site/CineSection";
import { ContactBand } from "@/components/orvibo/sections/site/ContactBand";
import { FamilyBento } from "@/components/orvibo/sections/site/FamilyBento";
import { HomeHero } from "@/components/orvibo/sections/site/HomeHero";
import { ImageCards } from "@/components/orvibo/sections/site/ImageCards";
import { SectionHead } from "@/components/orvibo/sections/site/SectionHead";
import { ShowSection } from "@/components/orvibo/sections/site/ShowSection";
import { StatsBand } from "@/components/orvibo/sections/site/StatsBand";
import { ArrowLink, ButtonLink } from "@/components/orvibo/ui/siteButton";
import { allProducts } from "@/lib/orvibo/catalog";
import { orviboRoutes } from "@/lib/orvibo/routes";
import { localeAlternates } from "@/lib/orvibo/site";
import { countBeforeNoun, fill, getSiteCopy } from "@/lib/orvibo/siteCopy";
import { BRAND_FILM, film, scene } from "@/lib/orvibo/siteMedia";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "./dictionaries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = getSiteCopy(locale).home.meta;
  return {
    title: { absolute: copy.title },
    description: copy.description,
    alternates: localeAlternates(locale, ""),
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const copy = getSiteCopy(locale);
  const home = copy.home;
  const base = `/${locale}`;
  const routes = orviboRoutes(base);
  const family = (id: string) => `${routes.productList}#${id}`;
  const slides = home.hero.slides;
  const productCount = allProducts().length;

  return (
    <SiteShell base={base} header="overlay">
      <div className="ov-page">
        <HomeHero
          label={home.hero.label}
          pauseLabel={home.hero.pause}
          playLabel={home.hero.play}
          slides={[
            {
              id: "home",
              ...slides.home,
              cta: { href: routes.productList, label: slides.home.cta },
              film: { src: BRAND_FILM, label: slides.home.film },
              media: { film: film("home") },
              duration: 7800,
            },
            {
              id: "mixpad",
              ...slides.mixpad,
              cta: { href: family("panels"), label: slides.mixpad.cta },
              media: { film: film("mixpad") },
              duration: 5800,
            },
            {
              id: "lighting",
              ...slides.lighting,
              cta: { href: family("lighting"), label: slides.lighting.cta },
              media: { film: film("sopro") },
              duration: 9400,
            },
            {
              id: "hotels",
              ...slides.hotels,
              cta: {
                href: routes.solution("hospitality"),
                label: slides.hotels.cta,
              },
              media: { film: film("hotel") },
              duration: 6600,
            },
            {
              id: "climate",
              ...slides.climate,
              cta: {
                href: routes.product("mixstation"),
                label: slides.climate.cta,
              },
              media: { film: film("mixstation") },
              duration: 5400,
            },
            {
              id: "partners",
              ...slides.partners,
              cta: { href: routes.partners, label: slides.partners.cta },
              media: { image: scene("panels-wall", "72% 55%") },
              duration: 7000,
            },
          ]}
        />

        <StatsBand label={slides.home.eyebrow} stats={home.stats} />

        <ShowSection
          actions={
            <ButtonLink href={family("panels")}>{home.panels.cta}</ButtonLink>
          }
          image={scene("panels-wall")}
          imageAlt={home.panels.title}
          lead={home.panels.lead}
          title={home.panels.title}
        />

        <CineSection
          actions={
            <ButtonLink href={routes.solutions} variant="light">
              {home.solutions.cta}
            </ButtonLink>
          }
          image={scene("b-lakehouse", "50% 60%")}
          lead={home.solutions.lead}
          title={home.solutions.title}
        />

        <ImageCards
          cards={[
            {
              href: routes.solution("homes"),
              tag: copy.solutions.homes.tag,
              title: copy.solutions.homes.card,
              more: copy.solutions.seeSolution,
              image: scene("living-panel", "38% 50%"),
            },
            {
              href: routes.solution("developers"),
              tag: copy.solutions.developments.tag,
              title: copy.solutions.developments.card,
              more: copy.solutions.seeSolution,
              image: scene("dev-tower", "62% 50%"),
            },
            {
              href: routes.solution("hospitality"),
              tag: copy.solutions.hotels.tag,
              title: copy.solutions.hotels.card,
              more: copy.solutions.seeSolution,
              image: scene("hotel-room", "60% 50%"),
            },
          ]}
          label={home.solutions.title}
        />

        <ShowSection
          actions={
            <ButtonLink href={family("switches")}>
              {home.switches.cta}
            </ButtonLink>
          }
          image={scene("b-bach")}
          imageAlt={home.switches.title}
          lead={home.switches.lead}
          title={home.switches.title}
        />

        <ShowSection
          actions={
            <ButtonLink href={family("lighting")}>
              {home.lighting.cta}
            </ButtonLink>
          }
          image={scene("b-skydome", "50% 30%")}
          imageAlt={home.lighting.title}
          lead={home.lighting.lead}
          title={home.lighting.title}
          tone="white"
        />

        <CineSection
          actions={
            <ButtonLink href={family("climate")} variant="light">
              {home.climate.cta}
            </ButtonLink>
          }
          align="side"
          image={{ ...film("mixstation").poster, position: "62% 50%" }}
          lead={home.climate.lead}
          title={home.climate.title}
        />

        <ShowSection
          actions={
            <ButtonLink href={family("locks")}>{home.locks.cta}</ButtonLink>
          }
          image={scene("lock-wall")}
          imageAlt={home.locks.title}
          lead={home.locks.lead}
          title={home.locks.title}
        />

        <section
          aria-labelledby="ov-home-system"
          className="py-[clamp(64px,9vw,120px)]"
        >
          <div className="ov-wrap">
            <SectionHead
              action={
                <ArrowLink href={routes.productList}>
                  {home.system.all}
                </ArrowLink>
              }
              id="ov-home-system"
              layout="center"
              lead={home.system.lead}
              title={home.system.title}
            />
            <FamilyBento
              tiles={[
                {
                  href: family("panels"),
                  title: copy.families.panels.name,
                  text: copy.families.panels.text,
                  image: scene("b-mixpad4", "16% 50%"),
                  size: "big",
                },
                {
                  href: family("switches"),
                  title: copy.families.switches.name,
                  text: copy.families.switches.text,
                  image: scene("b-euler", "70% 50%"),
                },
                {
                  href: family("lighting"),
                  title: copy.families.lighting.name,
                  text: copy.families.lighting.text,
                  image: scene("living-light"),
                },
                {
                  href: family("shading"),
                  title: copy.families.shading.name,
                  text: copy.families.shading.text,
                  image: scene("b-curtain", "50% 35%"),
                },
                {
                  href: family("locks"),
                  title: copy.families.locks.name,
                  text: copy.families.locks.text,
                  image: scene("b-v5", "62% 40%"),
                },
                {
                  href: family("security"),
                  title: copy.families.security.name,
                  text: copy.families.security.text,
                  image: scene("b-s3", "50% 30%"),
                },
                {
                  href: family("climate"),
                  title: copy.families.climate.name,
                  text: copy.families.climate.text,
                  image: { ...film("mixstation").poster, position: "66% 50%" },
                },
                {
                  href: routes.productList,
                  title: fill(home.system.allTile, {
                    count: countBeforeNoun(locale, productCount),
                  }),
                  text: home.system.allTileText,
                  image: scene("system-flat"),
                  size: "wide",
                },
              ]}
            />
          </div>
        </section>

        <section
          aria-labelledby="ov-home-partner"
          className="bg-ov-soft py-[clamp(64px,9vw,120px)]"
        >
          <div className="ov-wrap">
            <SectionHead
              action={
                <ButtonLink href={routes.partners}>
                  {home.partner.cta}
                </ButtonLink>
              }
              className="!mb-0"
              eyebrow={home.partner.eyebrow}
              id="ov-home-partner"
              lead={home.partner.lead}
              title={home.partner.title}
            />
          </div>
        </section>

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
