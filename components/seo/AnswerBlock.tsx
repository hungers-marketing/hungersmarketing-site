import React from 'react';
import { Info } from 'lucide-react';

interface AnswerBlockProps {
  summary: string;
  label?: string;
  className?: string;
}

/**
 * AnswerBlock (TL;DR / Quick Answer)
 * Provides a high-density 40-60 word plain text summary right below the H1/question.
 * Purpose-built for AI Answer Engines (Google AI Overviews, SearchGPT, Perplexity).
 */
export default function AnswerBlock({
  summary,
  label = 'Quick Answer / Key Takeaway',
  className = '',
}: AnswerBlockProps) {
  return (
    <aside
      aria-label={label}
      className={`my-6 rounded-2xl border border-brand/25 bg-gradient-to-br from-brand/10 via-black/40 to-black/60 p-5 sm:p-6 ${className}`}
    >
      <div className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand">
        <Info size={14} className="text-brand" />
        <span>{label}</span>
      </div>
      <p className="text-base sm:text-lg font-medium leading-relaxed text-white/90">
        {summary}
      </p>
    </aside>
  );
}
