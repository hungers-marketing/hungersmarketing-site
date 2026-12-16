import type { Metadata } from 'next';
import { PAGE_SEO, SITE_URL } from '@/lib/seo';
import { SITE } from '@/constants/site';
import DataDeletionContent from '@/components/public/legal/DataDeletionContent';

export const metadata: Metadata = PAGE_SEO.dataDeletion;

export default function DataDeletionPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/data-deletion#webpage`,
        url: `${SITE_URL}/data-deletion`,
        name: 'User Data Deletion Instructions | Hungers Marketing',
        description:
          'Official User Data Deletion Instructions for Hungers Marketing in compliance with Meta Platform Terms, UK GDPR, and EU GDPR Article 17.',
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
              name: 'User Data Deletion',
              item: `${SITE_URL}/data-deletion`,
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
      <DataDeletionContent />
    </>
  );
}
