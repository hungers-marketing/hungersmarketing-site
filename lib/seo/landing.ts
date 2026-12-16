import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';
import type { LandingPageMeta } from '@/types';

export function landingMetadata(page: LandingPageMeta): Metadata {
  return createMetadata({
    path: page.path,
    title: page.metaTitle,
    description: page.metaDescription,
    noindex: !page.published,
  });
}
