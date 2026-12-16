import type { ProfessionalService, WebSite, WithContext } from 'schema-dts';
import {
  SITE_NAME,
  SITE_URL,
  DEFAULT_DESCRIPTION,
  ORGANIZATION_DETAILS,
} from '@/constants/seo';

/** Organization entity, typed as ProfessionalService (an Organization subtype) with both addresses. */
export function buildOrganizationSchema(): WithContext<ProfessionalService> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    legalName: ORGANIZATION_DETAILS.legalName,
    foundingDate: ORGANIZATION_DETAILS.foundingDate,
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: ORGANIZATION_DETAILS.logo,
      caption: SITE_NAME,
    },
    description: `Shopify Partner agency. ${DEFAULT_DESCRIPTION}`,
    email: ORGANIZATION_DETAILS.email,
    telephone: ORGANIZATION_DETAILS.telephone,
    image: ORGANIZATION_DETAILS.logo,
    address: [
      {
        '@type': 'PostalAddress',
        name: 'UK office',
        streetAddress: ORGANIZATION_DETAILS.address.streetAddress,
        addressLocality: ORGANIZATION_DETAILS.address.addressLocality,
        postalCode: ORGANIZATION_DETAILS.address.postalCode,
        addressCountry: ORGANIZATION_DETAILS.address.addressCountry,
      },
      {
        '@type': 'PostalAddress',
        name: 'Head office',
        streetAddress: ORGANIZATION_DETAILS.headOffice.streetAddress,
        addressLocality: ORGANIZATION_DETAILS.headOffice.addressLocality,
        addressCountry: ORGANIZATION_DETAILS.headOffice.addressCountry,
      },
    ],
    areaServed: [
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'United Arab Emirates' },
    ],
    knowsAbout: ['Shopify development', 'Shopify store design', 'Shopify migration', 'Shopify SEO', 'Ecommerce performance marketing'],
    sameAs: [...ORGANIZATION_DETAILS.sameAs],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: ORGANIZATION_DETAILS.telephone,
        contactType: 'customer service',
        email: ORGANIZATION_DETAILS.email,
        availableLanguage: ['English'],
      },
    ],
  };
}

export function buildWebSiteSchema(): WithContext<WebSite> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description: `Shopify Partner agency. ${DEFAULT_DESCRIPTION}`,
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    inLanguage: 'en-GB',
  };
}
