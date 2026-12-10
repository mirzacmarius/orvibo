"use client";

import { cn } from "@v1/ui/utils";
import { useEffect, useRef, useState } from "react";

export interface FamilyChip {
  id: string;
  name: string;
  count: number;
}

/**
 * The sticky row of family chips on Produse. The chip of the family on screen is dark, as on
 * global.orvibo.com/products; on phones the row scrolls sideways to keep that chip in view.
 */
export function FamilyChips({
  label,
  items,
}: {
  label: string;
  items: FamilyChip[];
}) {
  const [current, setCurrent] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const ids = items.map((item) => item.id).join(" ");

  useEffect(() => {
    const sections = ids
      .split(" ")
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    if (sections.length === 0) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      // the line just under the header and this row
      const line =
        (listRef.current?.getBoundingClientRect().bottom ?? 140) + 48;
      let active: string | null = null;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) active = section.id;
      }
      setCurrent(active);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ids]);

  useEffect(() => {
    const list = listRef.current;
    if (!current || !list || list.scrollWidth <= list.clientWidth) return;
    const chip = list.querySelector<HTMLElement>(`[data-chip="${current}"]`);
    if (!chip) return;
    list.scrollTo({
      left: chip.offsetLeft - (list.clientWidth - chip.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [current]);

  return (
    <nav aria-label={label} className="ov-wrap">
      <ul
        className="relative flex gap-[8px] max-[760px]:-mx-[var(--ov-pad)] max-[760px]:overflow-x-auto max-[760px]:px-[var(--ov-pad)] max-[760px]:pb-[4px] max-[760px]:[scrollbar-width:none] min-[761px]:flex-wrap [&::-webkit-scrollbar]:hidden"
        ref={listRef}
      >
        {items.map((item) => {
          const on = item.id === current;
          return (
            <li className="flex-none" data-chip={item.id} key={item.id}>
              <a
                aria-current={on ? "true" : undefined}
                className={cn(
                  "inline-flex h-[40px] items-center gap-[7px] whitespace-nowrap rounded-full border px-[14px] text-[14px] font-medium transition-colors",
                  on
                    ? "border-ov-ink bg-ov-ink text-white"
                    : "border-ov-line-2 bg-ov-card hover:border-ov-ink",
                )}
                href={`#${item.id}`}
              >
                {item.name}
                <small
                  className={cn(
                    "text-[12px]",
                    on ? "text-[rgba(255,255,255,0.65)]" : "text-ov-muted",
                  )}
                >
                  {item.count}
                </small>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
