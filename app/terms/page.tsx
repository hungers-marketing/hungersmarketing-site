import type { Metadata } from 'next';
import { PAGE_SEO, SITE_URL } from '@/lib/seo';
import { SITE } from '@/constants/site';
import TermsContent from '@/components/public/legal/TermsContent';

export const metadata: Metadata = PAGE_SEO.terms;

export default function TermsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/terms#webpage`,
        url: `${SITE_URL}/terms`,
        name: 'Terms of Service | Hungers Marketing',
        description:
          'Official Terms of Service for Hungers Marketing governing Shopify development, performance marketing retainers, SLAs, and commercial agreements.',
        datePublished: '2026-01-01',
        dateModified: '2026-11-04',
        inLanguage: 'en-GB',
        isPartOf: {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          name: SITE.name,
          url: SITE_URL,
        },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: SITE_URL,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Terms of Service',
              item: `${SITE_URL}/terms`,
            },
          ],
        },
      },
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE.name,
        url: SITE_URL,
        email: SITE.email,
        telephone: SITE.phoneUK,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Office 886, 85 Dunstall Hill',
          addressLocality: 'Wolverhampton',
          postalCode: 'WV6 0SR',
          addressCountry: 'GB',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TermsContent />
    </>
  );
}
