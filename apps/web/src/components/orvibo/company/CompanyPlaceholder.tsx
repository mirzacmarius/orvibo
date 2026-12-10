import {
  type CompanySlug,
  formatPageTitle,
  getCompanyPageCopy,
  getDictionary,
  isLocale,
} from "@/app/[locale]/dictionaries";
import { OrviboPageShell } from "@/components/orvibo/OrviboPageShell";
import { PLACEHOLDER_ROBOTS } from "@/lib/orvibo/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface CompanyPageProps {
  params: Promise<{ locale: string }>;
}

/**
 * Metadata for a company page that still shows the "coming soon" shell. It
 * stays noindex and out of the sitemap until the page is built.
 */
export async function getCompanyPlaceholderMetadata(
  locale: string,
  slug: CompanySlug,
): Promise<Metadata> {
  if (!isLocale(locale)) return {};
  const copy = getCompanyPageCopy(await getDictionary(locale), slug);
  return {
    title: formatPageTitle(copy.meta.title),
    description: copy.meta.description,
    robots: PLACEHOLDER_ROBOTS,
  };
}

/** The "coming soon" shell for a company page that is not built yet. */
export async function CompanyPlaceholder({
  locale,
  slug,
}: {
  locale: string;
  slug: CompanySlug;
}) {
  if (!isLocale(locale)) notFound();
  const copy = getCompanyPageCopy(await getDictionary(locale), slug);
  return <OrviboPageShell locale={locale} copy={copy} />;
}

/** `generateMetadata` for a company route that is still a placeholder. */
export function companyPlaceholderMetadata(slug: CompanySlug) {
  return async ({ params }: CompanyPageProps) =>
    getCompanyPlaceholderMetadata((await params).locale, slug);
}

/** Default export for a company route that is still a placeholder. */
export function companyPlaceholderPage(slug: CompanySlug) {
  return async function CompanyPlaceholderPage({ params }: CompanyPageProps) {
    return <CompanyPlaceholder locale={(await params).locale} slug={slug} />;
  };
}
