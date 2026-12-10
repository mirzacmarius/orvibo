import { ContactBand } from "@/components/orvibo/sections/site/ContactBand";
import { whatsappLink } from "@/lib/orvibo/company/contact";
import type { CommonCopy } from "@/lib/orvibo/company/copy";
import { WhatsAppButton } from "./parts";

/** The dark "Planning a project?" band of the company pages, with WhatsApp beside the main button. */
export function CompanyContactBand({
  copy,
  common,
  href,
}: {
  copy: { eyebrow?: string; title?: string; lead?: string; cta: string };
  common: CommonCopy;
  href: string;
}) {
  return (
    <ContactBand
      cta={copy.cta}
      eyebrow={copy.eyebrow ?? ""}
      href={href}
      lead={copy.lead ?? ""}
      secondary={
        <WhatsAppButton
          dark
          href={whatsappLink(common.whatsappHello)}
          label={common.whatsapp}
        />
      }
      title={copy.title ?? ""}
    />
  );
}
