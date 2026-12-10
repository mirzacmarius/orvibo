import { cn } from "@v1/ui/utils";
import type { ReactNode } from "react";
import type { SiteImage } from "@/lib/orvibo/siteMedia";
import { SiteImg } from "./SiteImg";

interface CineSectionProps {
  title: string;
  lead: string;
  actions: ReactNode;
  image: SiteImage;
  imageAlt?: string;
  /** `center`: text in the middle of the picture; `side`: on its left. */
  align?: "center" | "side";
}

/** A full-width photograph with its words on it. */
export function CineSection({
  title,
  lead,
  actions,
  image,
  imageAlt = "",
  align = "center",
}: CineSectionProps) {
  const side = align === "side";
  return (
    <section
      aria-label={title}
      className={cn(
        "relative flex min-h-[min(92vh,860px)] items-center overflow-hidden bg-ov-dark text-white max-[760px]:min-h-[78vh]",
        side ? "justify-start text-left" : "justify-center text-center",
      )}
    >
      <div className="absolute inset-0">
        <SiteImg alt={imageAlt} image={image} />
        <div
          className={cn(
            "absolute inset-0",
            side
              ? "bg-[linear-gradient(90deg,rgba(0,0,0,0.62)_0%,rgba(0,0,0,0.3)_42%,rgba(0,0,0,0)_70%)] max-[760px]:bg-[linear-gradient(180deg,rgba(0,0,0,0.55),rgba(0,0,0,0.2)_60%,rgba(0,0,0,0.45))]"
              : "bg-[linear-gradient(180deg,rgba(0,0,0,0.5)_0%,rgba(0,0,0,0.18)_48%,rgba(0,0,0,0.55)_100%)]",
          )}
        />
      </div>
      <div
        className={cn(
          "ov-wrap relative z-[1] flex flex-col py-[72px]",
          side ? "items-start" : "items-center",
        )}
      >
        <h2 className={cn("ov-h2", side ? "max-w-[16ch]" : "max-w-[20ch]")}>
          {title}
        </h2>
        <p
          className={cn(
            "ov-lead mt-[14px] text-[rgba(255,255,255,0.84)]",
            side ? "max-w-[34ch]" : "max-w-[46ch]",
          )}
        >
          {lead}
        </p>
        <div
          className={cn(
            "mt-[28px] flex flex-wrap gap-[12px]",
            !side && "justify-center",
          )}
        >
          {actions}
        </div>
      </div>
    </section>
  );
}
