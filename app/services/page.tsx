import type { Metadata } from 'next';
import { PAGE_SEO } from '@/lib/seo';
import ServicesListContent from '@/components/public/services/ServicesListContent';

export const metadata: Metadata = PAGE_SEO.services || {
  title: 'Ecommerce Marketing Services | Hungers Marketing',
  description: 'Specialist e-commerce marketing services for scaling brands.',
};

export default function ServicesPage() {
  return <ServicesListContent />;
}
