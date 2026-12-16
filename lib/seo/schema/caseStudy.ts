import type { CreativeWork, WithContext } from 'schema-dts';
import { SITE_NAME, SITE_URL } from '@/constants/seo';
import type { PortfolioItem } from '@/types';

export function buildCaseStudySchema(item: PortfolioItem): WithContext<CreativeWork> {
  const caseUrl = `${SITE_URL}/case-studies/${item.slug}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${caseUrl}/#case-study`,
    name: `${item.title} Case Study`,
    headline: `${item.title} - ${item.metric}`,
    description: item.description,
    url: caseUrl,
    creator: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
    },
    about: {
      '@type': 'Organization',
      name: item.client,
    },
    keywords: item.tags ? item.tags.join(', ') : undefined,
  };
}
