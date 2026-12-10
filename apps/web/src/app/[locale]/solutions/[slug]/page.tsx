import {
  SOLUTION_SLUGS,
  isSolutionSlug,
} from "@/app/[locale]/dictionaries/routes";
import {
  CompanyPlaceholder,
  getCompanyPlaceholderMetadata,
} from "@/components/orvibo/company/CompanyPlaceholder";
import { LOCALES } from "@/lib/orvibo/i18n";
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
  return getCompanyPlaceholderMetadata(locale, slug);
}

export default async function SolutionPage({ params }: SolutionPageProps) {
  const { locale, slug } = await params;
  if (!isSolutionSlug(slug)) notFound();
  return <CompanyPlaceholder locale={locale} slug={slug} />;
}
