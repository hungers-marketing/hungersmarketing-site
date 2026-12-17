import type { Metadata } from 'next';
import { BLOG_POSTS } from '@/data/blog';
import { SERVICES, isServicePublished } from '@/data/services';
import { SITE_URL as BASE_URL, SITE_NAME as BRAND } from '@/constants/seo';

export const SITE_URL = BASE_URL;
export const SITE_NAME = BRAND;
export const FACEBOOK_PUBLISHER = 'https://www.facebook.com/HungersMarketing';

const BRAND_SUFFIX = /\s*[|\-–—]\s*Hungers Marketing.*$/i;

type SeoPage = {
  path: string;
  /** Brand-free title. The root layout template appends " | Hungers Marketing". */
  title: string;
  description: string;
  type?: 'website' | 'article';
  image?: string;
  /** Use the title as-is (homepage). */
  absoluteTitle?: boolean;
  /** Keep the page out of the index (and out of the sitemap). */
  noindex?: boolean;
};

export function absoluteUrl(path: string): string {
  if (path === '/' || path === '') return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export function ogImageUrl(title: string, category?: string): string {
  const params = new URLSearchParams({ title });
  if (category) params.set('category', category);
  return `${SITE_URL}/og?${params.toString()}`;
}

/** Strips any legacy " | Hungers Marketing ..." suffix so the template never doubles it. */
export function brandFreeTitle(title: string): string {
  return title.replace(BRAND_SUFFIX, '').trim();
}

export function fullTitle(title: string): string {
  const clean = brandFreeTitle(title);
  return `${clean} | ${SITE_NAME}`;
}

export function createMetadata({
  path,
  title,
  description,
  type = 'website',
  image,
  absoluteTitle = false,
  noindex = false,
}: SeoPage): Metadata {
  const url = absoluteUrl(path);
  const clean = brandFreeTitle(title);
  const displayTitle = absoluteTitle ? title : fullTitle(clean);
  const ogImage = {
    url: image ? (image.startsWith('http') ? image : `${SITE_URL}${image}`) : ogImageUrl(clean),
    width: 1200,
    height: 630,
    alt: clean,
  };

  return {
    title: absoluteTitle ? { absolute: title } : clean,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: displayTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'en_GB',
      type,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: displayTitle,
      description,
      images: [ogImage.url],
    },
    robots: noindex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
        },
  };
}

export const PAGE_SEO = {
  home: createMetadata({
    path: '/',
    absoluteTitle: true,
    title: 'Shopify Agency UK for DTC Brands | Hungers Marketing',
    description:
      'Shopify agency UK brands hire for store development, design, migration, SEO and paid media. Serving UK, USA and UAE brands. Book a free store audit.',
  }),
  services: createMetadata({
    path: '/services',
    title: 'Shopify, Marketplace, Design, Marketing, Web & App Services',
    description:
      'Six core services from Hungers Marketing: Shopify development, marketplace management, graphic and UI/UX design, performance marketing and SEO, web and app development.',
  }),
  portfolio: createMetadata({
    path: '/case-studies',
    title: 'Shopify Case Studies',
    description:
      'Shopify case studies from Hungers Marketing: custom store builds, Figma-to-Shopify projects and full-stack DTC work for skincare and fashion brands.',
  }),
  about: createMetadata({
    path: '/about',
    title: 'About Our Shopify Agency',
    description:
      'Who runs Hungers Marketing, where we work from (Wolverhampton and Lahore), how we deliver Shopify projects remotely, and the team behind the work.',
  }),
  blog: createMetadata({
    path: '/blog',
    title: 'Shopify and Ecommerce Growth Blog',
    description:
      'Practical guides on Shopify development, CRO, SEO, migration and paid media for ecommerce teams, written and reviewed by the Hungers Marketing team.',
  }),
  contact: createMetadata({
    path: '/contact',
    title: 'Contact Our Shopify Agency',
    description:
      'Contact Hungers Marketing about a Shopify build, migration, audit or paid media project. Email, phone and office details for our UK and Lahore teams.',
  }),
  quote: createMetadata({
    path: '/get-a-quote',
    title: 'Get a Shopify Project Quote',
    description:
      'Tell us about your Shopify store, goals and timeline and we will reply with a scoped quote for development, design, migration, SEO or paid media work.',
  }),
  bookCall: createMetadata({
    path: '/book-a-call',
    title: 'Book a Shopify Strategy Call',
    description:
      'Book a free strategy call with Hungers Marketing to talk through your Shopify store, migration plans or paid media and agree sensible next steps together.',
  }),
  privacy: createMetadata({
    path: '/privacy-policy',
    title: 'Privacy Policy',
    description:
      'How Hungers Marketing collects, uses, protects and retains client and visitor data, in line with UK GDPR, EU GDPR, CCPA and the Meta Platform Terms.',
  }),
  terms: createMetadata({
    path: '/terms',
    title: 'Terms of Service',
    description:
      'The terms that govern Hungers Marketing projects and retainers, including Shopify development, paid media management, intellectual property and billing.',
  }),
  dataDeletion: createMetadata({
    path: '/data-deletion',
    title: 'User Data Deletion Instructions',
    noindex: true,
    description:
      'How to revoke Meta, Facebook or Instagram app access for Hungers Marketing and request deletion of your personal data under UK GDPR, EU GDPR and CCPA.',
  }),
  reviews: createMetadata({
    path: '/reviews',
    title: 'Client Reviews',
    description:
      'Client reviews of Hungers Marketing Shopify development and performance marketing work from ecommerce brands across the UK, USA and UAE.',
  }),
} satisfies Record<string, Metadata>;

export const SERVICE_SEO: Record<string, Metadata> = Object.fromEntries(
  SERVICES.map((service) => [
    service.slug,
    createMetadata({
      path: `/services/${service.slug}`,
      title: service.metaTitle || service.title,
      absoluteTitle: Boolean(service.metaTitle),
      description: service.metaDescription || service.shortDesc,
      noindex: !isServicePublished(service),
    }),
  ]),
);

export const BLOG_SEO: Record<string, Metadata> = Object.fromEntries(
  BLOG_POSTS.map((p) => [
    p.slug,
    createMetadata({
      path: '/blog/' + p.slug,
      title: p.metaTitle || p.title,
      description: p.excerpt,
      type: 'article',
      image: p.coverImage,
    }),
  ]),
);
