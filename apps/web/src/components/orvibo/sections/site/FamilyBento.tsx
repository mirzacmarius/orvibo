import { cn } from "@v1/ui/utils";
import NextLink from "next/link";
import type { SiteImage } from "@/lib/orvibo/siteMedia";
import { SiteImg } from "./SiteImg";
import { ArrowIcon } from "../../ui/icons";

export interface BentoTile {
  href: string;
  title: string;
  text: string;
  image: SiteImage;
  /** `big`: two columns and two rows; `wide`: two columns. */
  size?: "big" | "wide";
}

/** Product families as a grid of photographs (global.orvibo.com's bento). */
export function FamilyBento({ tiles }: { tiles: BentoTile[] }) {
  return (
    <ul className="grid auto-rows-[190px] grid-cols-2 gap-[10px] min-[761px]:auto-rows-[clamp(210px,19vw,290px)] min-[761px]:gap-[clamp(10px,1.2vw,16px)] min-[1024px]:grid-cols-4">
      {tiles.map((tile) => (
        <li
          className={cn(
            tile.size === "big" && "col-span-2 min-[761px]:row-span-2",
            tile.size === "wide" && "col-span-2",
          )}
          key={tile.href}
        >
          <NextLink
            className="group relative isolate flex h-full flex-col justify-end gap-[6px] overflow-hidden rounded-[14px] bg-ov-dark p-[14px] text-white min-[761px]:p-[clamp(18px,1.8vw,26px)]"
            href={tile.href}
          >
            <SiteImg
              alt=""
              className="absolute inset-0 -z-[2] transition-transform [transition-duration:1400ms] ease-ov group-hover:scale-[1.05]"
              image={tile.image}
              sizes={
                tile.size
                  ? "(max-width: 1023px) 100vw, 640px"
                  : "(max-width: 1023px) 50vw, 320px"
              }
            />
            <span
              className={cn(
                "absolute inset-0 -z-[1]",
                tile.size === "wide"
                  ? "bg-[linear-gradient(0deg,rgba(8,9,11,0.88)_0%,rgba(8,9,11,0.45)_55%,rgba(8,9,11,0.1)_85%),linear-gradient(90deg,rgba(8,9,11,0.55)_0%,rgba(8,9,11,0)_65%)]"
                  : "bg-[linear-gradient(0deg,rgba(8,9,11,0.84)_0%,rgba(8,9,11,0.25)_52%,rgba(8,9,11,0)_78%)]",
              )}
            />
            <b
              className={cn(
                "inline-flex items-center gap-[10px] font-medium leading-[1.2]",
                tile.size === "big"
                  ? "text-[clamp(18px,2.2vw,34px)] tracking-[-0.02em]"
                  : "text-[16.5px] min-[761px]:text-[clamp(18px,1.45vw,22px)]",
              )}
            >
              {tile.title}
              {tile.size === "wide" ? (
                <ArrowIcon className="h-[18px] w-[18px] transition-transform duration-300 ease-ov group-hover:translate-x-[4px]" />
              ) : null}
            </b>
            <span
              className={cn(
                "max-w-[38ch] text-[13.5px] leading-[1.45] text-[rgba(255,255,255,0.74)] min-[761px]:text-[14.5px]",
                !tile.size && "max-[760px]:hidden",
              )}
            >
              {tile.text}
            </span>
          </NextLink>
        </li>
      ))}
    </ul>
  );
}
