import { ContactWays } from "@/components/orvibo/company/ContactWays";
import { InquiryForm } from "@/components/orvibo/company/InquiryForm";
import { Band, InfoCards, TextLink } from "@/components/orvibo/company/parts";
import { SiteShell } from "@/components/orvibo/layout";
import { PageHero } from "@/components/orvibo/sections/site/PageHero";
import { ORVIBO_CONTACT } from "@/lib/orvibo/company/contact";
import { getCompanyCopy } from "@/lib/orvibo/company/copy";
import {
  type CompanyPageProps,
  companyMetadata,
} from "@/lib/orvibo/company/page";
import { orviboRoutes } from "@/lib/orvibo/routes";
import { SITE_URL } from "@/lib/orvibo/site";
import { notFound } from "next/navigation";
import { isLocale } from "../dictionaries";

export const generateMetadata = companyMetadata("contact", "/contact");

/** Contact, after global.orvibo.com/contact: the inquiry form and ORVIBO's addresses. */
export default async function ContactPage({ params }: CompanyPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = getCompanyCopy(locale, "contact");
  const common = getCompanyCopy(locale, "common");
  const base = `/${locale}`;
  const routes = orviboRoutes(base);

  return (
    <SiteShell base={base}>
      <div className="ov-page">
        <PageHero
          crumbs={[
            { label: common.crumbs.home, href: routes.home },
            { label: copy.hero.eyebrow },
          ]}
          crumbsLabel={common.crumbs.label}
          eyebrow={copy.hero.eyebrow}
          lead={copy.hero.lead}
          title={copy.hero.title}
          className="bg-ov-dark"
          tone="dark"
        />

        <Band id="inquiry" tone="white">
          <div className="grid items-start gap-[clamp(32px,5vw,80px)] min-[1024px]:grid-cols-[0.9fr_1.1fr]">
            <ContactWays copy={copy.inquiry} />
            <InquiryForm
              copy={common.form}
              page={`${SITE_URL.replace("https://", "")}${routes.contact}`}
              privacyHref={routes.privacy}
              to={ORVIBO_CONTACT.sales}
            />
          </div>
        </Band>

        <Band tight>
          <InfoCards
            cards={copy.emails.map((card) => ({
              title: card.title,
              text: card.text,
              footer: (
                <TextLink href={`mailto:${card.email}`}>{card.email}</TextLink>
              ),
            }))}
          />
        </Band>
      </div>
    </SiteShell>
  );
}
