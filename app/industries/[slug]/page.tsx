import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LandingPageContent from '@/components/public/landing/LandingPageContent';
import { INDUSTRY_PAGES, getIndustryPage } from '@/data/industries';
import { landingMetadata } from '@/lib/seo/landing';
import type { SlugPageParamsProps } from '@/types';

export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRY_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: SlugPageParamsProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getIndustryPage(slug);
  return page ? landingMetadata(page) : {};
}

export default async function IndustryPage({ params }: SlugPageParamsProps) {
  const { slug } = await params;
  const page = getIndustryPage(slug);
  if (!page) notFound();
  return <LandingPageContent page={page} />;
}
