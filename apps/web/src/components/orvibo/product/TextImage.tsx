import { cn } from "@v1/ui/utils";
import Image from "next/image";
import { type CSSProperties, Fragment, type ReactNode } from "react";
import type { Locale } from "@/lib/orvibo/i18n";
import { localizedAssetUrl } from "@/lib/orvibo/localizedAsset";
import type { ProductPageText } from "@/lib/orvibo/products/page-text";

/**
 * How one run of words sits on a picture. Everything is in the picture's own proportions, so the words scale with
 * it: `x`, sizes and paddings in % of its width, `y` in % of its height.
 */
export interface TextImageStyle {
  /** Where the run is anchored across: its left edge, middle or right edge, as `align` says. */
  x: number;
  /** The run's vertical middle. */
  y: number;
  /** Which side of the run sits at `x`, and how its lines line up. Default `center`. */
  align?: "left" | "center" | "right";
  /** Font size. */
  size: number;
  /** Inter weight. Default 400. */
  weight?: number;
  color?: string;
  /** Line height, unitless. Default 1.25. */
  leading?: number;
  /** Letter spacing, in em. */
  tracking?: number;
  /** Degrees clockwise, about the run's middle. */
  rotate?: number;
  opacity?: number;
  /** A CSS text-shadow. */
  shadow?: string;
  /** The colour of the parts of the words written {like this}. */
  accent?: string;
  /** A pill behind the words, as wide as they are plus `padX` on each side. */
  pill?: {
    height: number;
    padX: number;
    radius: number;
    fill?: string;
    /** An outline instead of (or with) the fill: its width and colour. */
    border?: number;
    borderColor?: string;
  };
  /** A small picture before the words (a numbered badge): its width and height, and the gap after it. */
  icon?: { src: string; width: number; height: number; gap: number };
}

export interface TextImageLabel extends TextImageStyle {
  /** The words' key in the page's text file: `\n` breaks a line, {…} marks the accent. An empty string hides the
   * run in that language. */
  k: string;
  /** Changes in one language (a longer Romanian line set smaller or placed elsewhere). */
  ro?: Partial<TextImageStyle>;
  en?: Partial<TextImageStyle>;
  /** Changes on phones (below 1024 px): bigger words when a desktop picture is shown on a phone, say. */
  phone?: Partial<TextImageStyle>;
}

/** A picture without its words, and its words as runs of text placed on it. */
export interface TextImagePicture {
  /** The picture without its words (one copy for every language). */
  src: string;
  width: number;
  height: number;
  labels: TextImageLabel[];
}

/**
 * How the picture fills the box the TextImage is given, as a CSS background fills its element: `size` as
 * background-size ("cover", "contain", "width" for `100% auto`, "natural" for the picture's own pixels, "fill" for
 * `100% 100%`, as an img given both a width and a height is stretched) and `x`, `y` as background-position, in %
 * (50 centres it, 0 puts it at the left or top edge). The picture is clipped to the box.
 */
export interface TextImageFit {
  /** Or a CSS width, with the height by the picture's ratio (`background-size: 7.5rem auto`). */
  size:
    | "cover"
    | "contain"
    | "fill"
    | "width"
    | "natural"
    | (string & Record<never, never>);
  /** A % (as background-position's %), or a CSS length from the left or top edge. */
  x?: number | string;
  y?: number | string;
}

/** Where the picture sits in a fitted TextImage's box (whose size the cq units are). */
function fitStyle(picture: TextImagePicture, fit: TextImageFit): CSSProperties {
  const ratio = picture.width / picture.height;
  const [width, height] =
    fit.size === "cover"
      ? [`max(100cqw, ${ratio * 100}cqh)`, `max(100cqh, ${100 / ratio}cqw)`]
      : fit.size === "contain"
        ? [`min(100cqw, ${ratio * 100}cqh)`, `min(100cqh, ${100 / ratio}cqw)`]
        : fit.size === "fill"
          ? ["100cqw", "100cqh"]
          : fit.size === "width"
            ? ["100cqw", `${100 / ratio}cqw`]
            : fit.size === "natural"
              ? [`${picture.width}px`, `${picture.height}px`]
              : [fit.size, `calc(${fit.size} / ${ratio})`];
  const at = (v: number | string | undefined, box: string, size: string) =>
    typeof v === "string" ? v : `calc((${box} - ${size}) * ${(v ?? 50) / 100})`;
  return {
    position: "absolute",
    width,
    height,
    left: at(fit.x, "100cqw", width),
    top: at(fit.y, "100cqh", height),
  };
}

