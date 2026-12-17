import type { PortfolioItem, PortfolioService } from "@/types";

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: "01",
    slug: "perfect-white-tee",
    services: ['shopify', 'marketing', 'design'],
    metricIsResult: true,
    title: "Perfect White Tee",
    category: "Full-Stack Ecommerce",
    client: "Perfect White Tee",
    result: "Scaled from zero DTC to $2M+/month in 6 months",
    metric: "$2M+/month in 6 months",
    description:
      "A Los Angeles premium essentials brand with zero digital presence. We built the full stack: Shopify store, brand identity, Meta Ads, Google Ads, and Klaviyo email, scaling them to $2M+ per month in 6 months.",
    image: "/images/portfolio/perfect-white-tee.jpg",
    video:
      "https://res.cloudinary.com/drhvvm62/video/upload/v1783267811/perfect-white-tee-portfolio_bwrl6m.mp4",
    tags: [
      "Shopify 2.0",
      "Meta Ads",
      "Google Ads",
      "Klaviyo",
      "Liquid",
      "Performance Max",
      "GA4",
      "Meta CAPI",
      "CRO",
    ],
    featured: true,
  },
  {
    id: "10",
    slug: "hungersgrowth",
    services: ['web'],
    metricIsResult: false,
    title: "HungersGrowth",
    category: "SaaS Platform",
    client: "HungersGrowth (our own product)",
    result: "All-in-one business platform for agencies and service businesses, built in-house",
    metric: "9-Module SaaS Platform",
    description:
      "Our own multi-tenant SaaS platform: customers, email marketing, lead generation, finance, team, tasks, inbox, automations and meetings in one workspace, designed, built and run by Hungers Marketing.",
    image: "/images/home/hungersgrowth-portal.webp",
    tags: ["SaaS", "Next.js", "Node.js", "PostgreSQL", "Multi-tenant", "AI"],
    // not featured: the homepage already has its own HungersGrowth section
    featured: false,
  },
  {
    id: "02",
    slug: "clean-kind",
    services: ['shopify', 'design'],
    metricIsResult: true,
    title: "Clean + Kind",
    category: "Custom Shopify Build",
    client: "Clean + Kind",
    result: "Full Custom Shopify Store - 14-Day Build",
    metric: "14-Day Custom Build",
    description:
      "A US clean skincare brand needed a Shopify store that matched their science-first identity. We built every page, section, and flow from scratch - custom Liquid, ingredient education architecture, and a conversion-optimised PDP system - delivered in 14 days.",
    image: "/images/portfolio/clean-kind.jpg",
    video:
      "https://res.cloudinary.com/drhvvm62/video/upload/v1783270214/Clean_Kind___Skincare_Curated_with_Care_syibbi.mp4",
    tags: [
      "Shopify 2.0",
      "Custom Liquid",
      "Dawn Theme",
      "Metafields",
      "Custom Sections",
      "Custom Templates",
      "Mobile-First UX",
      "Page Speed Optimisation",
      "CRO Architecture",
      "GA4",
    ],
    featured: true,
  },
  {
    id: "03",
    slug: "niswa-fashion",
    services: ['shopify', 'design'],
    metricIsResult: true,
    title: "Niswa Fashion",
    category: "Custom Shopify Build",
    client: "Niswa Fashion",
    result: "Custom Shopify 2.0 store for 40,000+ modest fashion customers",
    metric: "40,000+ customers",
    description:
      "Custom Shopify 2.0 store for a multi-category modest fashion brand - mega menu navigation, 40+ collections, Shop Pay, Afterpay, rewards, and multi-currency for 40,000+ US customers.",
    image: "/images/portfolio/niswa-fashion.jpg",
    tags: [
      "Shopify Development",
      "Custom Liquid",
      "Mega Menu",
      "Multi-Currency",
    ],
    featured: true,
  },
  {
    id: "04",
    slug: "casa-ora-miami",
    services: ['shopify', 'design'],
    metricIsResult: false,
    title: "Casa Ora Miami",
    category: "Custom Shopify Build",
    client: "Casa Ora Miami",
    result: "Shopify jewelry store developed for the USA market",
    metric: "USA Jewelry Store Build",
    description:
      "Shopify jewelry store developed for the USA market - custom jewelry collections, fine jewelry categories, supplier linking, email marketing setup, and mobile-first product discovery.",
    image: "/images/portfolio/casa-ora-miami-custom-jewelry.webp",
    tags: [
      "Shopify Development",
      "Jewelry Store",
      "Email Marketing",
      "Supplier Linking",
    ],
    featured: true,
  },
  {
    id: "05",
    slug: "primally-pure",
    services: ['shopify', 'design'],
    metricIsResult: false,
    title: "Primally Pure",
    category: "Custom Shopify Build",
    client: "Primally Pure",
    result: "Fully custom Shopify skincare store for the USA market",
    metric: "Custom Skincare Store Build",
    description:
      "Fully custom Shopify skincare store for the USA market - complete store development, SEO, product listing, bundle handling, email marketing, order management, and conversion-focused product architecture.",
    image: "/images/portfolio/primally-pure.jpg",
    tags: [
      "Shopify Development",
      "Skincare Store",
      "SEO",
      "Email Marketing",
      "Bundles",
    ],
    featured: true,
  },
  {
    id: "06",
    slug: "oshuana",
    services: ['shopify', 'design'],
    metricIsResult: false,
    title: "Oshuana",
    category: "Custom Shopify Build",
    client: "Oshuana",
    result:
      "Pixel-perfect one-product Shopify store built from Figma to Shopify using PageFly",
    metric: "Figma to PageFly Build",
    description:
      "Pixel-perfect one-product Shopify store built from Figma to Shopify using PageFly - landing page development, product page flow, mobile-first UX, trust sections, and CRO-focused CTA structure.",
    image: "/images/portfolio/oshuana-homepage.webp",
    tags: ["Figma to Shopify", "PageFly", "One Product Store", "CRO"],
    featured: true,
  },
  {
    id: "07",
    slug: "4ocean",
    services: ['shopify', 'design'],
    metricIsResult: false,
    title: "4ocean",
    category: "Custom Shopify Build",
    client: "4ocean",
    result:
      "Pixel-perfect Figma to Shopify PageFly build for a USA mission-led e-commerce brand",
    metric: "Figma to PageFly Build",
    description:
      "Pixel-perfect Figma to Shopify PageFly build for a USA mission-led e-commerce brand - product collections, subscriptions, impact storytelling, mobile UX, reviews, newsletter capture, and CRO-focused CTA flow.",
    image: "/images/portfolio/4ocean-homepage.webp",
    tags: ["Figma to Shopify", "PageFly", "Shopify Development", "CRO"],
    featured: true,
  },
  {
    id: "08",
    slug: "pakistan-skills-bridge-institute",
    services: ['web'],
    metricIsResult: false,
    title: "Pakistan Skills Bridge Institute",
    category: "Custom Web Application",
    client: "Pakistan Skills Bridge Institute",
    result:
      "Full-stack education platform and custom LMS built with Next.js and Node.js",
    metric: "Full-Stack LMS Build",
    description:
      "Full-stack education platform and custom LMS built with Next.js and Node.js - public website, course catalog, enrollment system, admin dashboard, finance, student, teacher, class, user, and LMS management modules.",
    image: "/images/portfolio/psbi-lms-dashboard.webp",
    tags: [
      "Next.js",
      "Node.js",
      "Custom LMS",
      "Admin Dashboard",
      "Education Platform",
    ],
    featured: true,
  },
  {
    id: "09",
    slug: "techsolutions",
    services: ['web', 'design'],
    metricIsResult: false,
    title: "TechSolutions",
    category: "Custom Web Application",
    client: "TechSolutions",
    result:
      "Custom business platform for software, AI, government tender, and workforce services",
    metric: "Custom Software Platform Build",
    description:
      "Custom business platform for a software, AI, government tender, and workforce services company - high-tech frontend, service architecture, tender pages, careers flow, blogs, contact funnel, and SEO structure.",
    image: "/images/portfolio/techsolutions-homepage.webp",
    tags: ["Next.js", "Node.js", "Custom Website", "Government Tenders", "SEO"],
    featured: true,
  },
];

export const getFeaturedPortfolio = (count = 3): PortfolioItem[] =>
  PORTFOLIO.filter((p) => p.featured).slice(0, count);

export const getPortfolioBySlug = (slug: string): PortfolioItem | undefined =>
  PORTFOLIO.find((p) => p.slug === slug);

export const PORTFOLIO_CATEGORIES = [
  "All",
  "Full-Stack Ecommerce",
  "Custom Shopify Build",
  "Custom Web Application",
] as const;

/** Service filters on the case studies page. */
export const PORTFOLIO_SERVICE_FILTERS: { key: 'all' | PortfolioService; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'shopify', label: 'Shopify development' },
  { key: 'marketing', label: 'Performance marketing' },
  { key: 'design', label: 'Design' },
  { key: 'web', label: 'Web, apps and SaaS' },
];
