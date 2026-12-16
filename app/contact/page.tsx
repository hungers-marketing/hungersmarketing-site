import type { Metadata } from 'next';
import { PAGE_SEO } from '@/lib/seo';
import ContactPageContent from '@/components/public/contact/ContactPageContent';

export const metadata: Metadata = PAGE_SEO.contact;

export default function ContactPage() {
  return <ContactPageContent />;
}
