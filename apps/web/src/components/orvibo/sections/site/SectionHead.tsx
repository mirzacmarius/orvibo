import { cn } from "@v1/ui/utils";
import type { ReactNode } from "react";

interface SectionHeadProps {
  title: ReactNode;
  eyebrow?: string;
  lead?: ReactNode;
  action?: ReactNode;
  /** `split`: title on the left, lead and action on the right; `center`: one centred column. */
  layout?: "split" | "center";
  tone?: "light" | "dark";
  className?: string;
  /** id of the heading, for `aria-labelledby`. */
  id?: string;
}

/** Heading block of a section (global.orvibo.com's `.sh`). */
export function SectionHead({
  title,
  eyebrow,
  lead,
  action,
  layout = "split",
  tone = "light",
  className,
  id,
}: SectionHeadProps) {
  const dark = tone === "dark";
  const muted = dark ? "text-ov-on-2" : "text-ov-muted";
  if (layout === "center") {
    return (
      <div
        className={cn(
          "mx-auto mb-[clamp(40px,5vw,72px)] max-w-[820px] text-center",
          className,
        )}
      >
        {eyebrow ? (
          <p
            className={cn(
              "ov-eyebrow mb-[20px]",
              dark ? "text-ov-gold-2" : muted,
            )}
          >
            {eyebrow}
          </p>
        ) : null}
        <h2 className="ov-h2" id={id}>
          {title}
        </h2>
        {lead ? (
          <p className={cn("ov-lead mx-auto mt-[16px] max-w-[52ch]", muted)}>
            {lead}
          </p>
        ) : null}
        {action ? (
          <div className="mt-[24px] flex justify-center">{action}</div>
        ) : null}
      </div>
    );
  }
  return (
    <div
      className={cn(
        "mb-[clamp(40px,5vw,72px)] grid items-end gap-x-[clamp(32px,6vw,96px)] gap-y-[24px] min-[1024px]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]",
        className,
      )}
    >
      <div>
        {eyebrow ? (
          <p
            className={cn(
              "ov-eyebrow mb-[20px]",
              dark ? "text-ov-gold-2" : muted,
            )}
          >
            {eyebrow}
          </p>
        ) : null}
        <h2 className="ov-h2" id={id}>
          {title}
        </h2>
      </div>
      {lead || action ? (
        <div className="flex flex-col items-start gap-[18px] pb-[6px]">
          {lead ? (
            <p
              className={cn(
                "max-w-[46ch] text-[clamp(16.5px,1.3vw,18px)] leading-[1.6]",
                muted,
              )}
            >
              {lead}
            </p>
          ) : null}
          {action}
        </div>
      ) : null}
    </div>
  );
}
