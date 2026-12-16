'use client';

import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import BlogCard from '@/components/ui/BlogCard';
import CtaBanner from '@/components/public/sections/CtaBanner';
import { BLOG_POSTS, BLOG_CATEGORIES } from '@/data/blog';

export default function BlogListContent() {
  const [filter, setFilter] = useState<typeof BLOG_CATEGORIES[number]>('All');
  const [q, setQ] = useState('');
  const filtered = useMemo(() => {
    let list = filter === 'All' ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === filter);
    if (q.trim()) {
      const t = q.toLowerCase();
      list = list.filter((p) => p.title.toLowerCase().includes(t) || p.excerpt.toLowerCase().includes(t));
    }
    return list;
  }, [filter, q]);

  return (
    <>
      <section className="bg-[#0A0A0A] relative">
        <div className="blog-page text-center">
          <div className="inline-block px-3 py-1 rounded-full surface-card text-[11px] uppercase tracking-widest mb-5">Insights</div>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[0.95] max-w-4xl mx-auto">The <span className="text-brand">Hungers Journal</span></h1>
          <p className="mt-7 text-white/65 text-base sm:text-lg max-w-2xl mx-auto">Playbooks, frameworks and behind-the-scenes notes from operators in the trenches.</p>
        </div>
      </section>

      <section>
        <div className="blog-page">
          <div className="max-w-md mx-auto mb-8 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60" size={16} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles..." className="field pl-11" aria-label="Search" />
          </div>
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {BLOG_CATEGORIES.map((c) => (
              <button key={c} onClick={() => setFilter(c)} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${filter === c ? 'bg-brand text-white shadow-lg shadow-brand/30' : 'bg-white/5 text-white/70 border border-white/10 hover:bg-white/10'}`}>{c}</button>
            ))}
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((p, i) => (<BlogCard key={p.slug} post={p} index={i} />))}
          </div>
          {filtered.length === 0 && <div className="text-center py-16 text-white/55">No articles match your search.</div>}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
