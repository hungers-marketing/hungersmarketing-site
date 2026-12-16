import type { Metadata } from 'next';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import ReviewsList from '@/components/public/trust/ReviewsList';
import CredentialsBar from '@/components/public/trust/CredentialsBar';
import CtaBanner from '@/components/public/sections/CtaBanner';
import { PAGE_SEO } from '@/lib/seo';

export const metadata: Metadata = PAGE_SEO.reviews;

export default function ReviewsPage() {
  return (
    <>
      <section className="py-12 bg-[#0A0A0A]">
        <div className="container-max">
          <Breadcrumbs items={[{ name: 'Reviews', path: '/reviews' }]} className="mb-6" />
          <h1 className="font-display text-4xl sm:text-6xl leading-[0.95]">Hungers Marketing client reviews</h1>
          <p className="mt-5 text-white/70 max-w-2xl">
            Feedback from founders, marketing leads and ecommerce operators across the UK, US and UAE.
          </p>
        </div>
      </section>
      <CredentialsBar />
      <ReviewsList heading="Client reviews" />
      <CtaBanner />
    </>
  );
}
