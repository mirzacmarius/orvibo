import { redirect } from "next/navigation";
import { DEFAULT_LOCALE } from "@/lib/orvibo/i18n";

/** The middleware sends `/` to the default locale first; this is a fallback. */
export default function Page() {
  redirect(`/${DEFAULT_LOCALE}`);
}
