/**
 * ORVIBO's international contact details, as global.orvibo.com lists them
 * (Marius chose ORVIBO's own details for the company pages; swap them here
 * for a local office's).
 */
export const ORVIBO_CONTACT = {
  /** WhatsApp number, digits only, for `wa.me` links. */
  whatsapp: "8618126241078",
  whatsappLabel: "+86 181 2624 1078",
  sales: "sales@orvibo.com",
  marketing: "marketing@orvibo.com",
  support: "support@orvibo.com",
  appStore: "https://apps.apple.com/app/id1002853448",
  googlePlay:
    "https://play.google.com/store/apps/details?id=com.orvibo.homemate",
} as const;

/**
 * Text for a mail or chat app: the page copy keeps words joined with
 * non-breaking hyphens and spaces (U+2011, U+00A0), which some apps show
 * as boxes, so they go back to plain ones.
 */
function plain(text: string): string {
  return encodeURIComponent(
    text.replaceAll("‑", "-").replaceAll(/[\u00A0\u202F]/g, " "),
  );
}

/** A WhatsApp chat with ORVIBO's international team, with `text` typed in. */
export function whatsappLink(text?: string): string {
  const base = `https://wa.me/${ORVIBO_CONTACT.whatsapp}`;
  return text ? `${base}?text=${plain(text)}` : base;
}

/** A `mailto:` link with a subject and a body filled in. */
export function mailtoLink(to: string, subject?: string, body?: string) {
  const query = [
    subject ? `subject=${plain(subject)}` : "",
    body ? `body=${plain(body)}` : "",
  ]
    .filter(Boolean)
    .join("&");
  return `mailto:${to}${query ? `?${query}` : ""}`;
}
