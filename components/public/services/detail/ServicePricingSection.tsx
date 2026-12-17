import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import type { PricingPackage } from '@/types';

interface ServicePricingSectionProps {
  showPricing?: boolean;
  heading?: string;
  note?: string;
  packages: PricingPackage[];
}

/**
 * Pricing section kept ready for future activation.
 * Renders nothing while showPricing is false (the default).
 */
export default function ServicePricingSection({
  showPricing = false,
  heading,
  note,
  packages,
}: ServicePricingSectionProps) {
  if (!showPricing || !packages.length) return null;

  return (
    <section className="page-section">
      <div className="container-max">
        <div className="max-w-3xl mb-8">
          <p className="text-xs uppercase tracking-widest text-brand mb-3">Pricing</p>
          <h2 className="font-display text-3xl text-white sm:text-4xl">
            {heading || 'Project and retainer packages'}
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3 items-stretch">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`rounded-2xl p-6 sm:p-7 h-full flex flex-col border ${
                pkg.highlighted
                  ? 'bg-brand border-brand text-white'
                  : 'bg-[#121212] border-white/10 text-white'
              }`}
            >
              <h3 className="font-display text-xl mb-1">{pkg.name}</h3>
              <p className={`text-sm mb-5 ${pkg.highlighted ? 'text-white/85' : 'text-white/60'}`}>
                {pkg.description}
              </p>
              <div className="font-accent text-3xl mb-5">{pkg.gbpPrice || pkg.price}</div>
              <ul className="space-y-2.5 mb-7 flex-1">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm">
                    <Check
                      size={14}
                      className={`mt-0.5 shrink-0 ${pkg.highlighted ? 'text-white' : 'text-brand'}`}
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                    <span className={pkg.highlighted ? 'text-white/90' : 'text-white/75'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/book-a-call"
                className={`btn w-full justify-center ${pkg.highlighted ? 'btn-dark' : 'btn-primary'}`}
              >
                {pkg.cta || 'Book a free review'} <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>

        {note ? (
          <p className="mt-6 text-center text-sm text-white/60 max-w-3xl mx-auto">{note}</p>
        ) : null}
      </div>
    </section>
  );
}
