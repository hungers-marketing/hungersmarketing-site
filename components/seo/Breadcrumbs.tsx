import React from 'react';
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import JsonLd from './JsonLd';
import { buildBreadcrumbSchema } from '@/lib/seo/schema';
import type { BreadcrumbEntry } from '@/types/seo.types';

interface BreadcrumbsProps {
  items: BreadcrumbEntry[];
  includeJsonLd?: boolean;
  className?: string;
}

export default function Breadcrumbs({
  items,
  includeJsonLd = true,
  className = '',
}: BreadcrumbsProps) {
  const fullBreadcrumbs: BreadcrumbEntry[] = [
    { name: 'Home', path: '/' },
    ...items,
  ];

  return (
    <nav
      aria-label="Breadcrumbs"
      className={`flex items-center text-xs text-white/60 overflow-x-auto py-2 ${className}`}
    >
      {includeJsonLd && <JsonLd schema={buildBreadcrumbSchema(fullBreadcrumbs)} />}
      <ol className="flex items-center gap-1.5 whitespace-nowrap">
        <li>
          <Link
            href="/"
            className="flex items-center gap-1 hover:text-brand transition-colors"
          >
            <Home size={12} />
            <span className="sr-only">Home</span>
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              <ChevronRight size={11} className="text-white/60" />
              {isLast ? (
                <span aria-current="page" className="font-semibold text-white/90">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className="hover:text-brand transition-colors"
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
