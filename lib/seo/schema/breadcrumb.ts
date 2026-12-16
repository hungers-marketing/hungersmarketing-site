import type { BreadcrumbList, WithContext } from 'schema-dts';
import { SITE_URL } from '@/constants/seo';
import type { BreadcrumbEntry } from '@/types/seo.types';

export function buildBreadcrumbSchema(items: BreadcrumbEntry[]): WithContext<BreadcrumbList> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => {
      const itemUrl = item.path.startsWith('http')
        ? item.path
        : item.path === '/'
          ? `${SITE_URL}/`
          : `${SITE_URL}${item.path.startsWith('/') ? item.path : `/${item.path}`}`;

      return {
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: itemUrl,
      };
    }),
  };
}
