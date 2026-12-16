'use client';

import { Star } from 'lucide-react';
import type { TestimonialCardProps } from '@/types';
import { cn } from '@/lib/utils';

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export default function TestimonialCard({ t, testimonial, className }: TestimonialCardProps) {
  const item = testimonial ?? t;

  if (!item) return null;

  const initials = getInitials(item.name);
  const subtitle = item.course ?? [item.role, item.company].filter(Boolean).join(', ');
  const quote = item.text ?? item.quote;
  const badge = item.badge ?? item.result;

  return (
    <article
      className={cn(
        'flex h-full flex-col justify-between gap-5 rounded-xl border border-white/10 bg-[#121212] p-6 transition-colors duration-200 hover:border-white/20',
        className
      )}
    >
      <div>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-0.5" aria-label={`${item.rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={14}
                className={cn(
                  i < item.rating ? 'fill-brand text-brand' : 'text-white/20'
                )}
                aria-hidden="true"
              />
            ))}
          </div>
          {badge ? (
            <span className="rounded-full border border-brand/25 bg-brand/10 px-2.5 py-0.5 text-xs font-semibold text-brand">
              {badge}
            </span>
          ) : null}
        </div>

        <blockquote className="text-sm leading-relaxed text-white/80">
          &ldquo;{quote}&rdquo;
        </blockquote>
      </div>

      <div className="flex items-center gap-3 border-t border-white/10 pt-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#161616] text-xs font-semibold text-white">
          {initials}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">{item.name}</p>
          <p className="truncate text-xs text-white/60">{subtitle}</p>
        </div>
      </div>
    </article>
  );
}
