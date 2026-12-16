import type { Metadata } from 'next';
import { PAGE_SEO, SITE_URL } from '@/lib/seo';
import { SITE } from '@/constants/site';
import DataDeletionContent from '@/components/public/legal/DataDeletionContent';

export const metadata: Metadata = {
  ...PAGE_SEO.dataDeletion,
  alternates: {
    canonical: `${SITE_URL}/data-deletion`,
  },
};

export default function UserDataDeletionPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/user-data-deletion#webpage`,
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
