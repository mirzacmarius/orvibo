"use client";

import { cn } from "@v1/ui/utils";
import Image from "next/image";
import { type ReactNode, useState } from "react";
import { assetUrl } from "@/lib/orvibo/assetUrl";

const W = "/orvibo/products/roundmirror/words";

/** One of the two modes: its name, its line, and its drawing lit (chosen) and unlit. */
interface Mode {
  title: string;
  text: ReactNode;
  on: string;
  off: string;
}

/** Where the title and the switch start: orvibo.com's 9.36rem, or nearer the mirror on screens too narrow for it
 * (1024 to about 1250 px wide, where the page's rem stays 75 px), so the awake line is never cut off. */
const COLUMN = "left-[min(9.36rem,calc(100%-6.2rem))]";

export const ROUNDMIRROR_MODE_DRAWINGS = {
  rest: { on: `${W}/rest_on.webp`, off: `${W}/rest_off.webp` },
  awake: { on: `${W}/awake_on.webp`, off: `${W}/awake_off.webp` },
} as const;

/**
 * orvibo.com's rest/awake switch, as page text: two buttons (orvibo.com drew them, words and all, as one picture per
 * state) that light their own drawing and, awake, light the mirror's screen. The section gets `data-awake`, so the
 * screen (a TextImage in `background`, with `group-data-[awake]:opacity-100`) shows only then.
 */
export function RoundmirrorModes({
  variant,
  background,
  title,
  rest,
  awake,
  className,
}: {
  variant: "desktop" | "phone";
  /** The section's picture, with the mirror's screen on it. */
  background: ReactNode;
  title: ReactNode;
  rest: Omit<Mode, "on" | "off">;
  awake: Omit<Mode, "on" | "off">;
  className?: string;
}) {
  const [isAwake, setIsAwake] = useState(false);
  const desktop = variant === "desktop";
  const modes = [
    {
      ...rest,
      ...ROUNDMIRROR_MODE_DRAWINGS.rest,
      chosen: !isAwake,
      handlePick: () => setIsAwake(false),
    },
    {
      ...awake,
      ...ROUNDMIRROR_MODE_DRAWINGS.awake,
      chosen: isAwake,
      handlePick: () => setIsAwake(true),
    },
  ];

  return (
    <section
      className={cn(
        "group relative isolate overflow-hidden bg-black",
        className,
      )}
      data-awake={isAwake ? "" : undefined}
    >
      {desktop ? (
        background
      ) : (
        <div className="relative isolate h-[7.2rem]">{background}</div>
      )}
      <h2
        className={
          desktop
            ? `absolute top-[3.82rem] ${COLUMN} text-[0.48rem] leading-none font-normal tracking-[0.01rem] whitespace-nowrap text-white`
            : "px-[0.4rem] pt-[0.2rem] text-center text-[0.44rem] leading-[0.6rem] font-normal text-white"
        }
      >
        {title}
      </h2>
      <div
        className={
          desktop
            ? `absolute top-[5.1rem] ${COLUMN} grid w-[5.93rem] grid-cols-[3.31rem_2.62rem]`
            : "grid grid-cols-2 gap-[0.3rem] px-[0.4rem] pt-[0.5rem] pb-[0.8rem]"
        }
      >
        {modes.map((mode) => (
          <button
            key={mode.on}
            type="button"
            aria-pressed={mode.chosen}
            onClick={mode.handlePick}
            className={cn(
              "flex flex-col items-start text-left transition-colors duration-300",
              mode.chosen
                ? "text-white"
                : "text-[#7c7c7c] hover:text-[#a8a8a8]",
            )}
          >
            <span
              className={cn(
                "flex items-center font-normal",
                desktop
                  ? "gap-[0.11rem] text-[0.24rem] leading-[0.24rem]"
                  : "gap-[0.14rem] text-[0.3rem] leading-[0.36rem]",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "shrink-0 rounded-full border-current",
                  desktop
                    ? "size-[0.17rem] border-[0.03rem]"
                    : "size-[0.22rem] border-[0.04rem]",
                )}
              />
              {mode.title}
            </span>
            <span
              className={
                desktop
                  ? "mt-[0.305rem] text-[0.18rem] leading-[0.32rem] font-normal whitespace-nowrap"
                  : "mt-[0.2rem] text-[0.22rem] leading-[0.36rem] font-normal"
              }
            >
              {mode.text}
            </span>
            <span
              className={cn(
                "relative block",
                desktop
                  ? "mt-[0.185rem] h-[1.64rem] w-[1.5rem]"
                  : "mt-[0.3rem] h-[1.97rem] w-[1.8rem]",
              )}
            >
              {/* both drawings stay loaded, so switching never waits for one */}
              <Image
                src={assetUrl(mode.on)}
                alt=""
                width={150}
                height={164}
                unoptimized
                className={cn(
                  "absolute inset-0 size-full transition-opacity duration-300",
                  !mode.chosen && "opacity-0",
                )}
              />
              <Image
                src={assetUrl(mode.off)}
                alt=""
                width={150}
                height={164}
                unoptimized
                className={cn(
                  "absolute inset-0 size-full transition-opacity duration-300",
                  mode.chosen && "opacity-0",
                )}
              />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
