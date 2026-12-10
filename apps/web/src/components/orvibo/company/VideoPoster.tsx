"use client";

import { cn } from "@v1/ui/utils";
import { useEffect, useRef, useState } from "react";
import { SiteImg } from "@/components/orvibo/sections/site/SiteImg";
import type { SiteImage } from "@/lib/orvibo/siteMedia";
import { PlayGlyph } from "./icons";

/**
 * A YouTube video shown as its poster: the privacy-enhanced player
 * (youtube-nocookie.com) loads only after a click, as on
 * global.orvibo.com/projects (`.vid-play`).
 */
export function VideoPoster({
  id,
  image,
  label,
  place,
  caption,
  locale,
  small = false,
  sizes,
}: {
  /** The YouTube video id. */
  id: string;
  image: SiteImage;
  /** Accessible name of the play button. */
  label: string;
  place: string;
  caption: string;
  locale: string;
  /** Smaller play button and caption (global's `.vids.three`). */
  small?: boolean;
  sizes?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (playing) frame.current?.focus();
  }, [playing]);

  const box =
    "relative block aspect-video w-full overflow-hidden rounded-ov bg-black";

  return (
    <figure className="m-0 min-w-0">
      {playing ? (
        // eslint-disable-next-line react/iframe-missing-sandbox -- YouTube's player needs scripts, same-origin storage and popups, so a sandbox would allow everything anyway
        <iframe
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className={cn(box, "border-0")}
          ref={frame}
          referrerPolicy="strict-origin-when-cross-origin"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&hl=${locale}`}
          title={`${place}, ${caption}`}
        />
      ) : (
        <button
          aria-label={label}
          className={cn(
            box,
            "group cursor-pointer border-0 p-0 text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ov-gold-2",
          )}
          onClick={() => setPlaying(true)}
          type="button"
        >
          <SiteImg
            alt=""
            className="opacity-90 transition-[transform,opacity] duration-1000 ease-ov group-hover:scale-[1.03] group-hover:opacity-100"
            image={image}
            sizes={sizes}
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.42)_0%,rgba(0,0,0,0)_40%)]"
          />
          <span
            aria-hidden
            className={cn(
              "absolute bottom-[clamp(14px,2vw,22px)] start-[clamp(14px,2vw,22px)] z-[2] grid place-items-center rounded-full bg-white/[0.92] transition-transform duration-300 ease-ov group-hover:scale-[1.07]",
              small ? "size-[48px]" : "size-[48px] md:size-[60px]",
            )}
          >
            <PlayGlyph
              className={cn(
                "ml-[3px]",
                small ? "size-[18px]" : "size-[18px] md:size-[22px]",
              )}
            />
          </span>
        </button>
      )}
      <figcaption className="mt-[14px] flex flex-wrap items-baseline gap-x-[12px] gap-y-[4px]">
        <b className={cn("font-medium", small ? "text-[16px]" : "text-[18px]")}>
          {place}
        </b>
        <span
          className={cn("text-ov-on-2", small ? "text-[14px]" : "text-[15px]")}
        >
          {caption}
        </span>
      </figcaption>
    </figure>
  );
}
