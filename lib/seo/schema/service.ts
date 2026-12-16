import type { Service, WithContext } from 'schema-dts';
import { SITE_NAME, SITE_URL } from '@/constants/seo';
import type { LandingPageMeta, ServiceMeta } from '@/types';

const COUNTRY_NAMES: Record<string, string> = { GB: 'United Kingdom', US: 'United States', AE: 'United Arab Emirates' };

const countries = (codes: string[]) => codes.map((code) => ({ '@type': 'Country' as const, name: COUNTRY_NAMES[code] || code }));

const provider = {
  '@type': 'ProfessionalService' as const,
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
};

export function buildServiceSchema(service: ServiceMeta, customDescription?: string): WithContext<Service> {
  const serviceUrl = `${SITE_URL}/services/${service.slug}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${serviceUrl}#service`,
    name: service.title,
    serviceType: service.primaryKeyword || service.title,
    description: customDescription || service.shortDesc,
    url: serviceUrl,
    provider,
    areaServed: countries(['GB', 'US', 'AE']),
    termsOfService: `${SITE_URL}/terms`,
  };
}

/** Service offered in a specific market (country pages) or vertical (industry pages). */
export function buildMarketServiceSchema(page: LandingPageMeta): WithContext<Service> {
  const url = `${SITE_URL}${page.path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: page.h1,
    serviceType: page.primaryKeyword,
    description: page.metaDescription,
    url,
    provider,
    areaServed: countries(page.areaServed?.length ? page.areaServed : ['GB', 'US', 'AE']),
  };
}
