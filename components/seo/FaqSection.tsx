import React from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import JsonLd from './JsonLd';
import { buildFaqSchema } from '@/lib/seo/schema';
import type { FaqItemEntry } from '@/types/seo.types';

interface FaqSectionProps {
  title?: string;
  subtitle?: string;
  items: FaqItemEntry[];
  includeJsonLd?: boolean;
  className?: string;
}

/**
 * FaqSection
 * Renders native <details>/<summary> accordion markup so answers are 100% visible
 * in server-rendered "View Source" HTML for search bots and AI answer engines.
 */
export default function FaqSection({
  title = 'Frequently Asked Questions',
  subtitle = 'Everything you need to know about our growth frameworks and delivery.',
  items,
  includeJsonLd = true,
  className = '',
}: FaqSectionProps) {
  if (!items || !items.length) return null;

  return (
    <section className={`py-12 ${className}`}>
      {includeJsonLd && <JsonLd schema={buildFaqSchema(items)} />}
      <div className="container-max">
        <div className="mb-8 text-center max-w-2xl mx-auto">
          <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand">
            <HelpCircle size={14} /> Direct Answers
          </div>
          <h2 className="font-display text-2xl sm:text-4xl text-white">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 text-xs sm:text-sm text-white/60">
              {subtitle}
            </p>
          )}
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {items.map((item, idx) => (
            <details
              key={idx}
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5 transition-colors open:bg-white/[0.04] open:border-brand/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-sm sm:text-base text-white">
                <span>{item.question}</span>
                <span className="shrink-0 rounded-full p-1 text-white/60 group-open:rotate-180 group-open:text-brand transition-transform duration-200">
                  <ChevronDown size={18} />
                </span>
              </summary>
              <div className="mt-3.5 border-t border-white/5 pt-3.5 text-xs sm:text-sm text-white/70 leading-relaxed">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
