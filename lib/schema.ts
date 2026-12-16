import {
  buildOrganizationSchema,
  buildWebSiteSchema,
  buildServiceSchema,
  buildBlogPostingSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildCaseStudySchema,
  buildAuthorSchema,
} from './seo/schema';
import type { FaqItem } from '@/types';
import type { BreadcrumbEntry } from '@/types/seo.types';

export const organizationSchema = buildOrganizationSchema();
export const websiteSchema = buildWebSiteSchema;
export const serviceSchema = buildServiceSchema;
export const blogPostingSchema = buildBlogPostingSchema;
export const articleSchema = buildBlogPostingSchema;
export const caseStudySchema = buildCaseStudySchema;
export const authorSchema = buildAuthorSchema;

export function faqSchema(items: FaqItem[]) {
  return buildFaqSchema(items);
}

export function breadcrumbSchema(items: BreadcrumbEntry[]) {
  return buildBreadcrumbSchema(items);
}

export * from './seo/schema';
