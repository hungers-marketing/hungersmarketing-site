import Link from 'next/link';
import { getPortfolioBySlug } from '@/data/portfolio';
import { CASE_STUDY_SCOPE } from '@/data/proof';
import type { PortfolioItem } from '@/types';

/** Linked case studies described by project scope (not unverified result metrics). */
export default function CaseStudyLinks({ slugs, title = 'Related case studies' }: { slugs?: string[]; title?: string }) {
  const items = (slugs || [])
    .map((slug) => getPortfolioBySlug(slug))
    .filter((item): item is PortfolioItem => Boolean(item));
  if (!items.length) return null;
  return (
    <section className="py-12">
      <div className="container-max">
        <h2 className="font-display text-2xl sm:text-3xl mb-6">{title}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {items.map((item) => (
            <Link key={item.slug} href={`/case-studies/${item.slug}`} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-brand/40">
              <div className="text-[11px] font-bold uppercase tracking-widest text-brand mb-2">{item.category}</div>
              <h3 className="font-display text-lg text-white">{item.title} case study</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{CASE_STUDY_SCOPE[item.slug] || item.result}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
