'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'included', label: 'Included' },
  { id: 'ai', label: 'AI' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'faq', label: 'FAQ' },
] as const;

export default function ServiceStickyNav() {
  const [activeId, setActiveId] = useState<string>('overview');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="hidden lg:block sticky top-16 z-30 bg-[#0A0A0A]/90 backdrop-blur-md border-y border-white/10">
      <div className="container-max h-12 flex items-center justify-between gap-6">
        <nav aria-label="On this page" className="flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`text-sm transition-colors ${
                  isActive ? 'text-brand' : 'text-white/65 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
        <Link href="/book-a-call" className="text-xs text-brand hover:text-brand-hover hover:underline">
          Book a free review
        </Link>
      </div>
    </div>
  );
}
