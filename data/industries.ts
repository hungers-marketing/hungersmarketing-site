import type { LandingPageMeta } from '@/types';
import { stripSectionPlaceholders } from '@/lib/placeholders';

/**
 * Industry pages (Wave 2). Drafts until the owner supplies verified outcomes for
 * the linked case studies (Phase 4 requires "case studies with real outcomes").
 */
const REVIEWED = '2026-11-05';

const INDUSTRY_SOURCE: LandingPageMeta[] = [
  {
    slug: 'beauty-skincare',
    path: '/industries/beauty-skincare',
    kind: 'industry',
    published: false,
    wave: 2,
    primaryKeyword: 'Shopify agency for beauty brands',
    metaTitle: 'Shopify Agency for Beauty Brands',
    metaDescription:
      'Shopify agency for beauty and skincare brands: ingredient education, shade finders, bundles and subscriptions, built on custom Shopify themes for DTC growth.',
    eyebrow: 'Beauty and skincare',
    h1: 'Shopify Agency for Beauty and Skincare Brands',
    tagline: 'Stores that explain ingredients, build trust and drive repeat orders.',
    answer:
      'Hungers Marketing is a Shopify agency for beauty and skincare brands. We have built custom Shopify stores for US skincare brands including Clean + Kind and Primally Pure, with ingredient education, bundles, subscriptions and product pages designed to answer the questions skincare buyers ask before they trust a new brand.',
    updatedAt: REVIEWED,
    breadcrumbParent: { name: 'Industries', path: '/services' },
    sections: [
      {
        id: 'challenges',
        heading: 'What makes beauty ecommerce different?',
        bullets: [
          'Shoppers need ingredient, skin-type and routine information before buying',
          'Shade and tone matching drives returns if it is unclear',
          'Repeat purchase and subscriptions decide lifetime value',
          'Claims in copy and ads must stay within advertising rules',
        ],
      },
      {
        id: 'features',
        heading: 'Shopify features we build for beauty brands',
        bullets: ['Ingredient glossaries and routine builders', 'Shade finders and quizzes', 'Bundles and gift sets', 'Subscriptions and refill reminders', 'Reviews with skin-type filters'],
      },
      { id: 'proof', heading: 'Results', paragraphs: ['{{OWNER_TO_SUPPLY: verified outcomes with timeframes for Clean + Kind and Primally Pure}}'] },
    ],
    caseStudySlugs: ['clean-kind', 'primally-pure'],
    serviceSlugs: ['shopify-store-development', 'shopify-store-design', 'performance-marketing'],
    faqs: [],
  },
  {
    slug: 'fashion-apparel',
    path: '/industries/fashion-apparel',
    kind: 'industry',
    published: false,
    wave: 2,
    primaryKeyword: 'Shopify agency for fashion brands',
    metaTitle: 'Shopify Agency for Fashion Brands',
    metaDescription:
      'Shopify agency for fashion and apparel brands: size guides, large catalogues, mega menus, buy-now-pay-later and creative-led paid social for DTC labels.',
    eyebrow: 'Fashion and apparel',
    h1: 'Shopify Agency for Fashion and Apparel Brands',
    tagline: 'Catalogue, sizing and creative built for fashion buyers.',
    answer:
      'Hungers Marketing is a Shopify agency for fashion and apparel brands. Our work includes a multi-category Shopify 2.0 store for Niswa Fashion and a full-stack DTC build for Perfect White Tee, covering large catalogues, mega-menu navigation, size guidance, buy-now-pay-later and creative-led paid social.',
    updatedAt: REVIEWED,
    breadcrumbParent: { name: 'Industries', path: '/services' },
    sections: [
      {
        id: 'features',
        heading: 'Shopify features we build for fashion brands',
        bullets: ['Size guides and fit notes on product pages', 'Mega menus and filters for large catalogues', 'Colour swatches and variant images', 'Afterpay, Klarna and Shop Pay', 'Lookbooks and shoppable editorial'],
      },
      { id: 'proof', heading: 'Results', paragraphs: ['{{OWNER_TO_SUPPLY: verified outcomes with timeframes for Niswa Fashion and Perfect White Tee}}'] },
    ],
    caseStudySlugs: ['niswa-fashion', 'perfect-white-tee'],
    serviceSlugs: ['shopify-store-development', 'performance-marketing', 'graphic-designing'],
    faqs: [],
  },
];

export const INDUSTRY_PAGES: LandingPageMeta[] = INDUSTRY_SOURCE.map((page) => ({
  ...page,
  sections: stripSectionPlaceholders(page.sections) || [],
}));

export const getIndustryPage = (slug: string) => INDUSTRY_PAGES.find((p) => p.slug === slug);
