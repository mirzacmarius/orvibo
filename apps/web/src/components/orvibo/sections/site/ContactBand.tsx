import type { ReactNode } from "react";
import { ButtonLink } from "../../ui/siteButton";

interface ContactBandProps {
  eyebrow: string;
  title: string;
  lead: string;
  cta: string;
  href: string;
  /** A second, outlined button. */
  secondary?: ReactNode;
}

/** The dark "Planning a project?" band at the bottom of most pages. */
export function ContactBand({
  eyebrow,
  title,
  lead,
  cta,
  href,
  secondary,
}: ContactBandProps) {
  return (
    <section
      aria-labelledby="ov-contact-band"
      className="bg-ov-dark py-[clamp(64px,9vw,120px)] text-white"
    >
      <div className="ov-wrap grid items-end gap-x-[clamp(32px,6vw,96px)] gap-y-[24px] min-[1024px]:grid-cols-[minmax(0,1.3fr)_auto]">
        <div>
          <p className="ov-eyebrow mb-[20px] text-ov-gold-2">{eyebrow}</p>
          <h2 className="ov-h2" id="ov-contact-band">
            {title}
          </h2>
          <p className="ov-lead mt-[14px] max-w-[52ch] text-[#d0d3d6]">
            {lead}
          </p>
        </div>
        <div className="flex flex-wrap gap-[12px] pb-[6px] min-[1024px]:justify-end">
          <ButtonLink href={href} variant="light">
            {cta}
          </ButtonLink>
          {secondary}
        </div>
      </div>
    </section>
  );
}
