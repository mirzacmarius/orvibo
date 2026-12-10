import NextLink from "next/link";
import type { SiteImage } from "@/lib/orvibo/siteMedia";
import { SiteImg } from "./SiteImg";
import { ArrowIcon } from "../../ui/icons";

export interface ImageCard {
  href: string;
  tag: string;
  title: string;
  more: string;
  image: SiteImage;
}

/** Tall photograph cards with a tag, a title and a "see more" line (solutions on the home page). */
export function ImageCards({
  cards,
  label,
}: {
  cards: ImageCard[];
  label: string;
}) {
  return (
    <section aria-label={label} className="bg-white py-[clamp(64px,8vw,112px)]">
      <ul className="ov-wrap grid gap-[clamp(12px,1.6vw,20px)] min-[761px]:grid-cols-3">
        {cards.map((card) => (
          <li key={card.href}>
            <NextLink
              className="group relative isolate block aspect-[4/5] overflow-hidden rounded-[14px] bg-[#1a1c1f] text-white max-[760px]:aspect-[4/3]"
              href={card.href}
            >
              <SiteImg
                alt=""
                className="absolute inset-0 transition-transform duration-700 ease-ov group-hover:scale-[1.04]"
                image={card.image}
                sizes="(max-width: 760px) 100vw, 420px"
              />
              <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_38%,rgba(0,0,0,0.74)_100%)]" />
              <span className="absolute inset-x-0 bottom-0 z-[1] flex flex-col gap-[8px] p-[clamp(20px,2.2vw,30px)]">
                <span className="text-[12.5px] uppercase leading-[1.4] tracking-[0.14em] text-[rgba(255,255,255,0.72)]">
                  {card.tag}
                </span>
                <b className="text-[clamp(20px,1.7vw,25px)] font-semibold leading-[1.25]">
                  {card.title}
                </b>
                <span className="mt-[6px] inline-flex items-center gap-[8px] text-[15px]">
                  {card.more}
                  <ArrowIcon className="h-[16px] w-[16px] transition-transform duration-300 ease-ov group-hover:translate-x-[4px]" />
                </span>
              </span>
            </NextLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
