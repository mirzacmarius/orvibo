"use client";

import { cn } from "@v1/ui/utils";
import { useEffect, useRef, useState } from "react";
import { SiteImg } from "@/components/orvibo/sections/site/SiteImg";
import type { SiteImage } from "@/lib/orvibo/siteMedia";
import { AlertIcon, KeyIcon, PowerIcon, SceneIcon } from "./icons";

const ICONS = [PowerIcon, AlertIcon, KeyIcon, SceneIcon];

export interface DayStep {
  time: string;
  title: string;
  items: string[];
  image: SiteImage;
}

/**
 * "What one system does in a day" (global.orvibo.com's `.journey`): times on
 * a dotted line down the middle, pictures and words taking turns left and
 * right. The line fills in gold as the page scrolls, and the time of each
 * step darkens once the step reaches the middle of the screen.
 */
export function DayJourney({ steps }: { steps: DayStep[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);
  const [reached, setReached] = useState(-1);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = list.getBoundingClientRect();
      const middle = window.innerHeight * 0.6;
      setProgress(Math.min(1, Math.max(0, (middle - box.top) / box.height)));
      let last = -1;
      list.querySelectorAll<HTMLElement>("[data-step]").forEach((step, i) => {
        const r = step.getBoundingClientRect();
        if (r.top + r.height / 2 < middle) last = i;
      });
      setReached(last);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ol
      className="relative flex flex-col gap-[clamp(44px,6vw,96px)] py-[6px]"
      ref={ref}
    >
      <li
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 -ml-[0.5px] w-px bg-[repeating-linear-gradient(to_bottom,#cfc9bd_0_5px,transparent_5px_11px)] max-[760px]:left-[11px] max-[760px]:ml-0"
      />
      <li
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 -ml-[1px] w-[2px] origin-top bg-ov-gold max-[760px]:left-[11px] max-[760px]:ml-0"
        style={{ transform: `scaleY(${progress})` }}
      />
      {steps.map((step, index) => {
        const Icon = ICONS[index % ICONS.length] ?? SceneIcon;
        const even = index % 2 === 1;
        const on = index <= reached;
        return (
          <li
            className="relative grid grid-cols-[1fr_128px_1fr] items-center max-[760px]:flex max-[760px]:flex-col max-[760px]:items-stretch max-[760px]:gap-[16px] max-[760px]:pl-[40px]"
            data-step=""
            key={step.time}
          >
            <p className="z-[1] col-start-2 row-start-1 justify-self-center max-[760px]:relative max-[760px]:self-start">
              <span
                aria-hidden="true"
                className="absolute left-[-34px] top-1/2 -mt-[5.5px] hidden size-[11px] rounded-full border-2 border-ov-gold bg-ov-paper max-[760px]:block"
              />
              <span
                className={cn(
                  "inline-block rounded-full border px-[16px] py-[8px] text-[14.5px] font-medium tabular-nums tracking-[0.06em] transition-colors duration-500 max-[760px]:px-[11px] max-[760px]:py-[5px] max-[760px]:text-[13px]",
                  on
                    ? "border-ov-ink bg-ov-ink text-white"
                    : "border-ov-line-2 bg-ov-paper",
                )}
              >
                {step.time}
              </span>
            </p>
            <div
              className={cn(
                "row-start-1 aspect-[4/3] overflow-hidden rounded-ov bg-ov-soft",
                even ? "col-start-3" : "col-start-1",
              )}
            >
              <SiteImg
                alt=""
                className={cn(
                  "transition-transform duration-1000 ease-ov",
                  on && "scale-[1.03]",
                )}
                image={step.image}
                sizes="(max-width: 760px) 100vw, 580px"
              />
            </div>
            <div
              className={cn(
                "row-start-1 flex max-w-[420px] flex-col gap-[10px] max-[760px]:max-w-none",
                even
                  ? "col-start-1 justify-self-end"
                  : "col-start-3 justify-self-start",
              )}
            >
              <Icon className="size-[24px] text-ov-gold" />
              <h3 className="text-[clamp(24px,2.2vw,32px)] font-[450] leading-[1.18] tracking-[-0.015em]">
                {step.title}
              </h3>
              <ul className="flex flex-col gap-[8px]">
                {step.items.map((item) => (
                  <li
                    className="flex gap-[10px] text-[15.5px] leading-[1.5] text-ov-ink-2"
                    key={item}
                  >
                    <span className="mt-[9px] size-[5px] flex-none rounded-full bg-ov-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
