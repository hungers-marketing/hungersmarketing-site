import { ChevronDown } from 'lucide-react';
import JsonLd from '@/components/seo/JsonLd';
import { buildFaqSchema } from '@/lib/seo/schema';
import type { FaqItem } from '@/types';

interface ServiceFaqSectionProps {
  title: string;
  items: FaqItem[];
}

export default function ServiceFaqSection({ title, items }: ServiceFaqSectionProps) {
  if (!items.length) return null;

  return (
    <section id="faq" className="page-section scroll-mt-32">
      <JsonLd schema={buildFaqSchema(items)} />
      <div className="container-max">
        <div className="max-w-3xl mb-8">
          <p className="text-xs uppercase tracking-widest text-brand mb-3">FAQ</p>
          <h2 className="font-display text-3xl text-white sm:text-4xl">{title}</h2>
          <p className="mt-3 text-sm text-white/65 sm:text-base">
            Straight answers on scope, timelines, ownership, support and reporting.
          </p>
        </div>

        <div className="max-w-4xl space-y-3">
          {items.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-white/10 bg-[#121212] p-5 transition-colors open:border-brand/40 open:bg-[#161616]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm text-white sm:text-base">
                <span>{item.question}</span>
                <span className="shrink-0 rounded-full p-1 text-white/60 transition-transform duration-200 group-open:rotate-180 group-open:text-brand">
                  <ChevronDown size={18} aria-hidden="true" />
                </span>
              </summary>
              <div className="mt-3.5 border-t border-white/10 pt-3.5 text-sm leading-relaxed text-white/70">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
