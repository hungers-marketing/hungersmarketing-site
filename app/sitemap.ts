import type { MetadataRoute } from 'next';
import { BLOG_POSTS } from '@/data/blog';
import { PORTFOLIO } from '@/data/portfolio';
import { PUBLISHED_SERVICES } from '@/data/services';
import { MARKET_PAGES } from '@/data/markets';
import { INDUSTRY_PAGES } from '@/data/industries';
import { SITE_URL } from '@/constants/seo';

/**
 * Indexable pages only. Utility pages (/data-deletion,
 * /user-data-deletion, /blog/category/* listing pages)
 * and unpublished drafts (published: false) are excluded.
 * lastModified values are real content dates; update them only when content changes.
 */
const STATIC_ROUTES: { path: string; lastModified: string; priority: number }[] = [
  { path: '', lastModified: '2026-11-05', priority: 1.0 },
  { path: '/services', lastModified: '2026-12-17', priority: 0.9 },
  { path: '/case-studies', lastModified: '2026-09-25', priority: 0.8 },
  { path: '/reviews', lastModified: '2026-12-16', priority: 0.7 },
  { path: '/blog', lastModified: '2026-12-17', priority: 0.8 },
  { path: '/about', lastModified: '2026-11-05', priority: 0.7 },
  { path: '/author/ali-raza', lastModified: '2026-11-05', priority: 0.5 },
  { path: '/contact', lastModified: '2026-09-01', priority: 0.6 },
  { path: '/get-a-quote', lastModified: '2026-09-01', priority: 0.6 },
  { path: '/book-a-call', lastModified: '2026-09-01', priority: 0.6 },
  { path: '/privacy-policy', lastModified: '2026-01-01', priority: 0.2 },
  { path: '/terms', lastModified: '2026-01-01', priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${SITE_URL}${path}`;

  return [
    ...STATIC_ROUTES.map((r) => ({ url: url(r.path), lastModified: new Date(r.lastModified), priority: r.priority })),
    ...PUBLISHED_SERVICES.map((s) => ({
      url: url(`/services/${s.slug}`),
      lastModified: new Date(s.updatedAt || '2026-09-20'),
      priority: 0.9,
    })),
    ...[...MARKET_PAGES, ...INDUSTRY_PAGES]
      .filter((p) => p.published)
      .map((p) => ({ url: url(p.path), lastModified: new Date(p.updatedAt), priority: 0.9 })),
    ...PORTFOLIO.map((item) => ({ url: url(`/case-studies/${item.slug}`), lastModified: new Date('2026-09-25'), priority: 0.7 })),
    ...BLOG_POSTS.map((post) => ({
      url: url(`/blog/${post.slug}`),
      lastModified: new Date(post.dateModified || post.publishedAt),
      priority: 0.7,
    })),
  ];
}
