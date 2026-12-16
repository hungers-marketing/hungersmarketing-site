import type { ServiceMeta } from '@/types';
import { SERVICE_OVERRIDES } from '@/data/service-seo-content';
import { NEW_SERVICES } from '@/data/services-new';
import { SERVICE_EXTRA_SECTIONS } from '@/data/service-extra-sections';
import { placeholderSafe, stripSectionPlaceholders } from '@/lib/placeholders';

const BASE_SERVICES: ServiceMeta[] = [
  {
    slug: 'performance-marketing',
    title: 'Performance Marketing',
    shortTitle: 'Performance Ads',
    tagline: 'Profitable scale — not just clicks.',
    icon: 'Target',
    shortDesc: 'Meta, Google & TikTok ads engineered for ROAS, CAC and LTV, not vanity metrics.',
    intro: 'We don\'t chase clicks — we engineer profitable acquisition systems with full-funnel measurement, creative-led testing, and weekly optimization sprints. Every dollar is tracked, every campaign laddered to revenue. Whether you\'re launching your first $5K/month or scaling past six figures, we plug in like an in-house team.',
    benefits: [
      { icon: 'TrendingUp', title: 'Higher ROAS', desc: 'Targets set from your margins and break-even ROAS.' },
      { icon: 'Target', title: 'Lower CAC', desc: 'Smart funnels reduce acquisition cost.' },
      { icon: 'Layers', title: 'Full-Funnel Coverage', desc: 'TOF → MOF → BOF, mapped & optimized.' },
      { icon: 'Layers', title: 'Creative Testing', desc: 'Planned creative tests, iterated from results.' },
      { icon: 'BarChart3', title: 'Pixel-Perfect Tracking', desc: 'GA4, server-side & CAPI — we own attribution.' },
      { icon: 'Zap', title: 'Rapid Scaling', desc: 'Vertical scale playbooks that don\'t burn budget.' },
    ],
    approach: [
      { step: '01', title: 'Account Audit', desc: 'Pixel health, attribution, structure, creative.' },
      { step: '02', title: 'Funnel Build', desc: 'New campaigns, audiences, retargeting paths.' },
      { step: '03', title: 'Creative Sprint', desc: 'First creative test batch produced and launched.' },
      { step: '04', title: 'Optimize & Scale', desc: 'Daily monitoring, weekly creative refresh.' },
    ],
    includes: [
      'Meta, Google, TikTok Ads management',
      'Full account setup + audit',
      'GA4 + server-side tracking',
      'Conversion API + Pixel',
      'Weekly creative production',
      'Landing page optimization input',
      'A/B test roadmap',
      'Weekly performance call',
    ],
    tools: ['Meta Ads', 'Google Ads', 'TikTok Ads', 'GA4', 'Triple Whale', 'Klaviyo', 'Hyros'],
    pricingHeading: 'Performance Marketing Pricing',
    pricingNote: 'Ad spend is not included in the package price.',
    packages: [
      { name: 'Starter Ads Plan', price: 'Starting from £299/month', description: 'A lean launch plan for early ad improvements.', features: ['Basic ad account review', 'Facebook and Instagram ad setup guidance', 'Basic audience research', '3 ad creative concepts', 'Basic tracking guidance', 'Monthly performance review'], cta: 'Get Free Ads Audit' },
      { name: 'Growth Ads Plan', price: 'Starting from £599/month', description: 'Structured paid growth across core channels.', features: ['Facebook and Instagram ad support', 'Google Ads guidance', 'Campaign strategy and optimization', 'Audience testing', '6 ad creative concepts', 'Weekly performance review'], cta: 'Start Marketing Plan', highlighted: true },
      { name: 'Scale Ads Plan', price: 'Starting from £999+/month', description: 'Multi-platform strategy for scaling campaigns.', features: ['Multi-platform marketing strategy', 'Campaign management support', 'Creative testing direction', 'Landing page improvement suggestions', 'CRO recommendations', 'Weekly reporting and strategy calls'], cta: 'Book Strategy Call' }
    ],
    faqs: [
      { question: 'What\'s your typical ROAS?', answer: 'Targets depend on margins, AOV and spend, so we set them upfront.' },
      { question: 'Do you require a minimum ad spend?', answer: 'We recommend $3K/month minimum to see statistically significant results. Below that we suggest organic-first.' },
      { question: 'Who owns the ad accounts?', answer: 'You do, always. We work inside your accounts with admin access. You own pixels, audiences, creatives — forever.' },
      { question: 'Do you write copy and edit creatives?', answer: 'Yes — our team handles copy, static creative and short-form video editing. Larger video productions can be added on.' },
      { question: 'How fast can we launch?', answer: '14 days from kickoff to live ads in most cases. Audit + tracking takes ~5 days, then creative + launch.' },
    ],
    testimonials: [
      { name: 'Ahmed Khan', role: 'Founder', company: 'Urban Threads', country: 'Pakistan', flag: '🇵🇰', rating: 5, quote: 'We scaled from $20K to $180K/month in 90 days. ROAS held above 4.0 throughout.', result: '4.1x ROAS at scale' },
      { name: 'Hira Sheikh', role: 'Marketing Director', company: 'Luxe Living', country: 'UAE', flag: '🇦🇪', rating: 5, quote: 'They cut our CAC in half and tripled our spend. Real operators.', result: '−52% CAC' },
    ],
  },
  {
    slug: 'shopify-store-development',
    title: 'Shopify Store Development',
    shortTitle: 'Shopify Dev',
    tagline: 'Fast, custom Shopify stores built to convert.',
    icon: 'ShoppingCart',
    shortDesc: 'Custom themes, app integrations, speed optimization & headless builds.',
    intro: 'We build Shopify stores that feel as premium as the brands they represent — lightning-fast, beautifully crafted, and thoroughly conversion-tested. From custom themes and complex app integrations to headless Hydrogen builds and B2B portals, our developers handle every layer of the stack. We don\'t just ship sites; we ship revenue engines.',
    benefits: [
      { icon: 'Zap', title: 'Speed-Checked Builds', desc: 'Core Web Vitals measured before launch.' },
      { icon: 'Code', title: 'Custom Functionality', desc: 'Build anything Shopify will allow.' },
      { icon: 'ShoppingCart', title: 'Conversion-First', desc: 'CRO-tested layouts, checkout flows, upsells.' },
      { icon: 'Smartphone', title: 'Mobile-Native', desc: 'Designed for phones first.' },
      { icon: 'Globe', title: 'Multi-Region Ready', desc: 'Markets, currencies, languages from day one.' },
      { icon: 'ShieldCheck', title: 'Long-Term Maintenance', desc: 'We don\'t ghost after launch.' },
    ],
    approach: [
      { step: '01', title: 'Discovery & Wireframes', desc: 'Goals, audience, structure, sitemap.' },
      { step: '02', title: 'Visual Design', desc: 'High-fidelity Figma mockups, all states.' },
      { step: '03', title: 'Development', desc: 'Theme build, apps, integrations, QA.' },
      { step: '04', title: 'Launch & Iterate', desc: 'Go-live + 30-day optimization sprint.' },
    ],
    includes: [
      'Custom Shopify theme',
      'Up to 12 unique page templates',
      'App selection + integration',
      'Speed optimization',
      'Mobile-first design',
      'Klaviyo / Mailchimp setup',
      'Migration from old platform (if needed)',
      '30 days post-launch support',
    ],
    tools: ['Shopify', 'Liquid', 'Hydrogen', 'Klaviyo', 'Recharge', 'Judge.me', 'Loox', 'Figma'],
    pricingHeading: 'Shopify Store Development Pricing',
    packages: [
      { name: 'Basic Shopify Store', price: 'Starting from £399', description: 'Essential Shopify setup for a clean launch.', features: ['Shopify theme setup', 'Homepage setup', 'Up to 4 core pages', 'Basic product structure', 'Mobile responsive setup', 'Payment and shipping guidance'], cta: 'Start Shopify Store' },
      { name: 'Conversion Shopify Store', price: 'Starting from £799', description: 'A stronger store build focused on sales flow.', features: ['Custom Shopify store setup', 'Up to 8 pages', 'Product page optimization', 'Collection page setup', 'Mobile and desktop optimization', 'Basic speed and conversion improvements'], cta: 'Build My Shopify Store', highlighted: true },
      { name: 'Premium Shopify Store', price: 'Starting from £1,499+', description: 'Advanced Shopify setup with launch support.', features: ['Advanced Shopify store setup', 'Custom sections and layouts', 'Landing page setup', 'Conversion-focused product pages', 'App setup guidance', 'Priority launch support'], cta: 'Book Shopify Consultation' }
    ],
    faqs: [
      { question: 'How long does a Shopify build take?', answer: 'Starter: 2 weeks. Growth: 4–6 weeks. Scale (headless): 8–12 weeks. We work in weekly sprints with live previews.' },
      { question: 'Do you build custom apps?', answer: 'For most needs, existing apps work. For unique flows, we build private custom apps using Shopify\'s API.' },
      { question: 'Will my site be fast?', answer: 'We optimise Core Web Vitals and test mobile speed before launch.' },
      { question: 'Do you offer ongoing maintenance?', answer: 'Yes — monthly care plans starting at $499 cover updates, bug fixes, and small feature additions.' },
    ],
    testimonials: [
      { name: 'Omar Raza', role: 'Founder', company: 'PeakFit', country: 'USA', flag: '🇺🇸', rating: 5, quote: 'Fastest store I\'ve ever shipped. Conversion rate jumped 38% on launch week.', result: '+38% CVR at launch' },
      { name: 'Ayesha Faruq', role: 'Owner', company: 'Saaya Studio', country: 'Pakistan', flag: '🇵🇰', rating: 5, quote: 'It feels like our brand finally has a home. Clean work.', result: '1.2s load time' },
    ],
  },
  {
    slug: 'shopify-store-design',
    title: 'Shopify Store Design',
    shortTitle: 'Shopify Design',
    tagline: 'Stores that look like Apple, sell like Amazon.',
    icon: 'Palette',
    shortDesc: 'Pixel-perfect Shopify UI/UX design that strengthens your brand and lifts CVR.',
    intro: 'Design isn\'t decoration — it\'s conversion. We design Shopify storefronts in Figma to feel premium, intentional and unmistakably yours. Every section, button, and pixel is chosen for clarity, hierarchy and trust.',
    benefits: [
      { icon: 'Layers', title: 'Premium Look & Feel', desc: 'Editorial-grade design that strengthens your brand.' },
      { icon: 'MousePointer', title: 'CRO-Tested Layouts', desc: 'Sections proven to lift conversion.' },
      { icon: 'Smartphone', title: 'Mobile-First', desc: 'Designed thumb-first, not desktop-down.' },
      { icon: 'Layers', title: 'Component Library', desc: 'Reusable design system in Figma.' },
      { icon: 'Zap', title: 'Dev-Ready Files', desc: 'Hand-off your devs will actually love.' },
      { icon: 'Palette', title: 'On-Brand Consistency', desc: 'Every page feels part of the same world.' },
    ],
    approach: [
      { step: '01', title: 'Brand & Audience', desc: 'Moodboards, references, positioning.' },
      { step: '02', title: 'Wireframes', desc: 'Structure-first, mobile + desktop.' },
      { step: '03', title: 'Visual Design', desc: 'Hi-fi screens in Figma, all key pages.' },
      { step: '04', title: 'Hand-Off / Build', desc: 'Files for your devs, or we build it.' },
    ],
    includes: [
      'Brand discovery workshop',
      'Moodboard + style direction',
      'Wireframes + user flows',
      'Hi-fi Figma designs (8–12 pages)',
      'Mobile + desktop versions',
      'Component library',
      '2 revision rounds',
      'Dev handoff files',
    ],
    tools: ['Figma', 'Shopify', 'FigJam', 'Photoshop', 'Illustrator'],
    pricingHeading: 'Shopify Store Design Pricing',
    packages: [
      { name: 'Starter Store Design', price: 'Starting from £249', description: 'Targeted design improvements for key sections.', features: ['Homepage design improvement', 'Basic section redesign', 'Mobile layout improvement', 'Banner design', 'Typography and spacing improvements', '1 revision round'], cta: 'Improve My Store Design' },
      { name: 'Growth Store Design', price: 'Starting from £499', description: 'Store redesign support for higher conversion.', features: ['Homepage redesign', 'Product page design improvement', 'Collection page design improvement', 'Mobile and desktop design optimization', 'Conversion-focused layout suggestions', '2 revision rounds'], cta: 'Start Store Redesign', highlighted: true },
      { name: 'Premium Store Design', price: 'Starting from £899+', description: 'Full creative direction for Shopify storefronts.', features: ['Full Shopify store design direction', 'Homepage, product, and collection page design', 'Landing page design', 'Premium section layouts', 'Creative direction', '3 revision rounds'], cta: 'Book Design Consultation' }
    ],
    faqs: [
      { question: 'Do you build the store too?', answer: 'Yes — we offer end-to-end design + development. You can also take just the design and use your own devs.' },
      { question: 'How many revisions do I get?', answer: 'Most packages include 2 full revision rounds. Additional rounds are billed hourly.' },
      { question: 'Do you work with existing Shopify themes?', answer: 'Yes. We\'ll customize Dawn, Impulse, Empire or any premium theme to match your design.' },
      { question: 'What about email & ad creative?', answer: 'Available as add-ons. Scale package includes them by default.' },
      { question: 'Do you do animation / micro-interactions?', answer: 'Yes — we prototype micro-interactions in Figma and document them for your developers.' },
    ],
    testimonials: [
      { name: 'Lina Kapoor', role: 'Creative Director', company: 'Maison Lina', country: 'India', flag: '🇮🇳', rating: 5, quote: 'Best designers we\'ve worked with. They got our brand instantly.', result: 'Launched in 5 weeks' },
      { name: 'Marco Bellini', role: 'Founder', company: 'Bellini Coffee', country: 'Italy', flag: '🇮🇹', rating: 5, quote: 'Elegant, modern, and on-brand. Exactly what we needed.', result: '+42% time on site' },
    ],
  },
  {
    slug: 'figma-ui-ux-design',
    title: 'Figma UI/UX Design',
    shortTitle: 'UI/UX Design',
    tagline: 'Beautiful product design, engineered for clarity.',
    icon: 'Figma',
    shortDesc: 'End-to-end UX research, wireframing, UI design & prototyping in Figma.',
    intro: 'From SaaS dashboards to mobile apps, we design products people actually love using. Our UX team blends research, behavioral science and pixel-craft to ship interfaces that feel obvious to use and effortlessly premium. Whether you\'re launching v1 or redesigning a mature product, we plug in as your design partner — not just a vendor.',
    benefits: [
      { icon: 'Search', title: 'UX Research', desc: 'User interviews, flow mapping, jobs-to-be-done.' },
      { icon: 'Layers', title: 'Design Systems', desc: 'Tokens, components, docs — future-proof.' },
      { icon: 'Layers', title: 'Hi-Fi UI', desc: 'Editorial-grade visual design.' },
      { icon: 'PlayCircle', title: 'Prototyping', desc: 'Clickable Figma prototypes for testing.' },
      { icon: 'Code', title: 'Dev Hand-Off', desc: 'Spec\'d, organized, dev-friendly files.' },
      { icon: 'Smartphone', title: 'Multi-Platform', desc: 'Web, iOS, Android, responsive.' },
    ],
    approach: [
      { step: '01', title: 'Research', desc: 'Users, competitors, JTBD, IA.' },
      { step: '02', title: 'Wireframes', desc: 'Low-fi flows, lo-fi screens.' },
      { step: '03', title: 'UI Design', desc: 'Hi-fi screens + design system.' },
      { step: '04', title: 'Prototype + Test', desc: 'Clickable Figma, user tests.' },
    ],
    includes: [
      'Discovery + research',
      'Information architecture',
      'Wireframes (low + hi-fi)',
      'Visual design',
      'Design system / tokens',
      'Prototype in Figma',
      'Dev-ready hand-off',
      'Async + sync collaboration',
    ],
    tools: ['Figma', 'FigJam', 'Maze', 'Notion', 'Loom', 'Lottie'],
    pricingHeading: 'Figma UI/UX Design Pricing',
    packages: [
      { name: 'Landing Page UI', price: 'Starting from £149', description: 'Focused Figma design for a single landing page.', features: ['1 landing page design', 'Desktop layout', 'Mobile responsive design', 'Basic wireframe structure', 'Figma file delivery', '1 revision round'], cta: 'Design My Landing Page' },
      { name: 'Website UI Design', price: 'Starting from £399', description: 'Multi-page website UI/UX design in Figma.', features: ['Up to 5 page designs', 'Desktop and mobile layouts', 'UX structure planning', 'Basic design system', 'Developer-ready Figma file', '2 revision rounds'], cta: 'Start UI/UX Design', highlighted: true },
      { name: 'Full Design System', price: 'Starting from £799+', description: 'Expanded design system and prototype support.', features: ['Up to 10 page designs', 'Advanced components', 'Desktop and mobile layouts', 'User flow planning', 'Interactive prototype', '3 revision rounds'], cta: 'Book UI/UX Consultation' }
    ],
    faqs: [
      { question: 'Do you do user research?', answer: 'Yes — interviews, surveys, usability testing, and flow mapping. We can use your users or recruit through Maze/UserTesting.' },
      { question: 'Do you design for mobile apps too?', answer: 'Absolutely. We design native iOS and Android following platform conventions, plus React Native if cross-platform.' },
      { question: 'Will you build a design system?', answer: 'For products with 10+ screens, yes — it saves time long-term and keeps the product consistent.' },
      { question: 'Can you work with our engineering team?', answer: 'Yes — we\'re used to async-first remote workflows with Slack/Linear/Notion. We treat your devs as partners.' },
      { question: 'How long is a typical engagement?', answer: '2–3 weeks for a small feature, 6–10 weeks for an MVP, ongoing retainers for mature products.' },
    ],
    testimonials: [
      { name: 'Daniel Cooper', role: 'CTO', company: 'StackFlow', country: 'UK', flag: '🇬🇧', rating: 5, quote: 'They lifted our product from “functional” to “delightful.” Activation jumped 19%.', result: '+19% activation' },
      { name: 'Priya Shah', role: 'PM', company: 'Vello', country: 'Canada', flag: '🇨🇦', rating: 5, quote: 'Strong designers. Sharp eye and even sharper systems thinking.', result: 'Shipped MVP in 6 weeks' },
    ],
  },
  {
    slug: 'graphic-designing',
    title: 'Graphic Designing',
    shortTitle: 'Graphic Design',
    tagline: 'Visuals that earn the scroll — every time.',
    icon: 'Brush',
    shortDesc: 'Brand identity, marketing collateral, ad creatives, packaging & social design.',
    intro: 'Great design isn\'t pretty — it\'s persuasive. Our in-house design studio crafts identity systems, ad creatives, packaging, pitch decks, and social assets that don\'t just look good — they sell. We work fast, iterate constantly, and focus closely on the details (kerning included). Whether you need 200 ad creatives a month or a complete brand overhaul, we deliver studio-grade output at agency speed.',
    benefits: [
      { icon: 'Layers', title: 'Brand Identity', desc: 'Logos, palettes, type, guidelines.' },
      { icon: 'Image', title: 'Ad Creatives', desc: 'Static + video at scale, ready for paid.' },
      { icon: 'Package', title: 'Packaging', desc: 'Unboxing experiences that go viral.' },
      { icon: 'Layers', title: 'Pitch Decks', desc: 'Investor + sales decks that close.' },
      { icon: 'Brush', title: 'Editorial Layouts', desc: 'Magazines, lookbooks, e-books.' },
      { icon: 'Zap', title: 'Fast Turnarounds', desc: '24–48h delivery on most assets.' },
    ],
    approach: [
      { step: '01', title: 'Brief', desc: 'Goals, references, brand voice.' },
      { step: '02', title: 'Concept', desc: '2–3 directions for selection.' },
      { step: '03', title: 'Design', desc: 'Refine chosen direction.' },
      { step: '04', title: 'Final Files', desc: 'All formats, properly organized.' },
    ],
    includes: [
      'Discovery + briefing',
      '2–3 design concepts',
      'Unlimited revisions (within scope)',
      'Source files (Figma, AI, PSD)',
      'Print + digital formats',
      'Brand guidelines',
      'Asset library',
      'Fast turnarounds',
    ],
    tools: ['Figma', 'Photoshop', 'Illustrator', 'After Effects', 'Canva', 'Procreate'],
    pricingHeading: 'Graphic Design Pricing',
    packages: [
      { name: 'Starter Creative Pack', price: 'Starting from £149/month', description: 'Monthly essentials for social and ad graphics.', features: ['6 social media post designs', '2 ad creative designs', 'Basic brand consistency', 'Simple promotional graphics', 'JPG and PNG delivery', 'Monthly design support'], cta: 'Start Creative Pack' },
      { name: 'Growth Design Pack', price: 'Starting from £349/month', description: 'More creative output for active campaigns.', features: ['12 social media post designs', '5 ad creative designs', 'Story and feed designs', 'Campaign graphics', 'Brand consistency support', 'Priority monthly support'], cta: 'Get Monthly Designs', highlighted: true },
      { name: 'Brand Creative Pack', price: 'Starting from £699+/month', description: 'Full monthly creative support for growing brands.', features: ['Full monthly creative support', 'Social media design support', 'Ad creative design support', 'Campaign visuals', 'Product promotional graphics', 'Priority creative support'], cta: 'Book Creative Support' }
    ],
    faqs: [
      { question: 'How fast is your turnaround?', answer: 'Standard requests: 24–48h. Larger projects (decks, packaging) 5–7 days. Scale tier: 12h on most assets.' },
      { question: 'What\'s your design style?', answer: 'We adapt to your brand. Our portfolio covers minimalist, maximalist, editorial, playful — we\'re style-agnostic, brand-loyal.' },
      { question: 'Do you do motion graphics?', answer: 'Yes — short-form motion (3–15s) for ads and social. After Effects + Lottie for product UI.' },
      { question: 'Can I cancel a monthly plan?', answer: 'Yes, anytime after the first month. No long contracts.' },
      { question: 'Do you provide source files?', answer: 'Always. You own everything we deliver — fonts, files, rights.' },
    ],
    testimonials: [
      { name: 'James O\'Hara', role: 'Founder', company: 'Cleanline Co', country: 'Australia', flag: '🇦🇺', rating: 5, quote: 'Reliable design team. We ship more, look better, and convert higher.', result: '200+ assets/mo' },
      { name: 'Aisha Bello', role: 'Brand Lead', company: 'Rooted', country: 'Nigeria', flag: '🇳🇬', rating: 5, quote: 'They get African brands and global execution. Rare combo.', result: 'Full rebrand in 3 weeks' },
    ],
  },
  {
    slug: 'custom-website-development',
    title: 'Custom Website Development',
    shortTitle: 'Web Development',
    tagline: 'Fast, modern websites that convert visitors.',
    icon: 'Code',
    shortDesc: 'Marketing sites, landing pages, SaaS apps & full-stack builds in Next.js.',
    intro: 'We build modern websites with the same engineering rigor as software products — typed, tested, optimized. Our stack of choice is Next.js + Tailwind + Vercel, but we ship in whatever stack fits your business. From conversion-optimized landing pages to multi-language marketing sites and bespoke SaaS apps, our team delivers production-grade code that\'s fast, maintainable, and built to scale.',
    benefits: [
      { icon: 'Zap', title: 'Sub-Second Loads', desc: 'Core Web Vitals: green, every time.' },
      { icon: 'Code', title: 'Modern Stack', desc: 'Next.js, Tailwind, Vercel, edge-rendered.' },
      { icon: 'Search', title: 'SEO-Native', desc: 'Schema, OG, sitemaps, fast crawl.' },
      { icon: 'ShieldCheck', title: 'Production-Grade', desc: 'Typed, tested, monitored.' },
      { icon: 'Smartphone', title: 'Mobile-First', desc: 'Pixel-perfect across every device.' },
      { icon: 'Globe', title: 'i18n-Ready', desc: 'Multi-language, multi-region from day one.' },
    ],
    approach: [
      { step: '01', title: 'Spec', desc: 'Goals, scope, tech, sitemap.' },
      { step: '02', title: 'Design', desc: 'Figma if needed, or use yours.' },
      { step: '03', title: 'Build', desc: 'Sprint-based development.' },
      { step: '04', title: 'Launch + Iterate', desc: 'Deploy to Vercel, monitor, optimize.' },
    ],
    includes: [
      'Discovery + spec',
      'Information architecture',
      'Design (or use yours)',
      'Full development',
      'CMS integration (Sanity / Contentful / etc.)',
      'SEO setup + schema',
      'Vercel / hosting setup',
      'Post-launch support',
    ],
    tools: ['Next.js', 'React', 'Tailwind', 'Sanity', 'Contentful', 'Vercel', 'TypeScript'],
    pricingHeading: 'Custom Website Development Pricing',
    packages: [
      { name: 'Business Website', price: 'Starting from £399', description: 'A professional website foundation for your business.', features: ['Up to 4 pages', 'Responsive website development', 'Contact form setup', 'Basic animations', 'Basic SEO structure', 'Mobile-friendly design'], cta: 'Build My Website' },
      { name: 'Growth Website', price: 'Starting from £799', description: 'A conversion-focused website for lead generation.', features: ['Up to 8 pages', 'Custom website development', 'Responsive design', 'Conversion-focused sections', 'Contact and lead form setup', 'Basic technical SEO setup'], cta: 'Start Website Project', highlighted: true },
      { name: 'Advanced Website', price: 'Starting from £1,499+', description: 'Advanced custom website build and project support.', features: ['Custom website development', 'Advanced page structure', 'Landing page development', 'Custom sections and animations', 'Booking or lead system guidance', 'Priority project support'], cta: 'Book Website Consultation' }
    ],
    faqs: [
      { question: 'What stack do you use?', answer: 'Default: Next.js 14 + Tailwind + TypeScript + Vercel. We also build in Astro, Remix, or WordPress if needed.' },
      { question: 'Will my site be fast?', answer: 'We optimise Core Web Vitals and test mobile speed before launch.' },
      { question: 'Do you offer CMS so I can edit content?', answer: 'Yes — we integrate Sanity, Contentful, or Notion. Non-technical teams love it.' },
      { question: 'Who hosts the site?', answer: 'Default: Vercel. We can also deploy to AWS, Netlify, or your own infra.' },
    ],
    testimonials: [
      { name: 'Sophie Laurent', role: 'CMO', company: 'Linaria', country: 'France', flag: '🇫🇷', rating: 5, quote: 'They shipped a marketing site that\'s faster than anything we\'ve built in-house.', result: '99 Lighthouse mobile' },
      { name: 'Tomi Adebayo', role: 'CTO', company: 'PayBoda', country: 'Kenya', flag: '🇰🇪', rating: 5, quote: 'Senior engineers, clean code, and careful attention to detail. Rare team.', result: 'Shipped SaaS in 10 weeks' },
    ],
  },
];

