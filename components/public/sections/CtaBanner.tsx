import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function CtaBanner() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-max">
        <div className="rounded-2xl border border-white/10 bg-[#121212] p-8 text-center sm:p-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-brand">
            Free store audit
          </p>
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.08]">
            Book a free 20-minute store review
          </h2>
          <p className="mx-auto mt-4 max-w-[56ch] text-base leading-relaxed text-white/70">
            We will review your Shopify theme, conversion funnel, and ad tracking and share practical next steps — no obligation.
          </p>
          <div className="mt-8 flex justify-center">
            <Link href="/book-a-call" className="btn btn-primary">
              Book your store review <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
