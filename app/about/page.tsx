import type { Metadata } from 'next';
import { PAGE_SEO } from '@/lib/seo';
import AboutPageContent from '@/components/public/about/AboutPageContent';

export const metadata: Metadata = PAGE_SEO.about;

export default function AboutPage() {
  return <AboutPageContent />;
}
