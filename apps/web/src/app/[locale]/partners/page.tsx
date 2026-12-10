import { ContactWays } from "@/components/orvibo/company/ContactWays";
import { InquiryForm } from "@/components/orvibo/company/InquiryForm";
import { PartnerApplyLink } from "@/components/orvibo/company/PartnerApplyLink";
import {
  CompareTable,
  LevelCards,
  Pillars,
  StatsBand,
} from "@/components/orvibo/company/partners";
import {
  Band,
  Faq,
  InfoCards,
  PhotoHero,
  Steps,
  TextLink,
  WhatsAppButton,
} from "@/components/orvibo/company/parts";
import { SiteShell } from "@/components/orvibo/layout";
import { SectionHead } from "@/components/orvibo/sections/site/SectionHead";
import { siteButton } from "@/components/orvibo/ui/siteButton";
import { ORVIBO_CONTACT, whatsappLink } from "@/lib/orvibo/company/contact";
import { getCompanyCopy } from "@/lib/orvibo/company/copy";
import { companyImage } from "@/lib/orvibo/company/media";
import {
  type CompanyPageProps,
  companyMetadata,
} from "@/lib/orvibo/company/page";
import { orviboRoutes } from "@/lib/orvibo/routes";
import { SITE_URL } from "@/lib/orvibo/site";
import { scene } from "@/lib/orvibo/siteMedia";
import { notFound } from "next/navigation";
import { isLocale } from "../dictionaries";

export const generateMetadata = companyMetadata("partners", "/partners");

/** Pictures of "Who we work with", in the order of `audiences.cards`. */
const AUDIENCE_IMAGES = [
  companyImage("s/mixpad-system"),
  companyImage("s/house-model-c"),
  companyImage("s/yt-qatar"),
];

/** The form's "I am a" option each audience card picks (1 Distributor, 2 Installer / Integrator). */
const AUDIENCE_TYPES = [1, 2, undefined];

/** Become a partner, after global.orvibo.com/partners: levels, comparison, support and the application. */
export default async function PartnersPage({ params }: CompanyPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = getCompanyCopy(locale, "partners");
  const common = getCompanyCopy(locale, "common");
  const contact = getCompanyCopy(locale, "contact");
  const base = `/${locale}`;
  const routes = orviboRoutes(base);

  return (
    <SiteShell base={base} header="overlay">
      <div className="ov-page">
        <PhotoHero
          actions={
            <>
              <PartnerApplyLink className={siteButton("light")}>
                {copy.hero.cta}
              </PartnerApplyLink>
              <WhatsAppButton
                dark
                href={whatsappLink(copy.whatsappHello)}
                label={common.whatsapp}
              />
            </>
          }
          alt={copy.hero.alt}
          eyebrow={copy.hero.eyebrow}
          image={scene("panels-wall")}
          lead={copy.hero.lead}
          tall
          title={copy.hero.title}
        />

        <StatsBand items={copy.stats} />

        <Band className="scroll-mt-[var(--ov-hdr)]" id="levels" tone="white">
          <SectionHead
            eyebrow={copy.levels.eyebrow}
            lead={copy.levels.lead}
            title={copy.levels.title}
          />
          <LevelCards levels={copy.levels} />
        </Band>

        <Band>
          <SectionHead
            eyebrow={copy.compare.eyebrow}
            title={copy.compare.title}
          />
          <CompareTable copy={copy.compare} />
        </Band>

        <Band tone="dark">
          <SectionHead
            eyebrow={copy.support.eyebrow}
            title={copy.support.title}
            tone="dark"
          />
          <Pillars items={copy.support.items} />
        </Band>

        <Band tone="white">
          <SectionHead
            eyebrow={copy.audiences.eyebrow}
            title={copy.audiences.title}
          />
          <InfoCards
            cards={copy.audiences.cards.map((card, index) => {
              const [first, second] = card.links;
              const apply = second ?? first;
              return {
                id: card.id,
                image: AUDIENCE_IMAGES[index],
                imageAlt: card.alt,
                title: card.title,
                text: card.text,
                footer: (
                  <>
                    {second ? (
                      <TextLink href={`${routes.projects}#showrooms`}>
                        {first}
                      </TextLink>
                    ) : null}
                    <PartnerApplyLink
                      className="inline-flex items-center gap-[8px] border-b border-current pb-[3px] text-[15px] font-medium"
                      type={AUDIENCE_TYPES[index]}
                    >
                      {apply}
                    </PartnerApplyLink>
                  </>
                ),
              };
            })}
          />
        </Band>

        <Band>
          <SectionHead eyebrow={copy.steps.eyebrow} title={copy.steps.title} />
          <Steps items={copy.steps.items} />
        </Band>

        <Band tone="white">
          <SectionHead eyebrow={copy.faq.eyebrow} title={copy.faq.title} />
          <Faq items={copy.faq.items} />
        </Band>

        <Band className="scroll-mt-[var(--ov-hdr)]" id="apply" tone="dark">
          <div className="grid items-start gap-[clamp(32px,5vw,80px)] min-[1024px]:grid-cols-[0.9fr_1.1fr]">
            <ContactWays
              copy={{ ...copy.apply, ways: contact.inquiry.ways }}
              dark
            />
            <InquiryForm
              copy={common.form}
              extra={copy.level}
              page={`${SITE_URL.replace("https://", "")}${routes.partners}`}
              privacyHref={routes.privacy}
              to={ORVIBO_CONTACT.sales}
            />
          </div>
        </Band>
      </div>
    </SiteShell>
  );
}
