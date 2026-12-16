import React from 'react';
import { List } from 'lucide-react';

interface TocHeading {
  id: string;
  text: string;
  level?: 2 | 3;
}

interface TableOfContentsProps {
  headings: TocHeading[];
  className?: string;
}

export default function TableOfContents({
  headings,
  className = '',
}: TableOfContentsProps) {
  if (!headings || !headings.length) return null;

  return (
    <nav
      aria-label="Table of Contents"
      className={`my-6 rounded-2xl border border-white/10 bg-white/[0.02] p-5 ${className}`}
    >
      <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand">
        <List size={14} className="text-brand" />
        <span>In This Guide</span>
      </div>
      <ol className="space-y-2 text-xs sm:text-sm">
        {headings.map((h) => (
          <li
            key={h.id}
            className={h.level === 3 ? 'ml-4 list-[circle] text-white/60' : 'text-white/80 font-medium'}
          >
            <a
              href={`#${h.id}`}
              className="hover:text-brand transition-colors underline-offset-4 hover:underline"
            >
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
