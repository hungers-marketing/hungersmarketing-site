import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { EXPERIENCE, SITE_STATS, STATS } from '@/constants/stats';

const DIFFERENTIATORS = [
  'One team for your Shopify store, paid media, email, and conversion tracking.',
  `Shopify Partner team with ${EXPERIENCE} and ${SITE_STATS.brands.display} brands worked with.`,
  'UK office in Wolverhampton and delivery team in Lahore with daily UK, US and UAE overlap.',
  'Weekly written updates, clean code handoff, and full client ownership of stores and ad accounts.',
];

export default function WhyHungersSection() {
  return (
    <section className="border-t border-white/10 py-16 md:py-24">
      <div className="container-max">
        <div className="rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-10 lg:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                Why Hungers Marketing
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl leading-[1.08]">
                One team for your store and your ads
              </h2>
              <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-white/70">
                Most ecommerce brands split development and paid media across separate agencies. We keep Shopify engineering, design, Meta and Google ads, and Klaviyo under one roof so every campaign lands on a fast, conversion-ready store.
              </p>

              <ul className="mt-7 space-y-3.5">
                {DIFFERENTIATORS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand">
                      <Check size={13} strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span className="text-sm leading-relaxed text-white/80 sm:text-base">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/about" className="btn btn-ghost">
                  Meet the team <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/10 bg-[#0A0A0A] p-5 sm:p-6"
                >
                  <div className="font-accent text-3xl font-bold leading-none text-brand sm:text-4xl">
                    {stat.prefix ?? ''}
                    {stat.value}
                    {stat.suffix ?? ''}
                  </div>
                  <div className="mt-2 text-xs text-white/65">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
