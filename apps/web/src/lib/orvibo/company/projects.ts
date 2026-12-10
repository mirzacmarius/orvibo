import type { CaseCard } from "@/components/orvibo/company/parts";
import type { CompanyCopy } from "./copy";
import { type CompanyImageName, companyImage } from "./media";

type ProjectsCopy = CompanyCopy<"projects">;
export type ProjectId = ProjectsCopy["cases"][number]["id"];

/** Photographs of each project on Projects, the first one also on its card. */
export const PROJECT_IMAGES: Record<string, CompanyImageName[]> = {
  harmony: ["cases/caso-harmony-1", "cases/caso-harmony-2"],
  picity: ["cases/caso-picity-1", "cases/caso-picity-2", "cases/caso-picity-3"],
  trembesi: ["cases/caso-trembesi-1", "cases/caso-trembesi-2"],
  velaris: ["cases/caso-velaris-1"],
  hyde: ["cases/caso-hyde-1", "cases/caso-hyde-2", "cases/caso-hyde-3"],
  marston: [
    "cases/caso-marston-1",
    "cases/caso-marston-2",
    "cases/caso-marston-3",
  ],
  guomao: ["cases/caso-guomao-1"],
  gemdale: ["cases/caso-gemdale-1"],
};

/** Where a photograph is cropped (global's `object-position`). */
export const PROJECT_IMAGE_POSITIONS: Partial<
  Record<CompanyImageName, string>
> = {
  "cases/caso-picity-2": "50% 75%",
  "cases/caso-picity-3": "75% 50%",
  "cases/caso-hyde-2": "24% 50%",
  "cases/caso-marston-3": "17% 50%",
};

/** "Other projects with ORVIBO", in the order of `refs.items`. */
export const REFERENCE_IMAGES: CompanyImageName[] = [
  "cases/ref-riyadh-mughni",
  "cases/ref-riyadh-apartments",
  "cases/ref-muscat-villas",
  "cases/ref-hanoi-lowrise",
  "cases/ref-mexico-residence",
  "cases/ref-batumi-apartments",
  "cases/ref-ulaanbaatar-residences",
  "cases/ref-kyrenia-resort",
];

/** Posters of the showroom videos, by YouTube id. */
export const VIDEO_POSTERS: Record<string, CompanyImageName> = {
  Wm1DDBC24JM: "s/yt-qatar",
  nwd7PPMcE6g: "s/yt-abudhabi",
  "0PIq1W7nWoM": "s/yt-my-house",
  LFRuYWNN2E4: "s/yt-my-condo",
  ikd_bHB_OCk: "s/yt-my-tour",
};

/** Cards for some projects (Developers' "Developments with ORVIBO"), linking to Projects. */
export function projectCards(
  copy: ProjectsCopy,
  ids: string[],
  projectsHref: string,
): CaseCard[] {
  return ids.flatMap((id) => {
    const project = copy.cases.find((item) => item.id === id);
    const image = PROJECT_IMAGES[id]?.[0];
    if (!project || !image) return [];
    return [
      {
        href: `${projectsHref}#${id}`,
        image: companyImage(image),
        location: project.facts.location,
        title: project.title,
        type: project.facts.type,
        stat: project.facts.scope || undefined,
        products: project.facts.products.split(", "),
      },
    ];
  });
}
