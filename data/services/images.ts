/** Photography for the service pages (WebP in public/images/services; originals in design-src/, not deployed). */
export interface ServiceImage {
  src: string;
  alt: string;
}

export interface ServiceImageSet {
  hero?: ServiceImage;
  problem: ServiceImage;
  includedA: ServiceImage;
  includedB: ServiceImage;
  ai: ServiceImage;
}

export const SERVICE_IMAGES: Record<string, ServiceImageSet> = {
  'shopify-development': {
    hero: { src: '/images/services/shopify-development/hero.webp', alt: 'Laptop showing an online fashion store with the mobile version on a phone beside it' },
    problem: { src: '/images/services/shopify-development/problem.webp', alt: 'Developer desk with a laptop and phone showing an online fashion store' },
    includedA: { src: '/images/services/shopify-development/included-product.webp', alt: 'Hand holding a phone with an online store product page next to a folded sweater' },
    includedB: { src: '/images/services/shopify-development/included-mobile.webp', alt: 'Three phones on a desk showing different pages of an online store' },
    ai: { src: '/images/services/shopify-development/ai.webp', alt: 'Reviewing product recommendations on a laptop in a small office' },
  },
  'ecommerce-marketplace-management': {
    hero: { src: '/images/services/ecommerce-marketplace-management/hero.webp', alt: 'Packing a marketplace order at a dispatch table with labels, a scanner and an orders screen' },
    problem: { src: '/images/services/ecommerce-marketplace-management/problem.webp', alt: 'Ecommerce warehouse packing table with parcels, labels and an orders screen' },
    includedA: { src: '/images/services/ecommerce-marketplace-management/included-sync.webp', alt: 'Scanning a parcel barcode at a packing station with a laptop nearby' },
    includedB: { src: '/images/services/ecommerce-marketplace-management/included-listings.webp', alt: 'Product photography setup with a sneaker, softbox and camera' },
    ai: { src: '/images/services/ecommerce-marketplace-management/ai.webp', alt: 'Laptop with product listings on a packing desk with parcels' },
  },
  'graphic-ui-ux-design': {
    hero: { src: '/images/services/graphic-ui-ux-design/hero.webp', alt: 'Designer sketching app screens next to a monitor with mobile and web layouts' },
    problem: { src: '/images/services/graphic-ui-ux-design/problem.webp', alt: 'Designer desk with wireframes on screen, drawing tablet and paper sketches' },
    includedA: { src: '/images/services/graphic-ui-ux-design/included-brand.webp', alt: 'Brand identity kit with business cards, a shopping bag and a notebook' },
    includedB: { src: '/images/services/graphic-ui-ux-design/included-ui.webp', alt: 'Designer pointing at mobile app screens on a large monitor' },
    ai: { src: '/images/services/graphic-ui-ux-design/ai.webp', alt: 'Ad layout variations pinned on a studio wall' },
  },
  'performance-marketing': {
    hero: { src: '/images/services/performance-marketing/hero.webp', alt: 'Marketer reviewing an ads dashboard and a product ad on a phone' },
    problem: { src: '/images/services/performance-marketing/problem.webp', alt: 'Marketer at a laptop with charts while checking a social feed on a phone' },
    includedA: { src: '/images/services/performance-marketing/included-ads.webp', alt: 'Phone showing a product ad in a social feed on a café table' },
    includedB: { src: '/images/services/performance-marketing/included-seo.webp', alt: 'Laptop with search results beside a hand-drawn keyword map' },
    ai: { src: '/images/services/performance-marketing/ai.webp', alt: 'Team reviewing a marketing report and funnel sketch in a meeting room' },
  },
  'web-development': {
    hero: { src: '/images/services/web-development/hero.webp', alt: 'Developer building a website with code and a live preview on two screens' },
    problem: { src: '/images/services/web-development/problem.webp', alt: 'Developer workspace with code and a website on two monitors' },
    includedA: { src: '/images/services/web-development/included-responsive.webp', alt: 'The same website on a desktop, laptop, tablet and phone' },
    includedB: { src: '/images/services/web-development/included-integrations.webp', alt: 'Typing on a laptop with code and a browser side by side' },
    ai: { src: '/images/services/web-development/ai.webp', alt: 'Chat widget open on a website on a laptop' },
  },
  'app-development': {
    hero: { src: '/images/services/app-development/hero.webp', alt: 'Developer team building a business app at their desks' },
    problem: { src: '/images/services/app-development/problem.webp', alt: 'Hands holding a phone showing a business app dashboard' },
    includedA: { src: '/images/services/app-development/included-mobile.webp', alt: 'iPhone and Android phone running the same app on a desk' },
    includedB: { src: '/images/services/app-development/included-saas.webp', alt: 'Laptop showing a web app dashboard on a standing desk' },
    ai: { src: '/images/services/app-development/ai.webp', alt: 'Person using a voice assistant in an app while walking through an office' },
  },
};

export const SERVICES_OVERVIEW_IMAGES = {
  hero: { src: '/images/services/overview-hero.webp', alt: 'Agency desk with a laptop showing an online store, a phone, parcels and printed design proofs' },
  team: { src: '/images/services/team-at-work.webp', alt: 'Small team working together at laptops around one table' },
} as const;
