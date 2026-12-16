'use client';

import { useMemo, useState } from 'react';
import PortfolioCard from '@/components/ui/PortfolioCard';
import CtaBanner from '@/components/public/sections/CtaBanner';
import { PORTFOLIO, PORTFOLIO_CATEGORIES } from '@/data/portfolio';

export default function CaseStudiesListContent() {
  const [filter, setFilter] = useState<typeof PORTFOLIO_CATEGORIES[number]>('All');
  const filtered = useMemo(
    () => (filter === 'All' ? PORTFOLIO : PORTFOLIO.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <>
      <section className="py-12 bg-[#0A0A0A] relative overflow-hidden">
        <div className="container-max text-center relative">
          <div className="inline-block px-3 py-1 rounded-full surface-card text-[11px] uppercase tracking-widest mb-5">Case Studies</div>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[0.95] max-w-4xl mx-auto">
            E-commerce Case Studies & <span className="text-brand">Growth Results</span>
          </h1>
          <p className="mt-7 text-white/65 text-base sm:text-lg max-w-2xl mx-auto">
            A snapshot of recent e-commerce growth wins across custom Shopify development, performance marketing, Meta ads, social strategy, and UI/UX design.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container-max">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {PORTFOLIO_CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${filter === category ? 'bg-brand text-white shadow-lg shadow-brand/30' : 'bg-white/5 text-white/70 border border-white/10 hover:bg-white/10'}`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((item, index) => <PortfolioCard key={item.id} item={item} index={index} />)}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
