import type { Metadata } from 'next';
import { PAGE_SEO, SITE_URL } from '@/lib/seo';
import { SITE } from '@/constants/site';
import PrivacyPolicyContent from '@/components/public/legal/PrivacyPolicyContent';

export const metadata: Metadata = PAGE_SEO.privacy;

export default function PrivacyPolicyPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/privacy-policy#webpage`,
        url: `${SITE_URL}/privacy-policy`,
        name: 'Privacy Policy | Hungers Marketing',
        description:
          'Comprehensive Privacy Policy of Hungers Marketing in compliance with UK GDPR, EU GDPR, Meta Platform Terms, and CCPA.',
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
              name: 'Privacy Policy',
              item: `${SITE_URL}/privacy-policy`,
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
      <PrivacyPolicyContent />
    </>
  );
}
