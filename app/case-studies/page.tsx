import type { Metadata } from 'next';
import { PAGE_SEO } from '@/lib/seo';
import CaseStudiesListContent from '@/components/public/case-studies/CaseStudiesListContent';

export const metadata: Metadata = PAGE_SEO.portfolio || {
  title: 'Case Studies & Results | Hungers Marketing',
  description: 'Recent e-commerce growth wins across custom Shopify development, performance marketing, and design.',
};

export default function PortfolioPage() {
  return <CaseStudiesListContent />;
}
