import { SiteImg } from "@/components/orvibo/sections/site/SiteImg";
import { ArrowIcon } from "@/components/orvibo/ui/icons";
import { ButtonLink } from "@/components/orvibo/ui/siteButton";
import type { SiteImage } from "@/lib/orvibo/siteMedia";
import { cn } from "@v1/ui/utils";
import NextLink from "next/link";
import type { ReactNode } from "react";
import { CheckIcon, PinIcon, PlusIcon, WhatsAppIcon } from "./icons";

/*
 * Building blocks of the company pages, after global.orvibo.com's About,
 * Solutions, Partners, Projects and News pages (its `.sec`, `.split`,
 * `.awards`, `.card`, `.faq`, `.steps`, `.feats`, `.tiers` and `.cases`).
 * Sizes in px: the root font size is 75–133px (see AGENTS.md).
 */

export type BandTone = "paper" | "white" | "dark";

/** A page section (global's `.sec`): paper, white or dark, with the page's side margins. */
export function Band({
  tone = "paper",
  tight = false,
  id,
  label,
  labelledBy,
  className,
  wrapClassName,
  children,
}: {
  tone?: BandTone;
  /** Less padding (global's `.sec.tight`). */
  tight?: boolean;
  id?: string;
  label?: string;
  labelledBy?: string;
  className?: string;
  wrapClassName?: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-label={label}
      aria-labelledby={labelledBy}
      className={cn(
        tight ? "py-[clamp(48px,6vw,80px)]" : "py-[clamp(64px,9vw,120px)]",
        tone === "white" && "bg-white",
        tone === "dark" && "bg-ov-dark text-ov-on",
        className,
      )}
      id={id}
    >
      <div className={cn("ov-wrap", wrapClassName)}>{children}</div>
    </section>
  );
}

/** The gold-ruled label over a heading. */
export function Eyebrow({
  children,
  dark = false,
  className,
}: {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "ov-eyebrow mb-[20px]",
        dark ? "text-ov-gold-2" : "text-ov-muted",
        className,
      )}
    >
      {children}
    </p>
  );
}

/** A WhatsApp button next to the main one (global's `.btn-wa`). */
export function WhatsAppButton({
  href,
  label,
  dark = false,
  size = "md",
}: {
  href: string;
  label: string;
  dark?: boolean;
  size?: "md" | "sm";
}) {
  return (
    <ButtonLink
      href={href}
      rel="noopener"
      size={size}
      target="_blank"
      variant={dark ? "lineLight" : "line"}
    >
      <WhatsAppIcon
        className={cn(
          "size-[20px]",
          dark ? "text-[#25d366]" : "text-[#15803d]",
        )}
      />
      {label}
    </ButtonLink>
  );
}

/**
 * The first section of a page shot on a photograph (global's `.hero`): the
 * words at the bottom left over a dark gradient; on phones the picture sits
 * above the words. Use with the shell's `overlay` header.
 */
