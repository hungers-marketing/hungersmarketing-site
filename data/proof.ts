/**
 * Trust layer data.
 */

export interface VerifiedCredential {
  label: string;
  issuer: string;
  url: string;
}

export const VERIFIED_CREDENTIALS: VerifiedCredential[] = [];

/** Neutral project-scope summaries (no outcome numbers) for linking from landing pages. */
export const CASE_STUDY_SCOPE: Record<string, string> = {
  'perfect-white-tee': 'Full-stack DTC build for a Los Angeles essentials brand: custom Shopify 2.0 store, brand identity, Meta and Google ads and Klaviyo email.',
  'clean-kind': 'Fully custom Shopify store for a US clean skincare brand, with custom Liquid sections, ingredient education and a conversion-focused product page system.',
  'niswa-fashion': 'Custom Shopify 2.0 store for a US modest fashion brand with mega-menu navigation, 40+ collections, Shop Pay, Afterpay, rewards and multi-currency.',
  'casa-ora-miami': 'Shopify jewellery store for the US market with fine jewellery collections, supplier linking, email marketing setup and mobile-first discovery.',
  'primally-pure': 'Custom Shopify skincare store for the US market covering development, SEO, product listings, bundles, email marketing and order management.',
  oshuana: 'Pixel-perfect one-product Shopify store built from Figma using PageFly, with landing page, product flow, trust sections and mobile-first UX.',
  '4ocean': 'Figma to Shopify PageFly build for a US mission-led brand with collections, subscriptions, impact storytelling, reviews and newsletter capture.',
  'pakistan-skills-bridge-institute': 'Full-stack education platform and custom LMS built in Next.js and Node.js, with a course catalogue, enrolment, finance, student and admin modules.',
  techsolutions: 'Custom Next.js and Node.js business platform for a software, AI and tender services firm, with service, tender, careers and blog sections built for SEO.',
};
