import { cn } from "@v1/ui/utils";
import type { ReactNode } from "react";
import { siteButton } from "@/components/orvibo/ui/siteButton";
import type { CompanyCopy } from "@/lib/orvibo/company/copy";
import { PartnerApplyLink } from "./PartnerApplyLink";
import { ChatIcon, CheckIcon, KeypadIcon, PlayGlyph, SceneIcon } from "./icons";

/*
 * Sections of the Partners page, after global.orvibo.com/partners
 * (`.statsband`, `.lvls.light`, `.cmp`, `.pillars.p5`).
 */

type PartnersCopy = CompanyCopy<"partners">;

/** Four figures on a white strip under the hero (global's `.statsband .proof`). */
export function StatsBand({ items }: { items: PartnersCopy["stats"] }) {
  return (
    <section className="border-b border-ov-line bg-white">
      <dl className="ov-wrap grid grid-cols-4 py-[clamp(18px,2.4vw,30px)] max-[760px]:grid-cols-2">
        {items.map((item) => (
          <div
            className="flex flex-col-reverse justify-end pr-[20px] pt-[22px] max-[760px]:pb-[4px] max-[760px]:pr-[12px] max-[760px]:pt-[16px]"
            key={item.label}
          >
            <dt className="mt-[8px] text-[13.5px] leading-[1.4] text-ov-muted">
              {item.label}
            </dt>
            <dd className="text-[clamp(28px,2.8vw,42px)] font-normal leading-[1.05] tracking-[-0.03em]">
              <bdi>{item.value}</bdi>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Silver, Gold and Platinum cards; the middle one is highlighted. */
export function LevelCards({ levels }: { levels: PartnersCopy["levels"] }) {
  return (
    <div>
      <div className="grid grid-cols-3 gap-[clamp(12px,1.6vw,20px)] max-[1023px]:grid-cols-1">
        {levels.items.map((level, index) => {
          const high = index === 1;
          return (
            <div
              className={cn(
                "flex flex-col gap-[12px] rounded-ov border bg-ov-card p-[clamp(22px,2.4vw,32px)]",
                high
                  ? "border-ov-gold shadow-[0_18px_50px_rgba(16,18,20,0.08)]"
                  : "border-ov-line",
              )}
              key={level.name}
            >
              <h3 className="text-[clamp(24px,2.2vw,32px)] font-normal tracking-[-0.02em]">
                {level.name}
              </h3>
              <p className="text-[15px] text-ov-muted">{level.slogan}</p>
              <p className="flex flex-col gap-[2px] border-y border-ov-line py-[14px]">
                <small className="text-[12.5px] text-ov-muted">
                  {level.revenueLabel}
                </small>
                <b className="text-[clamp(28px,2.6vw,38px)] font-normal tracking-[-0.02em] text-ov-gold-ink">
                  <bdi>{level.revenue}</bdi>
                </b>
                <small className="text-[12.5px] text-ov-muted">
                  {level.revenueNote}
                </small>
              </p>
              <p className="mt-[10px] flex flex-col gap-[2px]">
                <small className="text-[12.5px] opacity-75">
                  {level.purchaseLabel}
                </small>
                <b className="text-[16px] font-semibold">{level.purchase}</b>
              </p>
              <ul className="mt-[4px] flex flex-col gap-[9px]">
                {level.items.map((item) => (
                  <li
                    className="flex gap-[10px] text-[15px] leading-[1.45]"
                    key={item}
                  >
                    <CheckIcon className="mt-[3px] size-[16px] flex-none stroke-2 text-ov-gold-ink" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <PartnerApplyLink
                className={cn(
                  siteButton(high ? "ink" : "line", "sm"),
                  "mt-auto self-start",
                )}
                level={index + 1}
              >
                {level.cta}
              </PartnerApplyLink>
            </div>
          );
        })}
      </div>
      <p className="mt-[24px] text-[14px] text-ov-muted">{levels.note}</p>
      <p className="mt-[8px] text-[14px] text-ov-muted">{levels.disclaimer}</p>
    </div>
  );
}

/** What each level gets, as a table that scrolls sideways on phones. */
export function CompareTable({ copy }: { copy: PartnersCopy["compare"] }) {
  return (
    <div>
      <p className="mb-[10px] hidden text-[13.5px] text-ov-muted max-[1023px]:block">
        {copy.hint}
      </p>
      <div className="overflow-x-auto rounded-ov border border-ov-line bg-white">
        <table className="w-full min-w-[760px] border-collapse text-[14.5px] leading-[1.45]">
          <thead>
            <tr>
              {/* eslint-disable-next-line jsx-a11y/control-has-associated-label -- the empty corner cell of the table */}
              <td className="sticky start-0 z-[1] w-[24%] min-w-[150px] border-b border-ov-line bg-ov-paper px-[14px] py-[12px] shadow-[1px_0_0_var(--tw-shadow-color)] shadow-ov-line" />
              {copy.head.map((name) => (
                <th
                  className="border-b border-ov-line bg-ov-paper px-[14px] py-[12px] text-start text-[15px] font-semibold"
                  key={name}
                  scope="col"
                >
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {copy.rows.map(([label, ...cells]) => (
              <tr className="[&:last-child>*]:border-b-0" key={label}>
                <th
                  className="sticky start-0 z-[1] w-[24%] min-w-[150px] border-b border-ov-line bg-white px-[14px] py-[12px] text-start align-top font-semibold text-ov-ink-2 shadow-[1px_0_0_var(--tw-shadow-color)] shadow-ov-line"
                  scope="row"
                >
                  {label}
                </th>
                {cells.map((cell, index) => (
                  <td
                    className="border-b border-ov-line px-[14px] py-[12px] align-top"
                    key={`${label}-${copy.head[index]}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-[16px] flex flex-col gap-[6px]">
        {copy.notes.map((note) => (
          <p
            className="max-w-[110ch] text-[13px] leading-[1.5] text-ov-muted"
            key={note}
          >
            {note}
          </p>
        ))}
      </div>
    </div>
  );
}

const PILLAR_ICONS: ReactNode[] = [
  <ChatIcon key="chat" />,
  <SceneIcon key="scene" />,
  <PlayGlyph key="play" />,
  <KeypadIcon key="keypad" />,
  <CheckIcon key="check" />,
];

/** Five support pillars on a dark band, split by hairlines (global's `.pillars.p5`). */
export function Pillars({
  items,
}: {
  items: { title: string; text: string }[];
}) {
  return (
    <ul className="grid grid-cols-5 gap-px overflow-hidden rounded-ov border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.1)] max-[1180px]:grid-cols-3 max-[760px]:grid-cols-1">
      {items.map((item, index) => (
        <li
          className="flex flex-col gap-[12px] bg-ov-dark p-[32px] [&_svg]:size-[26px] [&_svg]:text-ov-gold-2"
          key={item.title}
        >
          {PILLAR_ICONS[index]}
          <b className="text-[19px] font-semibold">{item.title}</b>
          <p className="text-[15.5px] leading-[1.55] text-ov-on-2">
            {item.text}
          </p>
        </li>
      ))}
    </ul>
  );
}
