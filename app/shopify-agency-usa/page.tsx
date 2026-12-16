import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LandingPageContent from '@/components/public/landing/LandingPageContent';
import { getMarketPage } from '@/data/markets';
import { landingMetadata } from '@/lib/seo/landing';

const page = getMarketPage('shopify-agency-usa');

export const metadata: Metadata = page ? landingMetadata(page) : {};

export default function MarketPage() {
  if (!page) notFound();
  return <LandingPageContent page={page} />;
}