export function PhotoHero({
  image,
  phoneImage,
  alt = "",
  eyebrow,
  title,
  lead,
  actions,
  caption,
  tall = false,
}: {
  image: SiteImage;
  /** A narrower crop for phones (global's `-m` pictures). */
  phoneImage?: SiteImage;
  alt?: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  caption?: string;
  /** Partners' taller hero. */
  tall?: boolean;
}) {
  return (
    <section
      className={cn(
        "relative isolate flex items-end overflow-hidden bg-ov-dark text-white max-[760px]:flex-col max-[760px]:items-stretch",
        tall
          ? "min-h-[max(620px,min(86vh,820px))]"
          : "min-h-[max(620px,min(78vh,760px))]",
        "max-[760px]:min-h-0",
      )}
    >
      <div className="absolute inset-0 -z-[2] max-[760px]:bottom-auto max-[760px]:h-[clamp(250px,36svh,330px)]">
        <picture>
          {phoneImage ? (
            <source media="(max-width: 760px)" srcSet={phoneImage.src} />
          ) : null}
          <img
            alt={alt}
            className="h-full w-full animate-ov-settle object-cover max-[760px]:[object-position:center_60%]"
            decoding="async"
            fetchPriority="high"
            height={image.height}
            sizes={image.srcSet ? "100vw" : undefined}
            src={image.src}
            srcSet={image.srcSet}
            style={
              image.position ? { objectPosition: image.position } : undefined
            }
            width={image.width}
          />
        </picture>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-[1] bg-[linear-gradient(90deg,rgba(8,10,12,0.86)_0%,rgba(8,10,12,0.55)_42%,rgba(8,10,12,0.08)_75%),linear-gradient(0deg,rgba(8,10,12,0.75)_0%,rgba(8,10,12,0)_40%)]"
      />
      <div className="ov-wrap pb-[clamp(32px,4vw,56px)] pt-[calc(var(--ov-hdr)+80px)] max-[760px]:pb-[28px] max-[760px]:pt-[calc(clamp(250px,36svh,330px)-20px)]">
        {eyebrow ? (
          <p className="ov-eyebrow mb-[20px] text-[rgba(255,255,255,0.72)]">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="ov-h1 max-w-[15ch] text-[clamp(40px,5vw,72px)] max-[760px]:text-[38px]">
          {title}
        </h1>
        {lead ? (
          <p className="ov-lead mt-[24px] max-w-[46ch] text-[rgba(255,255,255,0.78)]">
            {lead}
          </p>
        ) : null}
        {actions ? (
          <div className="mt-[36px] flex flex-wrap gap-[12px]">{actions}</div>
        ) : null}
      </div>
      {caption ? (
        <p className="absolute bottom-[18px] right-[var(--ov-pad)] m-0 max-w-[40ch] text-right text-[12.5px] leading-[1.4] text-[#c9ccd0] max-[760px]:hidden">
          {caption}
        </p>
      ) : null}
    </section>
  );
}

/** Figures in a row over a thin rule (global's `.awards`). */
export function Figures({
  items,
  dark = false,
}: {
  items: { value: string; label: string }[];
  dark?: boolean;
}) {
  return (
    <dl className="grid grid-cols-4 gap-[clamp(12px,2vw,24px)] max-[1023px]:grid-cols-2 max-[760px]:grid-cols-1">
      {items.map((item) => (
        <div
          className={cn(
            "flex flex-col-reverse justify-end border-t pt-[24px]",
            dark ? "border-[rgba(255,255,255,0.16)]" : "border-ov-line-2",
          )}
          key={item.label}
        >
          <dt
            className={cn(
              "mt-[6px] text-[15px] leading-[1.45]",
              dark ? "text-ov-on-2" : "text-ov-muted",
            )}
          >
            {item.label}
          </dt>
          <dd className="text-[clamp(34px,3.6vw,54px)] font-normal leading-[1.05] tracking-[-0.035em]">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** A rounded photograph in a fixed frame (global's `.bleed`). */
export function Bleed({
  image,
  alt,
  ratio = "aspect-[4/3]",
  dark = false,
  priority = false,
  sizes = "(max-width: 1023px) 100vw, 620px",
}: {
  image: SiteImage;
  alt: string;
  ratio?: string;
  dark?: boolean;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-ov-lg",
        dark ? "bg-ov-dark-2" : "bg-ov-soft",
        ratio,
      )}
    >
      <SiteImg alt={alt} image={image} priority={priority} sizes={sizes} />
    </div>
  );
}

/** Words beside a picture (global's `.split`); `reverse` puts the picture first on wide screens. */
export function Split({
  media,
  children,
  reverse = false,
  className,
}: {
  media: ReactNode;
  children: ReactNode;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid items-center gap-[clamp(32px,6vw,96px)] min-[1024px]:grid-cols-[1.05fr_0.95fr]",
        className,
      )}
    >
      <div className={cn(reverse && "min-[1024px]:order-2")}>{children}</div>
      <div>{media}</div>
    </div>
  );
}

/** Title, lead and body text of a split section. */
export function SplitText({
  eyebrow,
  title,
  lead,
  text,
  dark = false,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  text?: string;
  dark?: boolean;
  children?: ReactNode;
}) {
  return (
    <>
      {eyebrow ? <Eyebrow dark={dark}>{eyebrow}</Eyebrow> : null}
      <h2 className="ov-h2">{title}</h2>
      {lead ? (
        <p
          className={cn(
            "ov-lead mt-[16px] max-w-[62ch]",
            dark ? "text-ov-on-2" : "text-ov-muted",
          )}
        >
          {lead}
        </p>
      ) : null}
      {text ? <p className="mt-[16px] max-w-[62ch]">{text}</p> : null}
      {children}
    </>
  );
}

export interface InfoCard {
  title: string;
  text?: string;
  eyebrow?: string;
  image?: SiteImage;
  imageAlt?: string;
  /** The whole card links here. */
  href?: string;
  /** "See the solution →" at the bottom of a linked card. */
  more?: string;
  /** Anything under the text: links or buttons. */
  footer?: ReactNode;
  icon?: ReactNode;
  id?: string;
}

function InfoCardBody({
  card,
  columns,
  titleSize,
}: {
  card: InfoCard;
  columns: 3 | 4;
  titleSize: string;
}) {
  return (
    <>
      {card.image ? (
        <div className="aspect-[16/10] overflow-hidden bg-ov-soft">
          <SiteImg
            alt={card.imageAlt ?? ""}
            className="transition-transform duration-1000 ease-ov group-hover:scale-[1.04]"
            image={card.image}
            sizes={
              columns === 4
                ? "(max-width: 760px) 100vw, (max-width: 1023px) 50vw, 320px"
                : "(max-width: 760px) 100vw, 420px"
            }
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col gap-[10px] px-[22px] pb-[24px] pt-[22px]">
        {card.icon ? (
          <span className="mb-[6px] grid size-[46px] place-items-center rounded-ov bg-ov-paper">
            {card.icon}
          </span>
        ) : null}
        {card.eyebrow ? (
          <p className="ov-eyebrow mb-[2px] text-ov-muted">{card.eyebrow}</p>
        ) : null}
        <h3
          className={cn(
            "font-medium leading-[1.2] tracking-[-0.01em]",
            titleSize,
          )}
        >
          {card.title}
        </h3>
        {card.text ? (
          <p className="text-[15.5px] leading-[1.55] text-ov-muted">
            {card.text}
          </p>
        ) : null}
        {card.more ? (
          <span className="mt-auto inline-flex items-center gap-[8px] self-start border-b border-current pb-[3px] pt-[8px] text-[15px] font-medium">
            {card.more}
            <ArrowIcon className="size-[16px] transition-transform duration-300 ease-ov group-hover:translate-x-[3px]" />
          </span>
        ) : null}
        {card.footer ? (
          <div className="mt-auto flex flex-wrap items-center gap-[12px] pt-[6px]">
            {card.footer}
          </div>
        ) : null}
      </div>
    </>
  );
}

/** Cards with a photograph, a title and a line (global's `.g3`/`.g4` of `.card`). */
export function InfoCards({
  cards,
  columns = 3,
  titleSize = "text-[21px]",
}: {
  cards: InfoCard[];
  columns?: 3 | 4;
  titleSize?: string;
}) {
  return (
    <div
      className={cn(
        "grid gap-[clamp(14px,2vw,24px)] max-[760px]:grid-cols-1",
        columns === 4 ? "grid-cols-4 max-[1023px]:grid-cols-2" : "grid-cols-3",
      )}
    >
      {cards.map((card) => {
        const className =
          "group flex flex-col overflow-hidden rounded-ov border border-[rgba(16,18,20,0.06)] bg-ov-card transition-[transform,box-shadow] duration-300 ease-ov";
        return card.href ? (
          <NextLink
            className={cn(
              className,
              "hover:-translate-y-[3px] hover:shadow-ov-lift",
            )}
            href={card.href}
            id={card.id}
            key={card.title}
          >
            <InfoCardBody card={card} columns={columns} titleSize={titleSize} />
          </NextLink>
        ) : (
          <div className={className} id={card.id} key={card.title}>
            <InfoCardBody card={card} columns={columns} titleSize={titleSize} />
          </div>
        );
      })}
    </div>
  );
}

/** An underlined link with an arrow inside a card or a split (global's `.link`). */
export function TextLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const external = /^(https?:|mailto:)/.test(href);
  return (
    <NextLink
      className={cn(
        "group inline-flex items-center gap-[8px] self-start border-b border-current pb-[3px] font-medium transition-[gap] duration-300 ease-ov hover:gap-[12px]",
        className,
      )}
      href={href}
      rel={external ? "noopener" : undefined}
    >
      {children}
      {external ? null : <ArrowIcon className="size-[16px]" />}
    </NextLink>
  );
}

/** Questions that open in place (global's `.faq`). */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-ov-line">
      {items.map((item) => (
        <details className="group border-b border-ov-line" key={item.q}>
          <summary className="flex cursor-pointer list-none justify-between gap-[20px] py-[22px] text-[18px] font-semibold leading-[1.4] [&::-webkit-details-marker]:hidden">
            {item.q}
            <PlusIcon className="mt-[3px] size-[20px] flex-none transition-transform duration-200 group-open:rotate-45" />
          </summary>
          <p className="max-w-[76ch] pb-[22px] text-ov-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Numbered steps over a thin rule (global's `.steps`). */
export function Steps({
  items,
}: {
  items: { title: string; text: string }[];
}) {
  return (
    <ol className="grid grid-cols-4 gap-[clamp(12px,2vw,24px)] max-[1023px]:grid-cols-2 max-[760px]:grid-cols-1">
      {items.map((item, index) => (
        <li
          className="flex flex-col gap-[8px] border-t border-ov-line-2 pt-[24px]"
          key={item.title}
        >
          <span className="text-[14px] font-bold text-ov-gold-ink">
            {String(index + 1).padStart(2, "0")}
          </span>
          <b className="text-[18px] font-semibold leading-[1.35]">
            {item.title}
          </b>
          <p className="text-[15px] leading-[1.55] text-ov-muted">
            {item.text}
          </p>
        </li>
      ))}
    </ol>
  );
}

/** Numbered features in three columns (global's `.feats`). */
export function Features({
  items,
}: {
  items: { title: string; text: string }[];
}) {
  return (
    <ul className="grid grid-cols-3 gap-x-[40px] gap-y-[28px] max-[1023px]:grid-cols-2 max-[760px]:grid-cols-1">
      {items.map((item, index) => (
        <li
          className="flex flex-col gap-[10px] border-t border-ov-line pt-[20px]"
          key={item.title}
        >
          <span className="text-[13px] font-bold tracking-[0.1em] text-ov-gold">
            {String(index + 1).padStart(2, "0")}
          </span>
          <b className="text-[19px] font-semibold leading-[1.3]">
            {item.title}
          </b>
          <p className="text-[15.5px] leading-[1.55] text-ov-muted">
            {item.text}
          </p>
        </li>
      ))}
    </ul>
  );
}

/** Three columns of text over a rule (global's `.tiers` without devices). */
export function TextColumns({
  items,
}: {
  items: { title: string; text: string }[];
}) {
  return (
    <div className="grid grid-cols-3 gap-[clamp(12px,2vw,24px)] max-[1023px]:grid-cols-1">
      {items.map((item) => (
        <div
          className="flex flex-col gap-[14px] border-t border-ov-line-2 pt-[26px]"
          key={item.title}
        >
          <h3 className="text-[24px] font-medium leading-[1.2] tracking-[-0.015em]">
            {item.title}
          </h3>
          <p className="text-ov-muted">{item.text}</p>
        </div>
      ))}
    </div>
  );
}

/** A list with gold ticks. */
export function TickList({
  items,
  className,
  tickClassName = "text-ov-gold",
}: {
  items: string[];
  className?: string;
  tickClassName?: string;
}) {
  return (
    <ul className={cn("flex flex-col gap-[9px]", className)}>
      {items.map((item) => (
        <li className="flex gap-[10px] text-[15px] leading-[1.45]" key={item}>
          <CheckIcon
            className={cn("mt-[2px] size-[18px] flex-none", tickClassName)}
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Ticked items in a two-column grid on a dark section (global's `.devlist`). */
export function DarkTickGrid({ items }: { items: string[] }) {
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-ov border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.12)] max-[760px]:grid-cols-1">
      {items.map((item) => (
        <li
          className="flex gap-[12px] bg-ov-dark p-[20px] text-[15.5px] leading-[1.45]"
          key={item}
        >
          <CheckIcon className="mt-[2px] size-[18px] flex-none stroke-2 text-ov-gold-2" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export interface CaseCard {
  href: string;
  image: SiteImage;
  location: string;
  title: string;
  type: string;
  stat?: string;
  products: string[];
}

/** Project cards (global's `.cases`): photo, place, name, type, scope and product pills. */
export function CaseCards({ cases }: { cases: CaseCard[] }) {
  return (
    <div className="grid grid-cols-3 gap-[clamp(14px,2vw,24px)] max-[1023px]:grid-cols-2 max-[760px]:grid-cols-1">
      {cases.map((item) => (
        <NextLink
          className="group flex flex-col"
          href={item.href}
          key={item.title}
        >
          <div className="aspect-[4/3] overflow-hidden rounded-ov bg-ov-soft">
            <SiteImg
              alt=""
              className="transition-transform duration-1000 ease-ov group-hover:scale-[1.04]"
              image={item.image}
              sizes="(max-width: 760px) 100vw, 420px"
            />
          </div>
          <div className="flex flex-col gap-[10px] px-[2px] pt-[18px]">
            <p className="flex items-center gap-[6px] text-[13.5px] text-ov-muted">
              <PinIcon className="size-[15px] flex-none" />
              {item.location}
            </p>
            <h3 className="text-[21px] font-medium leading-[1.18] tracking-[-0.015em]">
              {item.title}
            </h3>
            <p className="text-[15.5px] text-ov-muted">{item.type}</p>
            {item.stat ? (
              <p className="text-[14.5px] font-semibold">{item.stat}</p>
            ) : null}
            <p className="mt-[2px] flex flex-wrap gap-[6px]">
              {item.products.map((product) => (
                <span
                  className="rounded-full bg-ov-paper px-[10px] py-[4px] text-[12.5px] text-ov-ink-2"
                  key={product}
                >
                  {product}
                </span>
              ))}
            </p>
          </div>
        </NextLink>
      ))}
    </div>
  );
}

export interface DeviceTier {
  unit: string;
  title: string;
  items: string[];
  note: string;
  /** Small product pictures; `cover` ones fill their tile (scenes, not cut-outs). */
  devices: { src: string; alt: string; position?: string }[];
}

/** Packages with their devices, who they suit and what they include (global's developer `.tiers`). */
export function DeviceTiers({ tiers }: { tiers: DeviceTier[] }) {
  return (
    <div className="grid grid-cols-3 gap-[clamp(12px,2vw,24px)] max-[1023px]:grid-cols-1">
      {tiers.map((tier) => (
        <div
          className="flex flex-col gap-[14px] border-t border-ov-line-2 pt-[26px]"
          key={tier.title}
        >
          <div className="mb-[6px] flex flex-wrap gap-[8px]">
            {tier.devices.map((device) => (
              <span
                className={cn(
                  "grid size-[60px] place-items-center overflow-hidden rounded-[12px] bg-[radial-gradient(100%_90%_at_50%_30%,#fbfaf7,#e8e4dc)]",
                  !device.position && "p-[8px]",
                )}
                key={device.src}
              >
                <img
                  alt={device.alt}
                  className={
                    device.position
                      ? "size-full object-cover"
                      : "max-h-[44px] w-auto object-contain"
                  }
                  decoding="async"
                  loading="lazy"
                  src={device.src}
                  style={
                    device.position
                      ? { objectPosition: device.position }
                      : undefined
                  }
                />
              </span>
            ))}
          </div>
          <p className="text-[14px] text-ov-muted">{tier.unit}</p>
          <h3 className="text-[24px] font-medium leading-[1.2] tracking-[-0.015em]">
            {tier.title}
          </h3>
          <TickList className="mt-[4px]" items={tier.items} />
          <p className="text-[14px] text-ov-muted">{tier.note}</p>
        </div>
      ))}
    </div>
  );
}
