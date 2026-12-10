import { ORVIBO_CONTACT, whatsappLink } from "@/lib/orvibo/company/contact";
import { cn } from "@v1/ui/utils";
import { MailIcon, PinIcon, WhatsAppIcon } from "./icons";
import { Eyebrow } from "./parts";

interface WaysCopy {
  eyebrow?: string;
  title?: string;
  lead?: string;
  /** WhatsApp, business email and headquarters, in this order. */
  ways: { label: string; value: string }[];
}

/** The left column of an inquiry section: heading and ORVIBO's WhatsApp, email and address. */
export function ContactWays({
  copy,
  dark = false,
}: {
  copy: WaysCopy;
  dark?: boolean;
}) {
  const [whatsapp, email, office] = copy.ways;
  const way = cn(
    "flex items-start gap-[14px] rounded-[16px] border px-[18px] py-[16px]",
    dark ? "border-[rgba(255,255,255,0.12)]" : "border-ov-line bg-white",
  );
  const value = cn("text-[15px]", dark ? "text-ov-on-2" : "text-ov-muted");
  const icon = "mt-[2px] size-[22px] flex-none text-ov-gold";
  return (
    <div>
      {copy.eyebrow ? <Eyebrow dark={dark}>{copy.eyebrow}</Eyebrow> : null}
      {copy.title ? <h2 className="ov-h2">{copy.title}</h2> : null}
      {copy.lead ? (
        <p
          className={cn(
            "ov-lead mt-[16px] max-w-[62ch]",
            dark ? "text-ov-on-2" : "text-ov-muted",
          )}
        >
          {copy.lead}
        </p>
      ) : null}
      <ul className="mt-[30px] flex flex-col gap-[14px]">
        {whatsapp ? (
          <li className={way}>
            <WhatsAppIcon className={icon} />
            <div>
              <b className="block text-[16px] font-semibold">
                {whatsapp.label}
              </b>
              <a
                className={cn(value, "hover:underline")}
                href={whatsappLink()}
                rel="noreferrer noopener"
                target="_blank"
              >
                {ORVIBO_CONTACT.whatsappLabel}
              </a>
            </div>
          </li>
        ) : null}
        {email ? (
          <li className={way}>
            <MailIcon className={icon} />
            <div>
              <b className="block text-[16px] font-semibold">{email.label}</b>
              <a
                className={cn(value, "hover:underline")}
                href={`mailto:${ORVIBO_CONTACT.sales}`}
              >
                {ORVIBO_CONTACT.sales}
              </a>
            </div>
          </li>
        ) : null}
        {office ? (
          <li className={way}>
            <PinIcon className={icon} />
            <div>
              <b className="block text-[16px] font-semibold">{office.label}</b>
              <span className={value}>{office.value}</span>
            </div>
          </li>
        ) : null}
      </ul>
    </div>
  );
}
