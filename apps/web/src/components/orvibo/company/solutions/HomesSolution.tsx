import { getDictionary } from "@/app/[locale]/dictionaries";
import { CompanyContactBand } from "@/components/orvibo/company/CompanyContactBand";
import { DayJourney } from "@/components/orvibo/company/DayJourney";
import {
  Band,
  Faq,
  InfoCards,
  PhotoHero,
} from "@/components/orvibo/company/parts";
import { ProductGrid } from "@/components/orvibo/sections/site/ProductCards";
import { SectionHead } from "@/components/orvibo/sections/site/SectionHead";
import { ArrowLink, ButtonLink } from "@/components/orvibo/ui/siteButton";
import { getCompanyCopy } from "@/lib/orvibo/company/copy";
import { companyImage } from "@/lib/orvibo/company/media";
import { pickProducts, productCards } from "@/lib/orvibo/company/products";
import type { Locale } from "@/lib/orvibo/i18n";
import { orviboRoutes } from "@/lib/orvibo/routes";
import { scene } from "@/lib/orvibo/siteMedia";

/** Global's picks for homes, each with the closest product orvibo.ro has today. */
const PRODUCTS = [
  ["mixpad_7"],
  ["touch_pro", "mixpad_switch"],
  ["g1_curtain_motor", "curtain_motor"],
  ["v5"],
];

/** Solutions › Homes and villas, after global.orvibo.com/solutions/homes. */
export async function HomesSolution({ locale }: { locale: Locale }) {
  const copy = getCompanyCopy(locale, "homes");
  const common = getCompanyCopy(locale, "common");
  const dict = await getDictionary(locale);
  const routes = orviboRoutes(`/${locale}`);
  const inquiry = `${routes.contact}#inquiry`;
  const roomImages = [
    scene("living-panel"),
    companyImage("s/panel-bedroom"),
    scene("lock-wall"),
    scene("living-light"),
  ];
  const dayImages = [
    companyImage("s/door-night"),
    companyImage("s/camera-dark"),
    companyImage("s/b-slights"),
    scene("b-mixpad4"),
  ];

  return (
    <>
      <PhotoHero
        actions={
          <>
            <ButtonLink href={inquiry} variant="light">
              {copy.hero.buttons[0]}
            </ButtonLink>
            <ButtonLink href={routes.partners} variant="lineLight">
              {copy.hero.buttons[1]}
            </ButtonLink>
          </>
        }
        eyebrow={copy.hero.eyebrow}
        image={scene("living-panel")}
        lead={copy.hero.lead}
        phoneImage={companyImage("s/living-panel-m")}
        title={copy.hero.title}
      />

      <Band tone="white">
        <SectionHead
          eyebrow={copy.rooms.eyebrow}
          layout="center"
          title={copy.rooms.title}
        />
        <InfoCards
          cards={copy.rooms.items.map((item, index) => ({
            ...item,
            image: roomImages[index],
            imageAlt: item.title,
          }))}
          columns={4}
          titleSize="text-[19px]"
        />
      </Band>

      <Band>
        <SectionHead
          eyebrow={copy.day.eyebrow}
          layout="center"
          lead={copy.day.lead}
          title={copy.day.title}
        />
        <DayJourney
          steps={copy.day.steps.map((step, index) => ({
            ...step,
            image: dayImages[index] ?? scene("living-panel"),
          }))}
        />
      </Band>

      <Band tone="white">
        <SectionHead
          action={
            <ArrowLink href={routes.productList}>
              {copy.products.link}
            </ArrowLink>
          }
          eyebrow={copy.products.eyebrow}
          layout="center"
          title={copy.products.title}
        />
        <ProductGrid
          detailsLabel={common.productDetails}
          inquiryHref={routes.quote}
          inquiryLabel={common.productInquiry}
          products={productCards(dict, locale, routes, pickProducts(PRODUCTS))}
        />
      </Band>

      <Band>
        <SectionHead
          eyebrow={copy.faq.eyebrow}
          layout="center"
          title={copy.faq.title}
        />
        <Faq items={copy.faq.items} />
      </Band>

      <CompanyContactBand common={common} copy={copy.contact} href={inquiry} />
    </>
  );
}
