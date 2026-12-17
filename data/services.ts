import type { ServiceMeta } from '@/types';
import { shopifyDevelopmentService } from '@/data/services/shopify-development';
import { ecommerceMarketplaceManagementService } from '@/data/services/ecommerce-marketplace-management';
import { graphicUiUxDesignService } from '@/data/services/graphic-ui-ux-design';
import { performanceMarketingService } from '@/data/services/performance-marketing';
import { webDevelopmentService } from '@/data/services/web-development';
import { appDevelopmentService } from '@/data/services/app-development';

export const SERVICES: ServiceMeta[] = [
  shopifyDevelopmentService,
  ecommerceMarketplaceManagementService,
  graphicUiUxDesignService,
  performanceMarketingService,
  webDevelopmentService,
  appDevelopmentService,
];

export const isServicePublished = (service: ServiceMeta): boolean => service.published !== false;

/** Services that are live, indexable and linked from navigation. */
export const PUBLISHED_SERVICES: ServiceMeta[] = SERVICES.filter(isServicePublished);

export const getServiceBySlug = (slug: string): ServiceMeta | undefined =>
  SERVICES.find((s) => s.slug === slug);

export const getPublishedServiceBySlug = (slug: string): ServiceMeta | undefined =>
  PUBLISHED_SERVICES.find((s) => s.slug === slug);

export const getRelatedServices = (currentSlug: string, count = 5): ServiceMeta[] => {
  const current = getServiceBySlug(currentSlug);
  const preferred = (current?.relatedServiceSlugs || [])
    .map((slug) => getPublishedServiceBySlug(slug))
    .filter((s): s is ServiceMeta => Boolean(s));
  const rest = PUBLISHED_SERVICES.filter(
    (s) => s.slug !== currentSlug && !preferred.some((p) => p.slug === s.slug),
  );
  return [...preferred, ...rest].slice(0, count);
};
