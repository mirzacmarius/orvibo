import { cn } from "@v1/ui/utils";
import type { SiteImage } from "@/lib/orvibo/siteMedia";

interface SiteImgProps {
  image: SiteImage;
  alt: string;
  className?: string;
  /** `sizes` for the `srcSet`; full width by default. */
  sizes?: string;
  priority?: boolean;
}

/** A photograph from `public/site/` that covers its frame. */
export function SiteImg({
  image,
  alt,
  className,
  sizes = "100vw",
  priority = false,
}: SiteImgProps) {
  return (
    <img
      alt={alt}
      className={cn("h-full w-full object-cover", className)}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
      height={image.height}
      loading={priority ? "eager" : "lazy"}
      sizes={image.srcSet ? sizes : undefined}
      src={image.src}
      srcSet={image.srcSet}
      style={image.position ? { objectPosition: image.position } : undefined}
      width={image.width}
    />
  );
}
