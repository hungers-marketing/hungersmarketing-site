import { SITE_STATS } from '@/constants/stats';

const ITEMS = [SITE_STATS.brands, SITE_STATS.adSpend, SITE_STATS.retention, SITE_STATS.roas];

export default function AboutNumbers() {
  return (
    <section className="page-section">
      <div className="container-max">
        <dl className="grid grid-cols-2 border-y border-white/10 lg:grid-cols-4">
          {ITEMS.map((item, i) => (
            <div
              key={item.label}
              className={`px-4 py-8 text-center sm:px-6 ${i > 0 ? 'lg:border-l lg:border-white/10' : ''} ${i % 2 === 1 ? 'border-l border-white/10' : ''} ${i > 1 ? 'border-t border-white/10 lg:border-t-0' : ''}`}
            >
              <dd className="font-display text-4xl text-white sm:text-5xl">{item.display}</dd>
              <dt className="mt-2 text-sm text-white/60">{item.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
