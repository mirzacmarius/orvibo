import { getDictionary } from "@/app/[locale]/dictionaries";
import { CompanyContactBand } from "@/components/orvibo/company/CompanyContactBand";
import {
  Band,
  Bleed,
  DarkTickGrid,
  Features,
  PhotoHero,
  Split,
  SplitText,
  Steps,
  TextColumns,
  TextLink,
} from "@/components/orvibo/company/parts";
import { ProductGrid } from "@/components/orvibo/sections/site/ProductCards";
import { SectionHead } from "@/components/orvibo/sections/site/SectionHead";
import { ButtonLink } from "@/components/orvibo/ui/siteButton";
import { getCompanyCopy } from "@/lib/orvibo/company/copy";
import { companyImage } from "@/lib/orvibo/company/media";
import { pickProducts, productCards } from "@/lib/orvibo/company/products";
import type { Locale } from "@/lib/orvibo/i18n";
import { orviboRoutes } from "@/lib/orvibo/routes";
import { scene } from "@/lib/orvibo/siteMedia";

/** Global's picks for guest rooms, each with the closest product orvibo.ro has today. */
const PRODUCTS = [
  ["mixpad_m2"],
  ["mixpad_7"],
  ["g1_curtain_motor", "curtain_motor"],
  ["ts41_thermostat", "t1c"],
];

/** Solutions › Hotels and serviced apartments, after global.orvibo.com/solutions/hospitality. */
export async function HospitalitySolution({ locale }: { locale: Locale }) {
  const copy = getCompanyCopy(locale, "hospitality");
  const common = getCompanyCopy(locale, "common");
  const dict = await getDictionary(locale);
  const routes = orviboRoutes(`/${locale}`);
  const inquiry = `${routes.contact}#inquiry`;
  const project = `${routes.projects}#trembesi`;

  return (
    <>
      <PhotoHero
        actions={
          <>
            <ButtonLink href={inquiry} variant="light">
              {copy.hero.buttons[0]}
            </ButtonLink>
            <ButtonLink href={project} variant="lineLight">
              {copy.hero.buttons[1]}
            </ButtonLink>
          </>
        }
        eyebrow={copy.hero.eyebrow}
        image={scene("hotel-room")}
        lead={copy.hero.lead}
        phoneImage={companyImage("s/hotel-room-m")}
        title={copy.hero.title}
      />

      <Band tone="white">
        <SectionHead
          eyebrow={copy.types.eyebrow}
          layout="center"
          title={copy.types.title}
        />
        <TextColumns items={copy.types.items} />
      </Band>

      <Band>
        <SectionHead
          eyebrow={copy.room.eyebrow}
          layout="center"
          title={copy.room.title}
        />
        <Features items={copy.room.items} />
      </Band>

      <Band tone="dark">
        <Split media={<DarkTickGrid items={copy.develop.items} />}>
          <SplitText
            dark
            eyebrow={copy.develop.eyebrow}
            lead={copy.develop.lead}
            title={copy.develop.title}
          >
            <div className="mt-[24px] flex flex-wrap gap-[12px]">
              <ButtonLink href={inquiry} variant="light">
                {copy.develop.cta}
              </ButtonLink>
            </div>
          </SplitText>
        </Split>
      </Band>

      <Band tone="white">
        <SectionHead
          eyebrow={copy.steps.eyebrow}
          layout="center"
          title={copy.steps.title}
        />
        <Steps items={copy.steps.items} />
      </Band>

      <Band>
        <Split
          media={
            <Bleed
              alt={copy.project.title}
              image={companyImage("cases/caso-trembesi-1")}
            />
          }
          reverse
        >
          <SplitText
            eyebrow={copy.project.eyebrow}
            lead={copy.project.lead}
            text={copy.project.text}
            title={copy.project.title}
          />
          <TextLink className="mt-[24px]" href={project}>
            {copy.project.link}
          </TextLink>
        </Split>
      </Band>

      <Band tone="white">
        <SectionHead
          eyebrow={copy.products.eyebrow}
          layout="center"
          title={copy.products.title}
        />
        <ProductGrid
          detailsLabel={common.productDetails}
          inquiryHref={inquiry}
          inquiryLabel={common.productInquiry}
          products={productCards(dict, locale, routes, pickProducts(PRODUCTS))}
        />
      </Band>

      <CompanyContactBand common={common} copy={copy.contact} href={inquiry} />
    </>
  );
}
