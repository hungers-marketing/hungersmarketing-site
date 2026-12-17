'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import BlogCard from '@/components/ui/BlogCard';
import CtaBanner from '@/components/public/sections/CtaBanner';
import BlogFeaturedCard from '@/components/public/blog/BlogFeaturedCard';
import BlogNewsletterStrip from '@/components/public/blog/BlogNewsletterStrip';
import { BLOG_POSTS, BLOG_CATEGORIES } from '@/data/blog';

type Category = (typeof BLOG_CATEGORIES)[number];

const SORTED = [...BLOG_POSTS].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

const COUNTS = BLOG_CATEGORIES.reduce<Record<string, number>>((acc, c) => {
  acc[c] = c === 'All' ? SORTED.length : SORTED.filter((p) => p.category === c).length;
  return acc;
}, {});

export default function BlogListContent() {
  const [filter, setFilter] = useState<Category>('All');
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    let list = filter === 'All' ? SORTED : SORTED.filter((p) => p.category === filter);
    if (q.trim()) {
      const t = q.toLowerCase();
      list = list.filter((p) => p.title.toLowerCase().includes(t) || p.excerpt.toLowerCase().includes(t));
    }
    return list;
  }, [filter, q]);

  // the latest post is featured only on the unfiltered view
  const showFeatured = filter === 'All' && !q.trim() && filtered.length > 0;
  const featured = showFeatured ? filtered[0] : null;
  const grid = showFeatured ? filtered.slice(1) : filtered;

  return (
    <>
      <section className="bg-[#0A0A0A] relative">
        <div className="blog-page text-center">
          <div className="inline-block px-3 py-1 rounded-full surface-card text-[11px] uppercase tracking-widest mb-5">Insights</div>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl max-w-4xl mx-auto">The <span className="text-brand">Hungers Journal</span></h1>
          <p className="mt-7 text-white/65 text-base sm:text-lg max-w-2xl mx-auto">Playbooks, frameworks and behind-the-scenes notes from operators in the trenches.</p>
        </div>
      </section>

      <section>
        <div className="blog-page !pt-0">
          {featured && <BlogFeaturedCard post={featured} />}

          <div className={`flex flex-col gap-4 border-b border-white/10 pb-5 lg:flex-row lg:items-center lg:justify-between ${featured ? 'mt-14' : ''}`}>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Blog categories">
              {BLOG_CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={filter === c}
                  onClick={() => setFilter(c)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    filter === c
                      ? 'bg-brand text-white'
                      : 'border border-white/10 bg-white/5 text-white/70 hover:bg-white/10'
                  }`}
                >
                  {c}
                  <span className={`ml-1.5 text-xs ${filter === c ? 'text-white/80' : 'text-white/40'}`}>{COUNTS[c]}</span>
                </button>
              ))}
            </div>
            <div className="relative w-full lg:max-w-xs">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60" size={16} aria-hidden="true" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles..." className="field pl-11" aria-label="Search articles" />
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {grid.map((p, i) => (
              <BlogCard key={p.slug} post={p} index={i} />
            ))}
          </div>
          {filtered.length === 0 && <div className="py-16 text-center text-white/55">No articles match your search.</div>}

          <BlogNewsletterStrip />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
