import React from 'react';
import { Calendar } from 'lucide-react';

interface LastUpdatedProps {
  date: string;
  prefix?: string;
  className?: string;
}

export default function LastUpdated({
  date,
  prefix = 'Last updated on',
  className = '',
}: LastUpdatedProps) {
  const formattedDate = new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div
      className={`inline-flex items-center gap-1.5 text-xs text-white/60 font-medium ${className}`}
    >
      <Calendar size={13} className="text-brand" />
      <span>
        {prefix} <time dateTime={date} className="text-white/80 font-semibold">{formattedDate}</time>
      </span>
    </div>
  );
}
