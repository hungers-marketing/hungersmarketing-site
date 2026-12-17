import { Check, X } from 'lucide-react';
import type { ServiceFitData } from '@/types';

interface ServiceFitSectionProps {
  fit: ServiceFitData;
}

export default function ServiceFitSection({ fit }: ServiceFitSectionProps) {
  return (
    <section className="page-section">
      <div className="container-max">
        <div className="max-w-3xl mb-8">
          <p className="text-xs uppercase tracking-widest text-brand mb-3">Who it&apos;s for</p>
          <h2 className="font-display text-3xl text-white sm:text-4xl">
            How to tell if we are the right partner
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-7">
            <h3 className="font-display text-xl text-white mb-5">A great fit if...</h3>
            <ul className="space-y-4">
              {fit.greatFit.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-white/75">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand">
                    <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-7">
            <h3 className="font-display text-xl text-white mb-5">Not the right fit if...</h3>
            <ul className="space-y-4">
              {fit.notRightFit.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-white/65">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/5 text-white/50">
                    <X size={12} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
