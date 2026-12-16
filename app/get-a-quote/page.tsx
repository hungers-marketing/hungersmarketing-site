import type { Metadata } from 'next';
import { PAGE_SEO } from '@/lib/seo';
import GetAQuotePageContent from '@/components/public/get-a-quote/GetAQuotePageContent';

export const metadata: Metadata = PAGE_SEO.quote || {
  title: 'Get a Quote | Hungers Marketing',
  description: 'Request a free, custom quote for your e-commerce growth project.',
};

export default function GetAQuotePage() {
  return <GetAQuotePageContent />;
}
