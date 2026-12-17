import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { EXPERIENCE, STATS } from '@/constants/stats';
import HeroWorkStack from './HeroWorkStack';

export default function HeroSection() {
  return (
    <section className="home-section bg-[#0A0A0A] !pt-28 md:!pt-32">
      <div className="container-max grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-brand">
            Shopify Partner · UK, USA &amp; UAE
          </p>
          <h1 className="font-display text-4xl text-white md:text-5xl lg:text-6xl">
            Shopify stores and paid media that grow ecommerce brands
          </h1>
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-white/70 sm:text-lg">
            We design, build and market Shopify stores from our UK office in Wolverhampton and delivery team in Lahore.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link href="/book-a-call" className="btn btn-primary">
              Book a free store review <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/case-studies" className="btn btn-ghost">
              See our work
            </Link>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6">
            <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="font-accent text-2xl font-bold leading-none text-white sm:text-3xl">
                    {stat.prefix ?? ''}
                    {stat.value}
                    {stat.suffix ?? ''}
                  </div>
                  <div className="mt-1.5 text-xs text-white/60">{stat.label}</div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-white/60">
              {EXPERIENCE} · Founded 2022 · Shopify Partner
            </p>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[560px] lg:col-span-6 lg:max-w-none">
          <HeroWorkStack />
        </div>
      </div>
    </section>
  );
}
