import type { ContentSection } from '@/types';

/**
 * Additional long-form sections appended to service pages so each published
 * service page meets the Phase 4 minimum (1,200+ words of useful copy).
 */
export const SERVICE_EXTRA_SECTIONS: Record<string, ContentSection[]> = {
  'graphic-designing': [
    {
      id: 'what-we-design',
      heading: 'What do we design for ecommerce brands?',
      bullets: [
        'Static ad creative in every placement size for Meta, TikTok and Google',
        'Short motion ads and animated product benefits',
        'Social media posts, stories and carousel templates',
        'Email banners, campaign headers and product announcement graphics',
        'Product infographics, comparison charts and ingredient or material callouts',
        'Shopify homepage banners, collection headers and landing page visuals',
        'Brand identity: logo, colour palette, typography and usage guidelines',
        'Packaging, inserts and unboxing materials',
      ],
    },
    {
      id: 'process',
      heading: 'How does a monthly creative plan work?',
      steps: [
        { title: 'Brief and calendar', desc: 'We agree campaigns, launches and testing needs for the month and turn them into a creative calendar.' },
        { title: 'Concepts', desc: 'For new campaigns we share concept directions before producing every size and variation.' },
        { title: 'Production', desc: 'Assets are produced in all the formats each channel needs, with copy variations for testing.' },
        { title: 'Review and delivery', desc: 'You review in a shared folder, request changes, and receive final files plus editable sources.' },
        { title: 'Learn from results', desc: 'When paired with our ads service, test results shape the next month of creative.' },
      ],
    },
    {
      id: 'creative-and-performance',
      heading: 'Why does ad creative matter so much for performance?',
      paragraphs: [
        'On Meta and TikTok, the advertising platforms decide who sees an ad largely from how people react to the creative. That makes creative the biggest lever most brands control. A steady supply of new hooks, formats and offers keeps campaigns learning, while consistent branding makes every ad recognisably yours. Our designers work from the same brief as the media buyers, so each new batch tests a clear idea rather than random variations.',
      ],
    },
  ],
  'figma-ui-ux-design': [
    {
      id: 'who-its-for',
      heading: 'Who is ecommerce UI UX design for?',
      paragraphs: [
        'Ecommerce brands planning a new store or a major redesign, businesses building a customer portal, wholesale ordering area or subscription dashboard, and product teams launching a web application who need flows and screens designed before development starts. It also suits teams with their own developers who want an experienced design partner without hiring a full-time designer.',
      ],
    },
    {
      id: 'ecommerce-ux',
      heading: 'Which ecommerce flows do we design?',
      bullets: [
        'Navigation, search and filtering for large catalogues',
        'Product discovery: collections, quizzes, finders and comparison views',
        'Product pages with variants, size or shade guidance and reviews',
        'Cart, upsell and checkout-adjacent flows such as delivery and gifting options',
        'Account areas: orders, subscriptions, returns and saved items',
        'Trade or wholesale ordering portals and quick reorder flows',
      ],
    },
    {
      id: 'deliverables',
      heading: 'What do we hand over?',
      paragraphs: [
        'Organised Figma files with every agreed screen for mobile, tablet and desktop, a component library with variants and states, interaction notes, exported assets and, where included, a clickable prototype. Files are transferred to your Figma account.',
      ],
    },
  ],
  'custom-website-development': [
    {
      id: 'process',
      heading: 'How do we deliver a custom website?',
      steps: [
        { title: 'Discovery', desc: 'Goals, users, content, integrations and success measures agreed and written into a scope.' },
        { title: 'Design', desc: 'Wireframes and Figma designs, or your existing designs reviewed for build.' },
        { title: 'Build', desc: 'Front end, back end and integrations developed in short iterations with preview links.' },
        { title: 'Content and SEO', desc: 'Content loaded, metadata, structured data, sitemaps and redirects configured.' },
        { title: 'Launch and handover', desc: 'Testing, deployment to your hosting, documentation and team training.' },
      ],
    },
    {
      id: 'deliverables',
      heading: 'What you receive',
      bullets: [
        'Source code in a repository you own, with setup documentation',
        'A deployed site on hosting in your name',
        'A CMS or admin area for content updates',
        'Analytics, consent and conversion tracking configured',
        'Technical SEO foundations: server rendering, metadata, sitemap and structured data',
        'A support window after launch for fixes',
      ],
    },
  ],
  'shopify-support-maintenance': [
    {
      id: 'deliverables',
      heading: 'What do you receive each month?',
      paragraphs: [
        'A written log of every request with what was changed, a short store health check covering speed, theme and app updates and tracking, and a list of recommended improvements ranked by value, so the retainer keeps improving the store rather than only fixing it.',
      ],
    },
  ],
  'shopify-audit': [
    {
      id: 'who-its-for',
      heading: 'Who should request a Shopify store audit?',
      paragraphs: [
        'Brands whose traffic is growing but sales are not, stores that lost rankings after a theme change or migration, teams about to invest in a redesign or more ad spend who want to fix foundations first, and owners who have inherited a store and want an independent view of its condition. If you are planning a move to Shopify from another platform, ask for a pre-migration audit instead, which focuses on URLs, data and SEO risk.',
      ],
    },
  ],
};
