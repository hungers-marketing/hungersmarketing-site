export * from './forms.types';
export * from './components.types';
export * from './pages.types';

export interface NavLink { label: string; href: string; external?: boolean; }

export interface ServiceProblemItem {
  title: string;
  description: string;
}

export interface ServiceIncludedItem {
  title: string;
  outcome: string;
  detail: string;
  blogSlug?: string;
}

export interface ServiceAiItem {
  title: string;
  description: string;
}

export interface ServiceAiSection {
  heading: string;
  intro: string;
  items: ServiceAiItem[];
  proofNote?: string;
}

export interface ServiceProcessStep {
  step: string;
  timeframe: string;
  title: string;
  description: string;
}

export interface ServiceFitData {
  greatFit: string[];
  notRightFit: string[];
}

export interface ServiceHeroProofLine {
  text: string;
  linkLabel: string;
  href: string;
}

export interface ServiceMeta {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  tagline: string;
  heroPromise: string;
  icon: string;
  shortDesc: string;
  intro: string;
  overviewParagraphs: string[];
  showShopifyPartnerBadge?: boolean;
  showAdSpendStats?: boolean;
  heroProofLine?: ServiceHeroProofLine;
  overviewBullets: [string, string, string];
  aiOneLiner: string;
  problems: ServiceProblemItem[];
  includedItems: ServiceIncludedItem[];
  aiSection: ServiceAiSection;
  processSteps: ServiceProcessStep[];
  fit: ServiceFitData;
  benefits: { icon: string; title: string; desc: string }[];
  approach: { step: string; title: string; desc: string }[];
  includes: string[];
  tools: string[];
  packages: PricingPackage[];
  showPricing?: boolean;
  pricingHeading?: string;
  pricingNote?: string;
  faqs: FaqItem[];
  testimonials: TestimonialItem[];
  published?: boolean;
  wave?: 1 | 2 | 3;
  metaTitle?: string;
  metaDescription?: string;
  primaryKeyword?: string;
  h1?: string;
  answer?: string;
  updatedAt?: string;
  parent?: string;
  sections?: ContentSection[];
  caseStudySlugs?: string[];
  /** Optional heading for the proof section (e.g. when the work shown is related, not service-specific). */
  proofTitle?: string;
  relatedServiceSlugs?: string[];
  relatedPostSlugs?: string[];
  marketPaths?: string[];
}

/** A long-form content block rendered server-side as an H2 section. */
export interface ContentSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: { title: string; desc: string }[];
  table?: {
    caption: string;
    columns: { key: string; label: string; isPrimary?: boolean }[];
    rows: Record<string, string>[];
  };
  subsections?: { heading: string; paragraphs?: string[]; bullets?: string[] }[];
}

/** Country (market) and industry landing pages. */
export interface LandingPageMeta {
  slug: string;
  path: string;
  kind: 'country' | 'industry' | 'page';
  published: boolean;
  wave: 1 | 2 | 3;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  eyebrow: string;
  h1: string;
  tagline: string;
  answer: string;
  updatedAt: string;
  areaServed?: string[];
  sections: ContentSection[];
  caseStudySlugs: string[];
  serviceSlugs: string[];
  relatedPostSlugs?: string[];
  faqs: FaqItem[];
  breadcrumbParent?: { name: string; path: string };
}

export interface PricingPackage {
  name: string;
  price: string;
  gbpPrice?: string;
  description: string;
  features: string[];
  cta?: string;
  highlighted?: boolean;
}

export interface FaqItem { question: string; answer: string; }

export interface TestimonialItem {
  id?: string;
  name: string;
  role?: string;
  company?: string;
  country?: string;
  flag?: string;
  course?: string;
  rating: number;
  quote?: string;
  text?: string;
  result?: string;
  badge?: string;
}

export type PortfolioService = 'shopify' | 'marketing' | 'design' | 'web';

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  category: 'Shopify' | 'Social Media' | 'Performance Marketing' | 'Design' | 'Full-Stack Ecommerce' | 'Custom Shopify Build' | 'Custom Web Application' | 'SaaS Platform';
  client: string;
  /** Service groups used by the case-study filters. */
  services?: PortfolioService[];
  /** True when `metric` is a measured result (shown large); false for a deliverable label. */
  metricIsResult?: boolean;
  result: string;
  metric: string;
  description: string;
  image: string;
  video?: string;
  tags: string[];
  featured?: boolean;
}

export interface BlogPost {
  slug: string;
  title: string;
  /** Optional brand-free <title> (<= 40 chars) when the H1 is longer. */
  metaTitle?: string;
  excerpt: string;
  content: string;
  category: 'Shopify' | 'Marketing' | 'SEO' | 'Social Media' | 'E-commerce';
  coverImage: string;
  author: { name: string; role: string; avatar: string };
  publishedAt: string;
  dateModified?: string;
  readTime: number;
  tags: string[];
  keywords?: string[];
  relatedServices?: string[];
  faqs?: FaqItem[];
}

export interface StatItem { value: string; label: string; prefix?: string; suffix?: string; numeric?: number; decimals?: number; }

export interface ProcessStep { step: string; title: string; desc: string; icon: string; }

export interface ContactFormData {
  fullName: string;
  email: string;
  phone?: string;
  service: string;
  source?: string;
  message: string;
  hp?: string;
}

export interface QuoteFormData {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  website?: string;
  services: string[];
  budget: string;
  timeline: string;
  description: string;
  hp?: string;
}
export * from './portfolio';
