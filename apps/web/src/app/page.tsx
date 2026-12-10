import { DEFAULT_LOCALE } from "@/lib/orvibo/i18n";
import { redirect } from "next/navigation";

/** The middleware sends `/` to the default locale first; this is a fallback. */
export default function Page() {
  redirect(`/${DEFAULT_LOCALE}`);
}
