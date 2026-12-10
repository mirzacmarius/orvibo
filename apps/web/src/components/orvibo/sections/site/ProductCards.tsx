import { cn } from "@v1/ui/utils";
import NextLink from "next/link";
import { ButtonLink } from "../../ui/siteButton";

export interface ProductCardData {
  slug: string;
  href: string;
  name: string;
  tagline: string;
  image: string;
  /** The picture is a photograph: it fills the frame instead of floating like a cut-out. */
  photo?: boolean;
}

interface ProductGridProps {
  products: ProductCardData[];
  detailsLabel: string;
  inquiryLabel: string;
  /** One link for every card, or one per product (the store's quote list). */
  inquiryHref: string | ((slug: string) => string);
}

/** Product cards: the cut-out on grey, the name, one line, and two buttons. */
export function ProductGrid({
  products,
  detailsLabel,
  inquiryLabel,
  inquiryHref,
}: ProductGridProps) {
  return (
    <ul className="grid grid-cols-1 gap-[10px] min-[761px]:grid-cols-[repeat(auto-fill,minmax(260px,1fr))] min-[761px]:gap-[clamp(12px,1.6vw,20px)]">
      {products.map((product) => (
        <li key={product.slug}>
          <article className="group flex h-full overflow-hidden rounded-[14px] bg-ov-tile max-[760px]:flex-row min-[761px]:flex-col">
            <NextLink
              aria-hidden="true"
              className="relative block flex-none overflow-hidden max-[760px]:min-h-[112px] max-[760px]:w-[112px] min-[761px]:aspect-[4/3]"
              href={product.href}
              tabIndex={-1}
            >
              <img
                alt=""
                className={cn(
                  "absolute transition-transform duration-500 ease-ov group-hover:scale-[1.03]",
                  product.photo
                    ? "inset-0 h-full w-full object-cover"
                    : "inset-[10px] h-[calc(100%-20px)] w-[calc(100%-20px)] object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.12)] min-[761px]:inset-[10%] min-[761px]:h-[80%] min-[761px]:w-[80%]",
                )}
                decoding="async"
                loading="lazy"
                src={product.image}
              />
            </NextLink>
            <div
              className={cn(
                "flex flex-1 flex-col gap-[6px] p-[14px] pl-[16px] min-[761px]:gap-[8px] min-[761px]:p-[22px]",
                product.photo
                  ? "min-[761px]:pt-[20px]"
                  : "min-[761px]:pt-[4px]",
              )}
            >
              <h3 className="text-[16.5px] font-medium leading-[1.25] tracking-[-0.01em] min-[761px]:text-[20px]">
                <NextLink className="hover:underline" href={product.href}>
                  {product.name}
                </NextLink>
              </h3>
              <p className="line-clamp-2 text-[15px] leading-[1.5] text-ov-muted max-[760px]:hidden">
                {product.tagline}
              </p>
              <div className="mt-auto flex flex-wrap gap-[8px] pt-[8px] min-[761px]:pt-[14px]">
                <ButtonLink
                  aria-label={`${detailsLabel}: ${product.name}`}
                  className="max-[760px]:min-h-[38px] max-[760px]:px-[14px] max-[760px]:text-[13.5px]"
                  href={product.href}
                  size="sm"
                  variant="line"
                >
                  {detailsLabel}
                </ButtonLink>
                <ButtonLink
                  className="max-[760px]:min-h-[38px] max-[760px]:px-[14px] max-[760px]:text-[13.5px]"
                  href={
                    typeof inquiryHref === "string"
                      ? inquiryHref
                      : inquiryHref(product.slug)
                  }
                  size="sm"
                  variant="ink"
                >
                  {inquiryLabel}
                </ButtonLink>
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}

export interface FamilyCardData {
  id: string;
  href: string;
  name: string;
  text: string;
  thumb: string;
  /** The thumb is a photograph: fill the tile. */
  thumbCover?: boolean;
  count?: number;
}

/** Product families as small cards: cut-out, name and one line (coming soon and 404 pages). */
export function FamilyGrid({ families }: { families: FamilyCardData[] }) {
  return (
    <ul className="grid gap-[clamp(10px,1.4vw,16px)] min-[640px]:grid-cols-2 min-[1024px]:grid-cols-3">
      {families.map((family) => (
        <li key={family.id}>
          <NextLink
            className="group flex h-full items-center gap-[16px] rounded-[14px] border border-ov-line bg-ov-card p-[16px] transition-[border-color,box-shadow] duration-300 ease-ov hover:border-ov-line-2 hover:shadow-ov-lift"
            href={family.href}
          >
            <span className="grid h-[72px] w-[72px] flex-none place-items-center overflow-hidden rounded-[12px] bg-ov-soft">
              <img
                alt=""
                className={
                  family.thumbCover
                    ? "h-full w-full object-cover"
                    : "h-[60px] w-[60px] object-contain"
                }
                decoding="async"
                loading="lazy"
                src={family.thumb}
              />
            </span>
            <span className="min-w-0">
              <b className="block text-[16.5px] font-semibold leading-[1.3]">
                {family.name}
              </b>
              <span className="mt-[4px] line-clamp-2 block text-[14px] leading-[1.4] text-ov-muted">
                {family.text}
              </span>
            </span>
          </NextLink>
        </li>
      ))}
    </ul>
  );
}
