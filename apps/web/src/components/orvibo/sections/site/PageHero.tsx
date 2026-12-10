import { cn } from "@v1/ui/utils";
import NextLink from "next/link";
import type { ReactNode } from "react";
import type { SiteImage } from "@/lib/orvibo/siteMedia";
import { SiteImg } from "./SiteImg";

export interface Crumb {
  label: string;
  href?: string;
}

export function Crumbs({
  items,
  label,
  className,
}: {
  items: Crumb[];
  label: string;
  className?: string;
}) {
  return (
    <nav aria-label={label} className={className}>
      <ol className="flex flex-wrap gap-[8px] text-[14px] leading-[1.4]">
        {items.map((item, index) => (
          // eslint-disable-next-line react/no-array-index-key -- a breadcrumb trail is fixed per page; labels may repeat
          <li className="flex gap-[8px]" key={`${item.label}-${index}`}>
            {index > 0 ? (
              <span aria-hidden="true" className="opacity-50">
                /
              </span>
            ) : null}
            {item.href ? (
              <NextLink
                className="transition-colors hover:text-current"
                href={item.href}
              >
                {item.label}
              </NextLink>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

interface PageHeroProps {
  title: ReactNode;
  eyebrow?: string;
  lead?: ReactNode;
  actions?: ReactNode;
  crumbs?: Crumb[];
  crumbsLabel?: string;
  /** Wide photograph under the text (rounded on top, as on global.orvibo.com's Products). */
  image?: SiteImage;
  imageAlt?: string;
  align?: "start" | "center";
  tone?: "paper" | "dark";
  className?: string;
}

/** The first section of an inner page: crumbs, eyebrow, title, lead and buttons. */
export function PageHero({
  title,
  eyebrow,
  lead,
  actions,
  crumbs,
  crumbsLabel = "Breadcrumb",
  image,
  imageAlt = "",
  align = "start",
  tone = "paper",
  className,
}: PageHeroProps) {
  const dark = tone === "dark";
  const center = align === "center";
  return (
    <section
      className={cn(
        "pt-[clamp(56px,8vw,112px)]",
        image ? "pb-0" : "pb-[clamp(40px,5vw,72px)]",
        dark
          ? "bg-ov-dark bg-[radial-gradient(70%_110%_at_88%_-10%,rgba(184,153,106,0.16)_0%,rgba(184,153,106,0)_60%)] text-white"
          : "text-ov-ink",
        className,
      )}
    >
      <div className={cn("ov-wrap", center && "text-center")}>
        {crumbs?.length ? (
          <Crumbs
            className={cn(
              "mb-[22px] text-left",
              dark ? "text-ov-on-2" : "text-ov-muted",
            )}
            items={crumbs}
            label={crumbsLabel}
          />
        ) : null}
        {eyebrow ? (
          <p
            className={cn(
              "ov-eyebrow mb-[20px]",
              dark ? "text-ov-gold-2" : "text-ov-muted",
            )}
          >
            {eyebrow}
          </p>
        ) : null}
        <h1 className={cn("ov-h1 max-w-[18ch]", center && "mx-auto")}>
          {title}
        </h1>
        {lead ? (
          <p
            className={cn(
              "ov-lead mt-[20px] max-w-[62ch]",
              dark ? "text-ov-on-2" : "text-ov-muted",
              center && "mx-auto",
            )}
          >
            {lead}
          </p>
        ) : null}
        {actions ? (
          <div
            className={cn(
              "mt-[28px] flex flex-wrap items-center gap-[12px]",
              center && "justify-center",
            )}
          >
            {actions}
          </div>
        ) : null}
        {image ? (
          <div className="mt-[clamp(36px,4.5vw,56px)] aspect-[16/7] overflow-hidden rounded-t-[14px] bg-[#e4e3e0] max-[760px]:mx-[calc(-1*var(--ov-pad))] max-[760px]:aspect-[4/3] max-[760px]:rounded-none">
            <SiteImg
              alt={imageAlt}
              image={image}
              priority
              sizes="(max-width: 760px) 150vw, 1280px"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
