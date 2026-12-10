import {
  SOLUTION_SLUGS,
  isSolutionSlug,
} from "@/app/[locale]/dictionaries/routes";
import { DevelopersSolution } from "@/components/orvibo/company/solutions/DevelopersSolution";
import { HomesSolution } from "@/components/orvibo/company/solutions/HomesSolution";
import { HospitalitySolution } from "@/components/orvibo/company/solutions/HospitalitySolution";
import { SiteShell } from "@/components/orvibo/layout";
import { companyMetadata } from "@/lib/orvibo/company/page";
import { LOCALES, isLocale } from "@/lib/orvibo/i18n";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface SolutionPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    SOLUTION_SLUGS.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: SolutionPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isSolutionSlug(slug)) return {};
  return companyMetadata(
    slug,
    `/solutions/${slug}`,
  )({
    params: Promise.resolve({ locale }),
  });
}

/** Solutions › Homes, Developers and Hospitality, after global.orvibo.com/solutions/*. */
export default async function SolutionPage({ params }: SolutionPageProps) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isSolutionSlug(slug)) notFound();
  return (
    <SiteShell base={`/${locale}`} header="overlay">
      <div className="ov-page">
        {slug === "homes" ? (
          <HomesSolution locale={locale} />
        ) : slug === "developers" ? (
          <DevelopersSolution locale={locale} />
        ) : (
          <HospitalitySolution locale={locale} />
        )}
      </div>
    </SiteShell>
  );
}
