"use client";

import { cn } from "@v1/ui/utils";
import NextLink from "next/link";
import { useId, useMemo, useState } from "react";
import { siteButton } from "@/components/orvibo/ui/siteButton";
import { mailtoLink } from "@/lib/orvibo/company/contact";
import { type CompanyCopy, fillCopy } from "@/lib/orvibo/company/copy";

type PlannerCopy = CompanyCopy<"developers">["planner"];
export type PlannerDevice = keyof PlannerCopy["products"];

/**
 * Devices per unit for a package (0 Access, 1 Access + control, 2 Smart
 * apartment) and a number of bedrooms `b` (1–4): the same devices as the
 * package cards, as on global.orvibo.com's planner.
 */
function rule(pk: number, b: number): [PlannerDevice, number][] {
  if (pk === 0) return [["c1", 1]];
  if (pk === 1)
    return [
      ["c1", 1],
      ["mp7", 1],
      ["tp", b + 2],
      ["g1", 1],
    ];
  return [
    ["v5", 1],
    ["mp10", 1],
    ["mp4", b],
    ["ms", b + 2],
    ["g1", b + 1],
    ["smoke", 1],
    ["leak", b > 2 ? 2 : 1],
    ["door", b > 2 ? 2 : 1],
  ];
}

/** A count typed in the planner: a whole number from 0 to 99,999. */
function unitCount(value: string): number {
  const whole = Math.floor(Number(value)) || 0;
  return Math.max(0, Math.min(99_999, whole));
}

/**
 * "Get a first device list" on Developers: choose a package and the number of
 * units of each type, see the devices for the whole project, and send the
 * list by email.
 */
