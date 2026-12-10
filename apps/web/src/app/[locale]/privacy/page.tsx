import { notFound } from "next/navigation";
import { SiteShell } from "@/components/orvibo/layout";
import { Crumbs } from "@/components/orvibo/sections/site/PageHero";
import { getCompanyCopy } from "@/lib/orvibo/company/copy";
import {
  type CompanyPageProps,
  companyMetadata,
} from "@/lib/orvibo/company/page";
import { orviboRoutes } from "@/lib/orvibo/routes";
import { isLocale } from "../dictionaries";

export const generateMetadata = companyMetadata("privacy", "/privacy");

/**
 * Privacy notice, laid out like global.orvibo.com/privacy but written for
 * orvibo.ro: its forms open the visitor's email app or WhatsApp and store
 * nothing.
 */
export default async function PrivacyPage({ params }: CompanyPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = getCompanyCopy(locale, "privacy");
  const common = getCompanyCopy(locale, "common");
  const base = `/${locale}`;
  const routes = orviboRoutes(base);

  return (
    <SiteShell base={base}>
      <div className="ov-page">
        <section className="pb-[clamp(64px,9vw,120px)] pt-[clamp(56px,8vw,112px)]">
          <div className="ov-wrap">
            <Crumbs
              className="mb-[22px] text-ov-muted"
              items={[
                { label: common.crumbs.home, href: routes.home },
                { label: copy.title },
              ]}
              label={common.crumbs.label}
            />
            <article className="max-w-[760px]">
              <h1 className="ov-h1">{copy.title}</h1>
              <p className="mt-[16px] text-[14px] text-ov-muted">
                {copy.updated}
              </p>
              {copy.blocks.map((block) =>
                block.h2 ? (
                  <h2
                    className="mb-[12px] mt-[40px] text-[26px] font-medium leading-[1.25] tracking-[-0.015em]"
                    key={block.h2}
                  >
                    {block.h2}
                  </h2>
                ) : (
                  <p className="mb-[12px] text-ov-ink-2" key={block.p}>
                    {block.p}
                  </p>
                ),
              )}
            </article>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
