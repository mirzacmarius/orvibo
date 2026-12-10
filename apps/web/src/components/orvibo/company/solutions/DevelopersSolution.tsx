import { CompanyContactBand } from "@/components/orvibo/company/CompanyContactBand";
import {
  type PlannerDevice,
  UnitPlanner,
} from "@/components/orvibo/company/UnitPlanner";
import {
  Band,
  CaseCards,
  DeviceTiers,
  PhotoHero,
  Steps,
} from "@/components/orvibo/company/parts";
import { SectionHead } from "@/components/orvibo/sections/site/SectionHead";
import { ArrowLink, ButtonLink } from "@/components/orvibo/ui/siteButton";
import { ORVIBO_CONTACT } from "@/lib/orvibo/company/contact";
import { getCompanyCopy } from "@/lib/orvibo/company/copy";
import { companyImage } from "@/lib/orvibo/company/media";
import { productOrFamilyHref } from "@/lib/orvibo/company/products";
import { projectCards } from "@/lib/orvibo/company/projects";
import type { Locale } from "@/lib/orvibo/i18n";
import { orviboRoutes } from "@/lib/orvibo/routes";
import { scene } from "@/lib/orvibo/siteMedia";

/** Picture of each planner device (global.orvibo.com's product thumbnails). */
const DEVICE_IMAGES: Record<PlannerDevice, string> = {
  c1: "/site/c/p/lock-c1-s.webp",
  v5: "/site/c/p/lock-v5-s.webp",
  mp7: "/site/c/p/mixpad7-s.webp",
  mp10: "/site/c/p/mixpad10-s.webp",
  mp4: "/site/c/p/mixpad4-s.webp",
  tp: "/site/c/p/touchpro-s.webp",
  ms: "/site/c/p/mixswitch-scene-s.webp",
  g1: "/site/c/p/g1-motor-s.webp",
  smoke: "/site/c/p/sensor-smoke-s.webp",
  leak: "/site/c/p/sensor-water-s.webp",
  door: "/site/c/p/sensor-door-s.webp",
};

/** orvibo.ro slug of each device (global-only ones link to their family until built). */
const DEVICE_SLUGS: Record<PlannerDevice, [string, string?]> = {
  c1: ["c1", "locks"],
  v5: ["v5"],
  mp7: ["mixpad_7"],
  mp10: ["mixpad_7_ultra"],
  mp4: ["mixpad_m2"],
  tp: ["touch_pro", "switches"],
  ms: ["mixpad_switch"],
  g1: ["g1_curtain_motor", "shading"],
  smoke: ["photoelectric_alarm"],
  leak: ["water_alarm"],
  door: ["doorsensor"],
};

/** The devices pictured on each package, as on global.orvibo.com. */
const TIER_DEVICES: PlannerDevice[][] = [
  ["c1"],
  ["c1", "mp7", "tp", "g1"],
  ["v5", "mp10", "ms", "g1", "smoke"],
];
const COVER: Partial<Record<PlannerDevice, string>> = {
  tp: "62% 50%",
  ms: "48% 45%",
};

/** Solutions › Apartments and developments, after global.orvibo.com/solutions/developers. */
export function DevelopersSolution({ locale }: { locale: Locale }) {
  const copy = getCompanyCopy(locale, "developers");
  const common = getCompanyCopy(locale, "common");
  const projects = getCompanyCopy(locale, "projects");
  const routes = orviboRoutes(`/${locale}`);
  const inquiry = `${routes.contact}#inquiry`;
  const planner = copy.planner;
  const links = Object.fromEntries(
    Object.entries(DEVICE_SLUGS).map(([key, [slug, family]]) => [
      key,
      productOrFamilyHref(routes, slug, family),
    ]),
  ) as Record<PlannerDevice, string>;

  return (
    <>
      <PhotoHero
        actions={
          <>
            <ButtonLink href={inquiry} variant="light">
              {copy.hero.buttons[0]}
            </ButtonLink>
            <ButtonLink href={`${routes.projects}#velaris`} variant="lineLight">
              {copy.hero.buttons[1]}
            </ButtonLink>
          </>
        }
        caption={copy.hero.caption}
        eyebrow={copy.hero.eyebrow}
        image={scene("dev-tower")}
        lead={copy.hero.lead}
        phoneImage={companyImage("s/dev-tower-m")}
        title={copy.hero.title}
      />

      <Band tone="white">
        <SectionHead
          eyebrow={copy.packages.eyebrow}
          layout="center"
          lead={copy.packages.lead}
          title={copy.packages.title}
        />
        <DeviceTiers
          tiers={copy.packages.tiers.map((tier, index) => ({
            ...tier,
            devices: (TIER_DEVICES[index] ?? []).map((key) => ({
              src: DEVICE_IMAGES[key],
              alt: planner.products[key],
              position: COVER[key],
            })),
          }))}
        />
        <p className="mt-[24px] text-[14px] text-ov-muted">
          {copy.packages.note}
        </p>
        <UnitPlanner
          copy={planner}
          images={DEVICE_IMAGES}
          links={links}
          locale={locale}
          to={ORVIBO_CONTACT.sales}
        />
      </Band>

      <Band>
        <SectionHead
          eyebrow={copy.steps.eyebrow}
          layout="center"
          title={copy.steps.title}
        />
        <Steps items={copy.steps.items} />
      </Band>

      <Band tone="white">
        <SectionHead
          action={
            <ArrowLink href={routes.projects}>{copy.projects.link}</ArrowLink>
          }
          eyebrow={copy.projects.eyebrow}
          layout="center"
          title={copy.projects.title}
        />
        <CaseCards
          cases={projectCards(
            projects,
            ["harmony", "picity", "velaris"],
            routes.projects,
          )}
        />
      </Band>

      <CompanyContactBand common={common} copy={copy.contact} href={inquiry} />
    </>
  );
}