/** Original six services with SEO overhaul content merged in, followed by new pages. */
const withExtraSections = (service: ServiceMeta): ServiceMeta => {
  const extra = SERVICE_EXTRA_SECTIONS[service.slug];
  if (!extra) return service;
  // Insert extra sections before the closing "cost" section where there is one.
  const sections = service.sections || [];
  const costIndex = sections.findIndex((section) => section.id === 'cost');
  const at = costIndex === -1 ? sections.length : costIndex;
  return { ...service, sections: [...sections.slice(0, at), ...extra, ...sections.slice(at)] };
};

export const SERVICES: ServiceMeta[] = [
  ...BASE_SERVICES.map((service) => ({ ...service, ...SERVICE_OVERRIDES[service.slug] })),
  ...NEW_SERVICES,
].map(withExtraSections).map((service) => ({
  ...service,
  intro: placeholderSafe(service.intro),
  sections: stripSectionPlaceholders(service.sections),
}));

export const isServicePublished = (service: ServiceMeta): boolean => service.published !== false;

/** Services that are live, indexable and linked from navigation. */
export const PUBLISHED_SERVICES: ServiceMeta[] = SERVICES.filter(isServicePublished);

export const getServiceBySlug = (slug: string): ServiceMeta | undefined =>
  SERVICES.find((s) => s.slug === slug);

export const getPublishedServiceBySlug = (slug: string): ServiceMeta | undefined =>
  PUBLISHED_SERVICES.find((s) => s.slug === slug);

export const getRelatedServices = (currentSlug: string, count = 3): ServiceMeta[] => {
  const current = getServiceBySlug(currentSlug);
  const preferred = (current?.relatedServiceSlugs || [])
    .map((slug) => getPublishedServiceBySlug(slug))
    .filter((s): s is ServiceMeta => Boolean(s));
  const rest = PUBLISHED_SERVICES.filter(
    (s) => s.slug !== currentSlug && !preferred.some((p) => p.slug === s.slug),
  );
  return [...preferred, ...rest].slice(0, count);
};
