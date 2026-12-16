import type { Metadata } from 'next';
import { PAGE_SEO } from '@/lib/seo';
import BookACallContent from '@/components/public/book-a-call/BookACallContent';

export const metadata: Metadata = PAGE_SEO.bookCall;

export default function BookACallPage() {
  return <BookACallContent />;
}
