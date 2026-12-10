"use client";

import { cn } from "@v1/ui/utils";
import { useOrviboVideo } from "../../OrviboVideoProvider";
import { PlayIcon } from "../../ui/icons";
import { type SiteButtonVariant, siteButton } from "../../ui/siteButton";

/** A pill button that plays a film in the site's video overlay. */
export function FilmButton({
  src,
  label,
  variant = "lineLight",
  className,
}: {
  src: string;
  label: string;
  variant?: SiteButtonVariant;
  className?: string;
}) {
  const { openVideo } = useOrviboVideo();
  return (
    <button
      className={cn(siteButton(variant), className)}
      onClick={() => openVideo(src)}
      type="button"
    >
      <PlayIcon className="h-[14px] w-[14px]" />
      {label}
    </button>
  );
}
