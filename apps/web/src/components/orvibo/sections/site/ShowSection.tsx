import { cn } from "@v1/ui/utils";
import type { ReactNode } from "react";
import type { SiteImage } from "@/lib/orvibo/siteMedia";
import { SiteImg } from "./SiteImg";

interface ShowSectionProps {
  title: string;
  lead: string;
  actions: ReactNode;
  image: SiteImage;
  imageAlt: string;
  tone?: "mist" | "white";
  id?: string;
}

/** A product line on the home page: centred name and one line, the picture across the page. */
export function ShowSection({
  title,
  lead,
  actions,
  image,
  imageAlt,
  tone = "mist",
  id,
}: ShowSectionProps) {
  return (
    <section
      aria-label={title}
      className={cn(
        "overflow-hidden pt-[clamp(64px,8vw,112px)] text-center",
        tone === "mist" ? "bg-ov-mist" : "bg-white",
      )}
      id={id}
    >
      <div className="ov-wrap">
        <div className="mx-auto max-w-[780px]">
          <h2 className="ov-h2 text-[clamp(32px,3.5vw,52px)]">{title}</h2>
          <p className="ov-lead mx-auto mt-[14px] max-w-[44ch] text-ov-muted">
            {lead}
          </p>
          <div className="mt-[26px] flex flex-wrap justify-center gap-[12px]">
            {actions}
          </div>
        </div>
        <div className="mt-[clamp(40px,5vw,64px)] aspect-[16/7] overflow-hidden rounded-t-[14px] bg-[#e4e3e0] max-[760px]:mx-[calc(-1*var(--ov-pad))] max-[760px]:aspect-[4/3] max-[760px]:rounded-none">
          <SiteImg
            alt={imageAlt}
            image={image}
            sizes="(max-width: 760px) 150vw, 1280px"
          />
        </div>
      </div>
    </section>
  );
}
