import type { RelatedLinksProps } from '@/types';
import Link from 'next/link';

export default function RelatedLinks({ eyebrow, title, items }: RelatedLinksProps) {
  if (!items.length) return null;

  return (
    <section className="py-12">
      <div className="container-max">
        <div className="mb-5 text-[11px] font-bold uppercase tracking-widest text-brand">{eyebrow}</div>
        <h2 className="font-display text-2xl sm:text-3xl mb-6">{title}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-brand/40 hover:bg-white/[0.05]">
              <h3 className="font-display text-lg text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{item.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