/** Words with {…} parts in the accent colour. */
function accented(words: string, accent: string | undefined): ReactNode {
  if (!words.includes("{")) return words;
  return words.split(/\{([^}]*)\}/).map((part, i) =>
    i % 2 === 1 ? (
      // eslint-disable-next-line react/no-array-index-key -- the parts of a fixed string
      <span key={i} style={{ color: accent }}>
        {part}
      </span>
    ) : (
      // eslint-disable-next-line react/no-array-index-key -- the parts of a fixed string
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

function Run({
  words,
  s,
  locale,
  className,
}: {
  words: string;
  s: TextImageStyle;
  locale: Locale;
  className?: string;
}) {
  const align = s.align ?? "center";
  const shift = align === "left" ? 0 : align === "right" ? -100 : -50;
  const style: CSSProperties = {
    left: `${s.x}%`,
    top: `${s.y}%`,
    transform: `translate(${shift}%, -50%)${s.rotate ? ` rotate(${s.rotate}deg)` : ""}`,
    fontSize: `${s.size}cqw`,
    lineHeight: s.leading ?? 1.25,
    fontWeight: s.weight ?? 400,
    color: s.color,
    letterSpacing: s.tracking ? `${s.tracking}em` : undefined,
    opacity: s.opacity,
    textShadow: s.shadow,
    textAlign: align,
  };
  const { pill, icon } = s;
  if (pill) {
    style.height = `${pill.height}cqw`;
    style.paddingInline = `${pill.padX}cqw`;
    style.borderRadius = `${pill.radius}cqw`;
    style.background = pill.fill;
    if (pill.border)
      style.border = `${pill.border}cqw solid ${pill.borderColor ?? s.color}`;
  }
  return (
    <span
      className={cn(
        "absolute whitespace-pre",
        (pill ?? icon) && "flex items-center justify-center",
        className,
      )}
      style={style}
    >
      {icon && (
        <Image
          src={localizedAssetUrl(icon.src, locale)}
          alt=""
          width={icon.width}
          height={icon.height}
          unoptimized
          className="block shrink-0"
          style={{
            width: `${icon.width}cqw`,
            height: "auto",
            marginRight: `${icon.gap}cqw`,
          }}
        />
      )}
      {icon ? (
        <span>{accented(words, s.accent)}</span>
      ) : (
        accented(words, s.accent)
      )}
    </span>
  );
}

/**
 * A picture whose words are page text: the picture without them (through next/image, like the site's other
 * pictures), and each run of words placed where the picture had it, in the same font, size and colour, scaled with
 * the picture (container query units). The words come from the page's text file, so they change per language, and
 * can be edited, without redrawing the picture.
 *
 * Without `fit`, the box is the picture's own size (as wide as its parent, height by its ratio). With `fit`, it is
 * the box the className gives it, and the picture fills it as a background would: for a section that had the
 * picture as its background, `fit` with `className="absolute inset-0 -z-10"` and `isolate` on the section.
 *
 * `children` go on the picture too, after its words, in the picture's own box (a % of it, or cqw of its width):
 * a screen that lights up over it, say, stays where the picture puts it however the box crops the picture.
 */
export function TextImage({
  picture,
  locale,
  text,
  fit,
  alt = "",
  className,
  style,
  children,
}: {
  picture: TextImagePicture;
  locale: Locale;
  text: ProductPageText;
  fit?: TextImageFit;
  /** The picture's alt text (its words are already page text). */
  alt?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const box =
    "font-orvibo normal-case tracking-normal [container-type:inline-size]";
  const content = (
    <>
      <Image
        src={localizedAssetUrl(picture.src, locale)}
        alt={alt}
        width={picture.width}
        height={picture.height}
        unoptimized
        className={fit ? "block size-full" : "block h-auto w-full"}
      />
      {picture.labels.map((label) => {
        const words = text[label.k] ?? label.k;
        if (!words) return null;
        const { k, ro, en, phone, ...base } = label;
        const s = { ...base, ...(locale === "ro" ? ro : en) };
        const key = `${k}@${label.x},${label.y}`;
        if (!phone)
          return <Run key={key} words={words} s={s} locale={locale} />;
        return (
          <Fragment key={key}>
            <Run
              words={words}
              s={s}
              locale={locale}
              className="max-lg:hidden"
            />
            <Run
              words={words}
              s={{ ...s, ...phone }}
              locale={locale}
              className="lg:hidden"
            />
          </Fragment>
        );
      })}
      {children}
    </>
  );
  if (!fit)
    return (
      <div className={cn("relative", box, className)} style={style}>
        {content}
      </div>
    );
  return (
    <div
      className={cn(
        "relative pointer-events-none overflow-hidden [container-type:size]",
        className,
      )}
      style={style}
    >
      <div className={box} style={fitStyle(picture, fit)}>
        {content}
      </div>
    </div>
  );
}
