'use client';

import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { GENERAL_FAQS } from '@/data/faqs';
import type { FaqItem } from '@/types';

export default function FaqSection({
  items,
  title,
  highlight,
}: {
  items?: FaqItem[];
  title?: string;
  highlight?: string;
}) {
  const data = items || GENERAL_FAQS;
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className="border-t border-white/10 py-16 md:py-24">
      <div className="container-max max-w-4xl">
        <SectionHeader
          eyebrow="FAQ"
          title={title || 'Common questions about working'}
          highlight={highlight || 'with us'}
        />
        <div className="space-y-3">
          {data.map((faq, index) => {
            const isOpen = open === index;
            const panelId = `${baseId}-faq-${index}`;
            return (
              <div
                key={faq.question}
                className="rounded-xl border border-white/10 bg-[#121212]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="font-display text-base font-semibold text-white sm:text-lg">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isOpen
                        ? 'border-brand bg-brand text-white'
                        : 'border-white/15 bg-[#161616] text-white/75'
                    }`}
                    aria-hidden="true"
                  >
                    <Plus
                      size={15}
                      className={`transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}
                    />
                  </span>
                </button>
                <div
                  id={panelId}
                  role="region"
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 text-sm leading-relaxed text-white/70">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
