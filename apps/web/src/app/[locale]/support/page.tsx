import { CompanyContactBand } from "@/components/orvibo/company/CompanyContactBand";
import {
  ChatIcon,
  MailIcon,
  PhoneAppIcon,
} from "@/components/orvibo/company/icons";
import {
  Band,
  Faq,
  InfoCards,
  TextLink,
} from "@/components/orvibo/company/parts";
import { SiteShell } from "@/components/orvibo/layout";
import { PageHero } from "@/components/orvibo/sections/site/PageHero";
import { SectionHead } from "@/components/orvibo/sections/site/SectionHead";
import { ButtonLink } from "@/components/orvibo/ui/siteButton";
import { ORVIBO_CONTACT } from "@/lib/orvibo/company/contact";
import { getCompanyCopy } from "@/lib/orvibo/company/copy";
import {
  type CompanyPageProps,
  companyMetadata,
} from "@/lib/orvibo/company/page";
import { orviboRoutes } from "@/lib/orvibo/routes";
import { notFound } from "next/navigation";
import { isLocale } from "../dictionaries";

export const generateMetadata = companyMetadata("support", "/support");

/** Support, after global.orvibo.com/support: the app, service routes and common questions. */
export default async function SupportPage({ params }: CompanyPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = getCompanyCopy(locale, "support");
  const common = getCompanyCopy(locale, "common");
  const base = `/${locale}`;
  const routes = orviboRoutes(base);
  const request = `${routes.contact}#inquiry`;
  const icon = "size-[24px]";
  const [app, service, partners] = copy.cards;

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

        <Band className="pt-0">
          <InfoCards
            cards={[
              {
                id: "app",
                icon: <PhoneAppIcon className={icon} />,
                title: app?.title ?? "",
                text: app?.text,
                footer: (
                  <>
                    <ButtonLink
                      href={ORVIBO_CONTACT.appStore}
                      rel="noopener"
                      size="sm"
                      target="_blank"
                    >
                      {app?.buttons[0]}
                    </ButtonLink>
                    <ButtonLink
                      href={ORVIBO_CONTACT.googlePlay}
                      rel="noopener"
                      size="sm"
                      target="_blank"
                      variant="line"
                    >
                      {app?.buttons[1]}
                    </ButtonLink>
                  </>
                ),
              },
              {
                icon: <ChatIcon className={icon} />,
                title: service?.title ?? "",
                text: service?.text,
                footer: (
                  <>
                    <ButtonLink href={request} size="sm">
                      {service?.buttons[0]}
                    </ButtonLink>
                    <TextLink href={`mailto:${ORVIBO_CONTACT.support}`}>
                      {ORVIBO_CONTACT.support}
                    </TextLink>
                  </>
                ),
              },
              {
                icon: <MailIcon className={icon} />,
                title: partners?.title ?? "",
                text: partners?.text,
                footer: (
                  <ButtonLink
                    href={`mailto:${ORVIBO_CONTACT.support}`}
                    size="sm"
                    variant="line"
                  >
                    {ORVIBO_CONTACT.support}
                  </ButtonLink>
                ),
              },
            ]}
          />
        </Band>

        <Band tone="white">
          <SectionHead eyebrow={copy.faq.eyebrow} title={copy.faq.title} />
          <Faq items={copy.faq.items} />
        </Band>

        <CompanyContactBand
          common={common}
          copy={copy.contact}
          href={request}
        />
      </div>
    </SiteShell>
  );
}
