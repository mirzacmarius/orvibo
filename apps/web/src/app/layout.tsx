import "@v1/ui/globals.css";
import { Provider as AnalyticsProvider } from "@v1/analytics/client";
import { cn } from "@v1/ui/utils";
import type { Metadata } from "next";
import { Instrument_Sans, Inter } from "next/font/google";
import { DEFAULT_LOCALE, LOCALE_LANG } from "@/lib/orvibo/i18n";
import { SITE_URL } from "@/lib/orvibo/site";

/**
 * The site's font, as on global.orvibo.com (variable, 400–700). latin-ext
 * covers the Romanian diacritics (ă â î ș ț).
 */
const instrumentSans = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-instrument",
  display: "swap",
});

/** Text inside the product pages copied from orvibo.com, laid out for it. */
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "ORVIBO",
  description: "ORVIBO whole-home smart living and product experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={LOCALE_LANG[DEFAULT_LOCALE]} suppressHydrationWarning>
      <body
        className={cn(
          `${instrumentSans.variable} ${inter.variable}`,
          "antialiased",
        )}
      >
        {children}

        {/* OpenPanel only loads once a client id is configured. */}
        {process.env.NEXT_PUBLIC_OPENPANEL_CLIENT_ID ? (
          <AnalyticsProvider />
        ) : null}
      </body>
    </html>
  );
}
