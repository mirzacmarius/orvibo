import { cn } from "@v1/ui/utils";
import NextLink from "next/link";
import type { ComponentProps } from "react";
import { ArrowIcon } from "./icons";

/**
 * Pill buttons of the new look (global.orvibo.com): `ink` on light pages,
 * `light` (white) on dark bands and pictures, and the outlined `line` and
 * `lineLight` next to them.
 */
export type SiteButtonVariant = "ink" | "light" | "line" | "lineLight";
export type SiteButtonSize = "md" | "sm";

const VARIANTS: Record<SiteButtonVariant, string> = {
  ink: "bg-ov-ink text-white hover:bg-black",
  light: "bg-white text-ov-ink hover:bg-ov-gold-2",
  line: "border-[rgba(16,18,20,0.24)] bg-transparent text-ov-ink hover:border-ov-ink",
  lineLight:
    "border-[rgba(255,255,255,0.42)] bg-transparent text-white hover:border-white hover:bg-[rgba(255,255,255,0.08)]",
};

const SIZES: Record<SiteButtonSize, string> = {
  md: "min-h-[52px] px-[28px] text-[15px]",
  sm: "min-h-[40px] px-[16px] text-[14px]",
};

export function siteButton(
  variant: SiteButtonVariant = "ink",
  size: SiteButtonSize = "md",
): string {
  return cn(
    "inline-flex cursor-pointer items-center justify-center gap-[10px] whitespace-nowrap rounded-full border border-transparent text-center font-ov font-medium leading-[1.1] tracking-[0.01em] transition-[background-color,color,border-color,transform] duration-300 ease-ov active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ov-gold focus-visible:ring-offset-2",
    SIZES[size],
    VARIANTS[variant],
  );
}

type ButtonLinkProps = ComponentProps<typeof NextLink> & {
  variant?: SiteButtonVariant;
  size?: SiteButtonSize;
};

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <NextLink className={cn(siteButton(variant, size), className)} {...props} />
  );
}

/** An underlined text link with an arrow ("All products →"). */
export function ArrowLink({
  className,
  children,
  ...props
}: ComponentProps<typeof NextLink>) {
  return (
    <NextLink
      className={cn(
        "group inline-flex items-center gap-[8px] border-b border-current pb-[4px] font-ov text-[15px] font-medium leading-[1.2]",
        className,
      )}
      {...props}
    >
      {children}
      <ArrowIcon className="size-[16px] transition-transform duration-300 ease-ov group-hover:translate-x-[3px]" />
    </NextLink>
  );
}
