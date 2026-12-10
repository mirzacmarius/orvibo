import { cn } from "@v1/ui/utils";
import { notFound } from "next/navigation";
import { CompanyContactBand } from "@/components/orvibo/company/CompanyContactBand";
import { VideoPoster } from "@/components/orvibo/company/VideoPoster";
import { Band, Eyebrow } from "@/components/orvibo/company/parts";
import { SiteShell } from "@/components/orvibo/layout";
import { PageHero } from "@/components/orvibo/sections/site/PageHero";
import { SectionHead } from "@/components/orvibo/sections/site/SectionHead";
import { SiteImg } from "@/components/orvibo/sections/site/SiteImg";
import { getCompanyCopy } from "@/lib/orvibo/company/copy";
import { companyImage } from "@/lib/orvibo/company/media";
import {
  type CompanyPageProps,
  companyMetadata,
} from "@/lib/orvibo/company/page";
import {
  PROJECT_IMAGES,
  PROJECT_IMAGE_POSITIONS,
  REFERENCE_IMAGES,
  VIDEO_POSTERS,
} from "@/lib/orvibo/company/projects";
import { orviboRoutes } from "@/lib/orvibo/routes";
import { isLocale } from "../dictionaries";

export const generateMetadata = companyMetadata("projects", "/projects");

/* global's `.gal`, `.gal.two` and `.gal.one`; phones below 761px stack them. */
const GALLERY = {
  1: { box: "", items: ["aspect-[16/10]"] },
  2: {
    box: "grid-cols-1 min-[761px]:aspect-[16/6.6] min-[761px]:grid-cols-2",
    items: ["aspect-[16/10] min-[761px]:aspect-auto"],
  },
  3: {
    box: "grid-cols-2 min-[761px]:aspect-[16/10] min-[761px]:grid-cols-[2fr_1fr] min-[761px]:grid-rows-2",
    items: [
      "col-span-2 aspect-[16/10] min-[761px]:col-span-1 min-[761px]:row-span-2 min-[761px]:aspect-auto",
      "aspect-square min-[761px]:aspect-auto",
    ],
  },
} as const;

/** Projects, after global.orvibo.com/projects: delivered projects, showroom videos and more references. */
export default async function ProjectsPage({ params }: CompanyPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = getCompanyCopy(locale, "projects");
  const common = getCompanyCopy(locale, "common");
  const base = `/${locale}`;
  const routes = orviboRoutes(base);
  const labels = copy.factLabels;
  const [first, second, ...homes] = copy.videos.items;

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
          {copy.cases.map((project) => {
            const images = PROJECT_IMAGES[project.id] ?? [];
            const gallery =
              GALLERY[Math.min(Math.max(images.length, 1), 3) as 1 | 2 | 3];
            return (
              <article
                className="grid scroll-mt-[calc(var(--ov-hdr)+16px)] gap-[clamp(24px,4vw,56px)] border-t border-ov-line py-[clamp(32px,4vw,48px)] min-[1024px]:grid-cols-[1.2fr_0.8fr]"
                id={project.id}
                key={project.id}
              >
                <div className={cn("grid min-w-0 gap-[10px]", gallery.box)}>
                  {images.map((name, index) => (
                    <div
                      className={cn(
                        "min-h-0 overflow-hidden rounded-ov bg-ov-soft",
                        gallery.items[
                          Math.min(index, gallery.items.length - 1)
                        ],
                      )}
                      key={name}
                    >
                      <SiteImg
                        alt={project.alts[index] ?? project.title}
                        image={companyImage(
                          name,
                          PROJECT_IMAGE_POSITIONS[name],
                        )}
                        sizes={
                          index === 0
                            ? "(max-width: 1023px) 100vw, 720px"
                            : "(max-width: 760px) 50vw, 360px"
                        }
                      />
                    </div>
                  ))}
                </div>
                <div className="flex flex-col gap-[14px]">
                  <Eyebrow className="mb-0">{project.eyebrow}</Eyebrow>
                  <h2 className="ov-h3">{project.title}</h2>
                  <p className="text-ov-muted">{project.text}</p>
                  <dl className="mt-[8px] grid grid-cols-[auto_1fr] gap-x-[18px] gap-y-[8px] text-[15px]">
                    {(
                      ["location", "type", "scope", "products"] as const
                    ).flatMap((key) =>
                      project.facts[key]
                        ? [
                            <dt className="text-ov-muted" key={`${key}-t`}>
                              {labels[key]}
                            </dt>,
                            <dd className="m-0 font-semibold" key={`${key}-d`}>
                              {project.facts[key]}
                            </dd>,
                          ]
                        : [],
                    )}
                  </dl>
                  <p className="mt-[4px] text-[13.5px] text-ov-muted">
                    {project.note}
                  </p>
                </div>
              </article>
            );
          })}
        </Band>

        <Band id="showrooms" tone="dark">
          <SectionHead
            eyebrow={copy.videos.eyebrow}
            lead={copy.videos.lead}
            title={copy.videos.title}
            tone="dark"
          />
          <div className="grid grid-cols-1 gap-[clamp(16px,2.4vw,28px)] min-[761px]:grid-cols-2">
            {[first, second].map((video) =>
              video ? (
                <VideoPoster
                  caption={video.caption}
                  id={video.id}
                  image={companyImage(VIDEO_POSTERS[video.id] ?? "s/yt-qatar")}
                  key={video.id}
                  label={video.label}
                  locale={locale}
                  place={video.place}
                  sizes="(max-width: 760px) 100vw, 640px"
                />
              ) : null,
            )}
          </div>
          <h3 className="mb-[clamp(16px,2vw,24px)] mt-[clamp(44px,5vw,72px)] text-[clamp(19px,1.6vw,22px)] font-medium tracking-[-0.01em]">
            {copy.videos.sub}
          </h3>
          <div className="grid grid-cols-1 gap-[clamp(14px,2vw,22px)] min-[761px]:grid-cols-3">
            {homes.map((video) => (
              <VideoPoster
                caption={video.caption}
                id={video.id}
                image={companyImage(VIDEO_POSTERS[video.id] ?? "s/yt-qatar")}
                key={video.id}
                label={video.label}
                locale={locale}
                place={video.place}
                sizes="(max-width: 760px) 100vw, 420px"
                small
              />
            ))}
          </div>
          <p className="mt-[28px] text-[14px] text-ov-on-2">
            {copy.videos.note}
          </p>
        </Band>

        <Band tone="white">
          <SectionHead eyebrow={copy.refs.eyebrow} title={copy.refs.title} />
          <div className="grid grid-cols-2 gap-[12px] min-[1024px]:grid-cols-4">
            {copy.refs.items.map((item, index) => {
              const image = REFERENCE_IMAGES[index];
              return (
                <div
                  className="relative aspect-[4/3] overflow-hidden rounded-[16px] bg-ov-dark text-white"
                  key={`${item.title}-${item.place}`}
                >
                  {image ? (
                    <SiteImg
                      alt={item.title}
                      className="opacity-[0.82]"
                      image={companyImage(image)}
                      sizes="(max-width: 1023px) 50vw, 320px"
                    />
                  ) : null}
                  <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.75),transparent)] p-[14px]">
                    <b className="block text-[15px] font-semibold">
                      {item.title}
                    </b>
                    <span className="text-[13px] text-[#d0d3d6]">
                      {item.place}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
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