export function UnitPlanner({
  copy,
  locale,
  links,
  images,
  to,
}: {
  copy: PlannerCopy;
  locale: string;
  /** Product page (or family) of each device. */
  links: Record<PlannerDevice, string>;
  images: Record<PlannerDevice, string>;
  to: string;
}) {
  const id = useId();
  const [pk, setPk] = useState(1);
  const [units, setUnits] = useState(["", "", "", ""]);
  const number = useMemo(() => new Intl.NumberFormat(locale), [locale]);

  const rows = units
    .map((value, index) => ({
      b: index + 1,
      n: unitCount(value),
      type: copy.types[index] ?? "",
    }))
    .filter((row) => row.n > 0);
  const total = rows.reduce((sum, row) => sum + row.n, 0);
  const devices = new Map<PlannerDevice, { total: number; per: number[] }>();
  for (const row of rows) {
    for (const [key, qty] of rule(pk, row.b)) {
      const entry = devices.get(key) ?? { total: 0, per: [] };
      entry.total += qty * row.n;
      entry.per.push(qty);
      devices.set(key, entry);
    }
  }
  const pkName = copy.packages[pk] ?? "";
  const mail = mailtoLink(
    to,
    `${copy.topic} · ${pkName}`,
    [
      `${copy.topic} · ${pkName} · ${copy.units} ${total}`,
      rows.map((row) => `${row.type} ×${row.n}`).join(", "),
      "",
      `${copy.projectTotal}:`,
      ...[...devices].map(
        ([key, entry]) => `${copy.products[key]} ×${entry.total}`,
      ),
    ].join("\n"),
  );

  return (
    <div
      className="mt-[clamp(40px,5vw,64px)] rounded-ov border border-ov-line bg-ov-card p-[clamp(20px,3vw,36px)]"
      id="plan"
    >
      <h3 className="text-[clamp(22px,2.2vw,28px)] font-semibold leading-[1.25]">
        {copy.title}
      </h3>
      <p className="mt-[8px] max-w-[64ch] text-ov-muted">{copy.text}</p>
      <div className="mt-[24px] grid items-start gap-[clamp(20px,3vw,40px)] min-[761px]:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div>
          <fieldset className="mb-[22px] min-w-0">
            <legend className="mb-[10px] text-[13px] font-semibold text-ov-muted">
              {copy.packageLabel}
            </legend>
            <div className="flex flex-wrap gap-[8px]">
              {copy.packages.map((name, index) => (
                <label className="relative inline-flex" key={name}>
                  <input
                    checked={pk === index}
                    className="peer absolute inset-0 m-0 size-full cursor-pointer opacity-0"
                    name={`${id}-pk`}
                    onChange={() => setPk(index)}
                    type="radio"
                    value={index}
                  />
                  <span className="inline-flex min-h-[44px] items-center rounded-full border border-ov-line-2 bg-white px-[16px] text-[14.5px] transition-colors duration-150 peer-checked:border-ov-ink peer-checked:bg-ov-ink peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ov-gold">
                    {name}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="min-w-0">
            <legend className="mb-[10px] text-[13px] font-semibold text-ov-muted">
              {copy.unitsLabel}
            </legend>
            {copy.types.map((type, index) => (
              <div
                className="flex items-center justify-between gap-[12px] border-b border-ov-line py-[8px]"
                key={type}
              >
                <label className="text-[15px]" htmlFor={`${id}-u${index}`}>
                  {type}
                </label>
                <input
                  className="min-h-[44px] w-[112px] flex-none rounded-[10px] border border-ov-line-2 bg-white px-[12px] py-[8px] text-right text-[16px] tabular-nums outline-none focus:border-ov-ink max-[760px]:w-[96px]"
                  id={`${id}-u${index}`}
                  inputMode="numeric"
                  max={99_999}
                  min={0}
                  onChange={(event) =>
                    setUnits((prev) =>
                      prev.map((value, i) =>
                        i === index ? event.target.value : value,
                      ),
                    )
                  }
                  placeholder="0"
                  type="number"
                  value={units[index]}
                />
              </div>
            ))}
          </fieldset>
        </div>
        <div className="rounded-[12px] border border-ov-line bg-white p-[clamp(16px,2vw,22px)]">
          <div aria-live="polite">
            {total ? (
              <>
                <p className="flex flex-wrap justify-between gap-x-[12px] gap-y-[6px] border-b border-ov-line pb-[12px] text-[14px] text-ov-muted">
                  <span>{pkName}</span>
                  <span>
                    {copy.units}{" "}
                    <b className="tabular-nums text-ov-ink">
                      {number.format(total)}
                    </b>
                  </span>
                </p>
                <ul>
                  {[...devices].map(([key, entry]) => {
                    const lo = Math.min(...entry.per);
                    const hi = Math.max(...entry.per);
                    return (
                      <li
                        className="flex items-center gap-[12px] border-b border-ov-line py-[9px]"
                        key={key}
                      >
                        <img
                          alt=""
                          className="size-[44px] flex-none rounded-[8px] bg-ov-paper object-contain"
                          decoding="async"
                          height={44}
                          src={images[key]}
                          width={44}
                        />
                        <span className="flex min-w-0 flex-1 flex-col">
                          <NextLink
                            className="font-medium hover:underline"
                            href={links[key]}
                          >
                            {copy.products[key]}
                          </NextLink>
                          <small className="text-[13px] text-ov-muted">
                            {fillCopy(copy.per, {
                              q: lo === hi ? lo : `${lo}–${hi}`,
                            })}
                          </small>
                        </span>
                        <b className="text-[18px] font-semibold tabular-nums">
                          {number.format(entry.total)}
                        </b>
                      </li>
                    );
                  })}
                </ul>
              </>
            ) : (
              <p className="pb-[2px] pt-[6px] text-ov-muted">{copy.empty}</p>
            )}
          </div>
          <a
            aria-disabled={!total}
            className={cn(
              siteButton("ink"),
              "mt-[16px] w-full whitespace-normal",
              !total && "pointer-events-none opacity-40",
            )}
            href={total ? mail : undefined}
          >
            {copy.send}
          </a>
          <p className="mt-[12px] text-[13.5px] text-ov-muted">{copy.note}</p>
        </div>
      </div>
    </div>
  );
}
