'use client';

import { useMemo, useState } from 'react';
import PortfolioCard from '@/components/ui/PortfolioCard';
import CtaBanner from '@/components/public/sections/CtaBanner';
import CaseStudyFeatured from '@/components/public/case-studies/CaseStudyFeatured';
import { PORTFOLIO, PORTFOLIO_SERVICE_FILTERS } from '@/data/portfolio';
import { SITE_STATS } from '@/constants/stats';
import type { PortfolioService } from '@/types';

type FilterKey = (typeof PORTFOLIO_SERVICE_FILTERS)[number]['key'];

const FEATURED_SLUG = 'perfect-white-tee';
const RESULTS = [SITE_STATS.brands, SITE_STATS.adSpend, SITE_STATS.retention, SITE_STATS.roas];

const COUNTS = PORTFOLIO_SERVICE_FILTERS.reduce<Record<string, number>>((acc, f) => {
  acc[f.key] = f.key === 'all' ? PORTFOLIO.length : PORTFOLIO.filter((p) => p.services?.includes(f.key as PortfolioService)).length;
  return acc;
}, {});

export default function CaseStudiesListContent() {
  const [filter, setFilter] = useState<FilterKey>('all');

  const featured = filter === 'all' ? PORTFOLIO.find((p) => p.slug === FEATURED_SLUG) : undefined;
  const grid = useMemo(() => {
    const list = filter === 'all' ? PORTFOLIO : PORTFOLIO.filter((p) => p.services?.includes(filter as PortfolioService));
    return featured ? list.filter((p) => p.slug !== featured.slug) : list;
  }, [filter, featured]);

  return (
    <>
      <section className="py-12 bg-[#0A0A0A] relative overflow-hidden">
        <div className="container-max text-center relative">
          <div className="inline-block px-3 py-1 rounded-full surface-card text-[11px] uppercase tracking-widest mb-5">Case Studies</div>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl max-w-4xl mx-auto">
            E-commerce Case Studies & <span className="text-brand">Growth Results</span>
          </h1>
          <p className="mt-7 text-white/65 text-base sm:text-lg max-w-2xl mx-auto">
            A snapshot of recent e-commerce growth wins across custom Shopify development, performance marketing, Meta ads, social strategy, and UI/UX design.
          </p>
        </div>
      </section>

      <section className="pb-12">
        <div className="container-max">
          {featured && <CaseStudyFeatured item={featured} />}

          <dl className={`grid grid-cols-2 border-y border-white/10 lg:grid-cols-4 ${featured ? 'mt-12' : ''}`}>
            {RESULTS.map((r, i) => (
              <div
                key={r.label}
                className={`px-4 py-6 text-center ${i % 2 === 1 ? 'border-l border-white/10' : ''} ${i === 2 ? 'lg:border-l lg:border-white/10' : ''} ${i > 1 ? 'border-t border-white/10 lg:border-t-0' : ''}`}
              >
                <dd className="font-display text-3xl text-white sm:text-4xl">{r.display}</dd>
                <dt className="mt-1 text-xs text-white/55 sm:text-sm">{r.label}</dt>
              </div>
            ))}
          </dl>

          <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="Filter case studies by service">
            {PORTFOLIO_SERVICE_FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={filter === f.key}
                onClick={() => setFilter(f.key)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  filter === f.key ? 'bg-brand text-white' : 'border border-white/10 bg-white/5 text-white/70 hover:bg-white/10'
                }`}
              >
                {f.label}
                <span className={`ml-1.5 text-xs ${filter === f.key ? 'text-white/80' : 'text-white/40'}`}>{COUNTS[f.key]}</span>
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {grid.map((item, index) => (
              <PortfolioCard key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
