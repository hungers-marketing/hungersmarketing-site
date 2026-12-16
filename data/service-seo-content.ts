import type { ServiceMeta } from '@/types';

/**
 * SEO overhaul content for the six original service pages.
 * Merged over the base entries in data/services.ts with expanded SEO copy.
 */
type ServiceOverride = Partial<ServiceMeta>;

const REVIEWED = '2026-11-05';

export const SERVICE_OVERRIDES: Record<string, ServiceOverride> = {
  'shopify-store-development': {
    wave: 1,
    published: true,
    updatedAt: REVIEWED,
    primaryKeyword: 'Shopify development agency',
    metaTitle: 'Shopify Development Agency',
    metaDescription:
      'Shopify development agency for custom themes, Online Store 2.0 sections, app integrations and headless builds. Serving UK, US and UAE brands remotely.',
    h1: 'Shopify Development Agency for Custom, Fast Stores',
    answer:
      'Hungers Marketing is a Shopify development agency that builds and extends Shopify stores for ecommerce brands in the UK, US and UAE. We write custom Liquid themes, Online Store 2.0 sections, app integrations and headless storefronts, and we hand over code your team can edit without calling a developer for every change.',
    intro:
      'Most Shopify projects do not fail on design. They fail on the details underneath: a theme that is hard to edit, apps that slow every page, product data that does not fit the templates, and tracking that breaks after launch. Our development work starts with those details. We map your catalogue, content and integrations first, then build a store that your marketing team can run day to day. Projects range from a focused theme customisation to a fully custom build, a migration from another platform, or a headless front end on Hydrogen when the business case supports it.',
    benefits: [
      { icon: 'Code', title: 'Custom Liquid themes', desc: 'Sections and templates written for your catalogue, not bent from a demo.' },
      { icon: 'Layers', title: 'Online Store 2.0 sections', desc: 'Merchandisers can rearrange pages in the theme editor without code.' },
      { icon: 'Zap', title: 'Performance budget', desc: 'We measure Core Web Vitals before and after, and keep app scripts in check.' },
      { icon: 'ShoppingCart', title: 'Checkout-aware builds', desc: 'Cart, upsell and checkout extensions planned around how you sell.' },
      { icon: 'Globe', title: 'Markets ready', desc: 'Currencies, languages, duties and domains configured with Shopify Markets.' },
      { icon: 'ShieldCheck', title: 'Clean handover', desc: 'Documented code, staff training and a post-launch support window.' },
    ],
    approach: [
      { step: '01', title: 'Discovery and scope', desc: 'Catalogue, integrations, content model and success measures agreed in writing.' },
      { step: '02', title: 'Design or theme selection', desc: 'Figma designs, or a premium theme chosen against your requirements.' },
      { step: '03', title: 'Build and integrate', desc: 'Theme development, metafields, apps, tracking and data import on a staging theme.' },
      { step: '04', title: 'QA, launch and handover', desc: 'Device testing, speed checks, redirects, go-live and a support window.' },
    ],
    sections: [
      {
        id: 'who-its-for',
        heading: 'Who is Shopify development for?',
        paragraphs: [
          'Our development service suits ecommerce brands that have outgrown a template, are moving to Shopify from another platform, or need features their current theme cannot support. Typical clients are founder-led DTC brands in skincare, fashion, jewellery and lifestyle, plus established retailers adding a direct channel.',
          'If you only need small fixes, our support and maintenance retainer is usually a better fit. If you are unsure what your store needs, start with a Shopify store audit and we will tell you which work is worth paying for.',
        ],
      },
      {
        id: 'custom-themes',
        heading: 'Custom Shopify themes and Online Store 2.0',
        paragraphs: [
          'Online Store 2.0 lets every page, not only the homepage, be built from sections and app blocks. We use it to give your team reusable sections for product storytelling, comparison tables, ingredient lists, size guides, bundles and FAQs, all editable in the theme editor.',
          'Product data lives in metafields and metaobjects rather than hard-coded templates, so a new product line does not need a developer. We keep the theme close to Shopify conventions so future theme updates and app installs stay predictable.',
        ],
      },
      {
        id: 'headless',
        heading: 'When does a headless Shopify build make sense?',
        paragraphs: [
          'Headless means Shopify runs the catalogue, cart and checkout while a separate front end, usually Hydrogen or Next.js, renders the pages. It gives complete design freedom and can be very fast, but it costs more to build and maintain, and some apps will not work without custom integration.',
          'We recommend headless only when a brand has content or interaction requirements a theme cannot meet, a team that can maintain a codebase, and a budget for ongoing development. For most stores, a well-built Online Store 2.0 theme is the better investment.',
        ],
      },
      {
        id: 'comparison',
        heading: 'Theme customisation vs custom theme vs headless',
        table: {
          caption: 'Comparison of Shopify build approaches',
          columns: [
            { key: 'factor', label: 'Factor' },
            { key: 'customise', label: 'Customise a premium theme' },
            { key: 'custom', label: 'Custom Liquid theme', isPrimary: true },
            { key: 'headless', label: 'Headless (Hydrogen)' },
          ],
          rows: [
            { factor: 'Best for', customise: 'New stores, tight budgets', custom: 'Growing brands with specific needs', headless: 'Content-heavy or app-like experiences' },
            { factor: 'Design freedom', customise: 'Limited to theme options', custom: 'High', headless: 'Complete' },
            { factor: 'Theme editor control', customise: 'Full', custom: 'Full, with custom sections', headless: 'Needs a CMS' },
            { factor: 'App compatibility', customise: 'Full', custom: 'Full', headless: 'Partial, needs integration work' },
            { factor: 'Ongoing cost', customise: 'Low', custom: 'Moderate', headless: 'Highest' },
          ],
        },
      },
      {
        id: 'deliverables',
        heading: 'What you receive at launch',
        bullets: [
          'A live Shopify theme with documented custom sections and templates',
          'Product, collection and content templates mapped to your metafields',
          'Configured apps, payments, shipping, taxes and Shopify Markets',
          'GA4, Meta pixel and Conversions API events checked on the live store',
          '301 redirects for any changed URLs and a submitted sitemap',
          'A recorded walkthrough of the theme editor for your team',
        ],
      },
      {
        id: 'cost',
        heading: 'What affects the cost of Shopify development?',
        paragraphs: [
          'Cost depends on how many unique templates you need, whether we design from scratch or start from a premium theme, the number of apps and third-party integrations, how much product data needs cleaning or importing, and whether you are migrating from another platform. Multi-market setups and custom app work add time.',
          'The packages below are starting points. We send a fixed written quote after a short discovery call so you know the full scope before work begins.',
        ],
      },
    ],
    faqs: [
      { question: 'How long does a Shopify development project take?', answer: 'It depends on scope. A theme customisation is far quicker than a custom theme, and a migration or headless build takes longer again. After discovery we give you a written timeline with milestones, and we work on a staging theme so you can review progress every week before anything goes live.' },
      { question: 'Do you build custom Shopify themes or customise existing ones?', answer: 'Both. If a premium theme already covers most of your needs, customising it is faster and cheaper. If your catalogue, content or brand needs something a theme cannot do cleanly, we build a custom Liquid theme on Online Store 2.0 so every page stays editable in the theme editor.' },
      { question: 'Can you build a headless Shopify store with Hydrogen?', answer: 'Yes, when it is the right choice. Headless gives full design control but costs more to build and maintain, and some apps need custom integration. We review your requirements first and will tell you honestly if a well-built Online Store 2.0 theme would serve you better for less money.' },
      { question: 'Will my Shopify store be fast after you build it?', answer: 'Speed is part of our acceptance checks. We measure Core Web Vitals on key templates before launch, limit app scripts, compress and size images correctly, and lazy-load below-the-fold media. We share the before and after measurements with you rather than promising a fixed score in advance.' },
      { question: 'Do you offer support after launch?', answer: 'Every build includes a post-launch support window for fixes. After that, many clients move to our Shopify support and maintenance retainer, which covers theme updates, small features, app changes and troubleshooting, so you have a developer on call without hiring one in-house.' },
      { question: 'Who owns the code and the store?', answer: 'You do. The store is created in or transferred to your own Shopify account, and all theme code, designs and documentation are yours on final payment. We work through collaborator access, so you can remove our access at any time without losing anything.' },
    ],
    testimonials: [],
    caseStudySlugs: ['clean-kind', 'niswa-fashion', 'primally-pure'],
    relatedServiceSlugs: ['shopify-store-design', 'shopify-migration', 'shopify-support-maintenance', 'shopify-audit'],
    relatedPostSlugs: ['shopify-agency-pricing-2026', 'shopify-app-stack-2025'],
    marketPaths: ['/shopify-agency-uk', '/shopify-agency-usa'],
  },

  'shopify-store-design': {
    wave: 1,
    published: true,
    updatedAt: REVIEWED,
    primaryKeyword: 'Shopify design agency',
    metaTitle: 'Shopify Design Agency',
    metaDescription:
      'Shopify design agency creating Figma storefront designs, product page layouts and mobile-first redesigns for DTC brands in the UK, US and UAE.',
    h1: 'Shopify Design Agency for Premium DTC Storefronts',
    tagline: 'Storefront design that explains the product and earns the click.',
    answer:
      'Hungers Marketing is a Shopify design agency that designs storefronts in Figma for DTC brands in the UK, US and UAE. We plan homepage, collection and product page layouts around how your customers decide, design mobile first, and hand developers files that map directly to Shopify sections, so the build matches the design.',
    intro:
      'A Shopify store has a few seconds to answer three questions: what is this, why is it better, and can I trust it. Good design answers them in that order. We start with your products, customers and the objections your support inbox hears every week, then design the pages that carry the most revenue: product pages, collections, the homepage, cart and key landing pages. Every design is mobile first because that is where most ecommerce browsing happens, and every section is planned so it can be built as a reusable Shopify section.',
    benefits: [
      { icon: 'Layers', title: 'Brand-led look', desc: 'Typography, colour and imagery that match your positioning.' },
      { icon: 'MousePointer', title: 'Decision-first layouts', desc: 'Pages ordered around the questions buyers actually ask.' },
      { icon: 'Smartphone', title: 'Mobile first', desc: 'Designed for thumbs and small screens before desktop.' },
      { icon: 'Layers', title: 'Section library', desc: 'A Figma component set that mirrors your Shopify sections.' },
      { icon: 'Zap', title: 'Dev-ready files', desc: 'Specs, states and spacing your developers can build from.' },
      { icon: 'Target', title: 'Testable ideas', desc: 'Design decisions written as hypotheses you can A/B test.' },
    ],
    sections: [
      {
        id: 'who-its-for',
        heading: 'Who needs a Shopify design agency?',
        paragraphs: [
          'Brands launching on Shopify that want more than a stock theme, brands whose store no longer reflects the product or price point, and teams planning a rebuild who want designs signed off before development starts. We also design individual high-value pages, such as a hero product page or a campaign landing page, for stores that do not need a full redesign.',
        ],
      },
      {
        id: 'what-we-design',
        heading: 'Which pages do we design?',
        bullets: [
          'Homepage and navigation, including mega menus for large catalogues',
          'Collection pages with filters, badges and merchandising rules',
          'Product pages with galleries, variant pickers, size or shade guides and reviews',
          'Cart drawer, upsell and free-shipping messaging',
          'Landing pages for campaigns, bundles and product launches',
          'About, FAQ, shipping and returns pages that answer pre-purchase questions',
        ],
      },
      {
        id: 'comparison',
        heading: 'Theme restyle vs full Shopify redesign',
        table: {
          caption: 'Comparison of Shopify design scopes',
          columns: [
            { key: 'factor', label: 'Factor' },
            { key: 'restyle', label: 'Theme restyle' },
            { key: 'redesign', label: 'Full redesign', isPrimary: true },
          ],
          rows: [
            { factor: 'What changes', restyle: 'Colours, fonts, imagery, section order', redesign: 'Layouts, components, navigation and content structure' },
            { factor: 'Figma deliverable', restyle: 'Key page mock-ups', redesign: 'Full page set plus component library' },
            { factor: 'Build effort', restyle: 'Low, inside existing theme settings', redesign: 'Custom sections or a custom theme' },
            { factor: 'Best for', restyle: 'Stores with a solid structure', redesign: 'Rebrands, new categories, poor conversion paths' },
          ],
        },
      },
      {
        id: 'deliverables',
        heading: 'Design deliverables',
        bullets: [
          'Desktop and mobile Figma designs for every agreed page',
          'A component library that matches your planned Shopify sections',
          'Interaction notes for hover, open, loading and empty states',
          'Exported assets and a type and colour specification',
          'A handover call with your developer or our build team',
        ],
      },
      {
        id: 'cost',
        heading: 'What affects the cost of Shopify store design?',
        paragraphs: [
          'The number of unique page templates, whether a brand identity already exists, how many revision rounds you need, and whether you want a component library for future pages all affect cost. Copywriting and photography direction can be added if you do not have them.',
        ],
      },
    ],
    faqs: [
      { question: 'Do you also build the Shopify store after designing it?', answer: 'Yes. Most clients have us design and build, which keeps the design intact through development. If you already have developers, we hand over Figma files, a component library and specifications that map to Shopify sections, and we can join a handover call to answer their questions.' },
      { question: 'Can you redesign my store without changing themes?', answer: 'Often, yes. If your current theme is well built, we can restyle it and design new sections inside it, which is faster and cheaper than a full rebuild. We review your theme first and tell you whether a restyle will meet your goals or a new theme is needed.' },
      { question: 'How many design revisions are included?', answer: 'Each package states its revision rounds, and the number is confirmed in your written quote. We share work early as low-fidelity layouts so big changes happen before detailed design, which keeps revision rounds focused on refinement rather than starting again.' },
      { question: 'Do you design for mobile first?', answer: 'Yes. We design the mobile version of each page first because most ecommerce browsing happens on phones, then adapt it for desktop. Navigation, product galleries, variant pickers and the cart drawer are designed for one-handed use and tested on real devices before sign-off.' },
      { question: 'Will the new design improve my conversion rate?', answer: 'Good design removes friction and answers buyer questions, which usually helps, but we will not promise a specific uplift. We write each major change as a hypothesis, and if you have enough traffic we can A/B test it so you see measured results rather than opinions.' },
    ],
    testimonials: [],
    caseStudySlugs: ['oshuana', '4ocean', 'clean-kind'],
    relatedServiceSlugs: ['shopify-store-development', 'figma-ui-ux-design', 'shopify-audit'],
    relatedPostSlugs: ['shopify-cro-checklist-2025', 'brand-identity-d2c'],
    marketPaths: ['/shopify-agency-uk', '/shopify-agency-usa'],
  },

  'performance-marketing': {
    wave: 1,
    published: true,
    updatedAt: REVIEWED,
    primaryKeyword: 'ecommerce performance marketing agency',
    metaTitle: 'Ecommerce Performance Marketing Agency',
    metaDescription:
      'Ecommerce performance marketing agency running Meta, Google and TikTok ads for Shopify brands, with server-side tracking and weekly revenue reports.',
    h1: 'Ecommerce Performance Marketing Agency for Shopify Brands',
    tagline: 'Paid media measured against revenue, not clicks.',
    answer:
      'Hungers Marketing is an ecommerce performance marketing agency that plans and runs paid media for Shopify brands in the UK, US and UAE. We manage Meta, Google and TikTok campaigns, fix tracking before we spend, produce creative for testing, and report weekly on revenue, acquisition cost and return on ad spend.',
    intro:
      'Paid media works when three things line up: tracking you can trust, creative that earns attention, and a store that converts the traffic. We check all three before scaling budget. That means auditing your pixel, Conversions API and GA4 events, building a campaign structure that matches how your customers buy, and running a steady programme of creative tests. Ad accounts stay in your name, and every report ties spend back to orders in Shopify, not just platform-reported conversions.',
    benefits: [
      { icon: 'BarChart3', title: 'Tracking first', desc: 'Pixel, Conversions API and GA4 checked before budget goes up.' },
      { icon: 'Target', title: 'Channel fit', desc: 'Meta, Google and TikTok used for the jobs each does best.' },
      { icon: 'Layers', title: 'Creative testing', desc: 'Hooks, formats and offers tested in a planned sequence.' },
      { icon: 'Layers', title: 'Full funnel', desc: 'Prospecting, retargeting and retention working together.' },
      { icon: 'TrendingUp', title: 'Revenue reporting', desc: 'Weekly reports reconciled with Shopify orders.' },
      { icon: 'ShieldCheck', title: 'You own the accounts', desc: 'Ad accounts, pixels and audiences stay yours.' },
    ],
    sections: [
      {
        id: 'channels',
        heading: 'Which channels do we manage?',
        subsections: [
          { heading: 'Meta ads (Facebook and Instagram)', paragraphs: ['Usually the main demand-creation channel for DTC brands. We run creative-led prospecting, retargeting and catalogue ads, with Conversions API so optimisation is based on real purchases.'] },
          { heading: 'Google Ads and Google Shopping', paragraphs: ['Captures people already searching. We manage Shopping and Performance Max feeds from your Shopify catalogue, brand and non-brand search, and YouTube where it fits.'] },
          { heading: 'TikTok ads', paragraphs: ['Useful for younger audiences and products that demonstrate well on video. We test TikTok when your creative capacity and audience support it, rather than by default.'] },
        ],
      },
      {
        id: 'who-its-for',
        heading: 'Who is performance marketing for?',
        paragraphs: [
          'Shopify brands with a proven product, a store that converts, and the margin to pay for customer acquisition. If tracking is broken or the store converts poorly, we will say so and fix those first, because more ad spend only magnifies the problem.',
        ],
      },
      {
        id: 'comparison',
        heading: 'In-house team vs freelancer vs agency',
        table: {
          caption: 'Comparison of ways to run paid media',
          columns: [
            { key: 'factor', label: 'Factor' },
            { key: 'inhouse', label: 'In-house hire' },
            { key: 'freelancer', label: 'Freelancer' },
            { key: 'agency', label: 'Hungers Marketing', isPrimary: true },
          ],
          rows: [
            { factor: 'Channels covered', inhouse: 'Usually one or two', freelancer: 'Usually one', agency: 'Meta, Google and TikTok' },
            { factor: 'Creative production', inhouse: 'Separate hire', freelancer: 'Rarely included', agency: 'Included in plans' },
            { factor: 'Tracking and CRO input', inhouse: 'Depends on hire', freelancer: 'Limited', agency: 'Built into onboarding' },
            { factor: 'Cover during absence', inhouse: 'None', freelancer: 'None', agency: 'Team cover' },
          ],
        },
      },
      {
        id: 'reporting',
        heading: 'How do we report results?',
        paragraphs: [
          'Each week you get a short report covering spend, revenue, new customer acquisition cost, return on ad spend and the tests in progress, reconciled with Shopify orders. Monthly, we review what we learnt and agree the next set of tests. Ad spend is paid directly by you to the platforms and is never marked up.',
        ],
      },
      {
        id: 'cost',
        heading: 'What affects the cost of performance marketing?',
        paragraphs: [
          'Management fees depend on the number of channels, the volume of creative you need each month, and how much tracking or landing page work is required. Ad spend is separate and set with you based on margins and goals.',
        ],
      },
    ],
    faqs: [
      { question: 'What return on ad spend should I expect?', answer: 'It depends on your margins, average order value, category and how strong your store converts, so we do not quote an average. During onboarding we work out the break-even return on ad spend for your business and set targets from that, then report weekly against them.' },
      { question: 'Is there a minimum ad budget?', answer: 'There is no fixed minimum, but very small budgets produce too little data to learn from quickly. On the discovery call we look at your product price, margins and goals and recommend a budget that can give useful results. If paid media is not yet right for you, we will say so.' },
      { question: 'Who owns the ad accounts and data?', answer: 'You do. We work inside your own Meta Business Manager, Google Ads and TikTok accounts with partner access. Pixels, audiences, creative and historic data remain yours if we stop working together, and you can remove our access at any time.' },
      { question: 'Do you create the ad creative?', answer: 'Yes. Our plans include static and short-form video creative, copy and iterations based on test results. If you have an in-house creative team or user-generated content creators, we brief them and test their assets inside the same testing framework so nothing is wasted.' },
      { question: 'How quickly can campaigns go live?', answer: 'After access is granted we audit tracking and the account, fix anything that would distort results, then launch the first campaigns and creative tests. The exact timing depends on how much tracking work is needed and how quickly creative is approved, and we confirm it in your onboarding plan.' },
    ],
    testimonials: [],
    caseStudySlugs: ['perfect-white-tee'],
    relatedServiceSlugs: ['meta-ads-management', 'google-ads-management', 'shopify-cro', 'shopify-audit'],
    relatedPostSlugs: ['google-ads-vs-meta-ads-shopify-2026', 'meta-ads-creative-framework', 'tiktok-shop-launch-playbook'],
    marketPaths: ['/shopify-agency-uk', '/shopify-agency-usa'],
  },

  'custom-website-development': {
    wave: 2,
    published: true,
    updatedAt: REVIEWED,
    primaryKeyword: 'custom ecommerce website development',
    metaTitle: 'Custom Ecommerce Website Development',
    metaDescription:
      'Custom ecommerce website development in Next.js and Node.js for brands that need more than a theme: fast marketing sites, portals and custom platforms.',
    h1: 'Custom Ecommerce Website Development',
    answer:
      'Hungers Marketing provides custom ecommerce website development for brands whose needs go beyond a Shopify theme. We build fast marketing sites, customer portals and bespoke platforms in Next.js, React and Node.js, connect them to Shopify or your existing systems, and hand over typed, documented code your team can maintain.',
    intro:
      'Sometimes a store theme is not enough. You might need a marketing site that loads instantly and ranks well, a customer or trade portal, a booking system, or a platform with its own data and user roles. We build those in Next.js with TypeScript and Tailwind CSS, backed by Node.js and a relational database where needed. Where commerce is involved we usually keep Shopify as the engine for products, cart and checkout, and build the custom parts around it.',
    benefits: [
      { icon: 'Code', title: 'Typed, tested code', desc: 'TypeScript, reviewed pull requests and documented setup.' },
      { icon: 'Zap', title: 'Fast by default', desc: 'Server rendering, image optimisation and minimal scripts.' },
      { icon: 'Search', title: 'Search friendly', desc: 'Clean URLs, metadata, structured data and sitemaps built in.' },
      { icon: 'Layers', title: 'Editable content', desc: 'A CMS or admin area so your team can update pages.' },
      { icon: 'Globe', title: 'Integrations', desc: 'Shopify, payments, CRMs and email platforms connected.' },
      { icon: 'ShieldCheck', title: 'Yours to keep', desc: 'Code in your repository, hosted on your accounts.' },
    ],
    sections: [
      {
        id: 'who-its-for',
        heading: 'When do you need a custom website instead of a theme?',
        paragraphs: [
          'Choose custom development when you need user accounts with roles, complex forms or calculators, data from several systems on one page, or performance and design control that a theme cannot give. If your needs are standard ecommerce, a Shopify theme is cheaper and easier to run, and we will recommend it.',
        ],
      },
      {
        id: 'examples',
        heading: 'What have we built?',
        paragraphs: [
          'Our published work includes a full-stack education platform with a custom learning management system, enrolment, finance and admin modules for Pakistan Skills Bridge Institute, and a custom software platform for TechSolutions. Both case studies describe the scope and stack in detail.',
        ],
      },
      {
        id: 'comparison',
        heading: 'Shopify theme vs custom Next.js site',
        table: {
          caption: 'Comparison of Shopify theme and custom development',
          columns: [
            { key: 'factor', label: 'Factor' },
            { key: 'theme', label: 'Shopify theme' },
            { key: 'custom', label: 'Custom Next.js', isPrimary: true },
          ],
          rows: [
            { factor: 'Build cost', theme: 'Lower', custom: 'Higher' },
            { factor: 'Design and feature freedom', theme: 'Within theme limits', custom: 'Complete' },
            { factor: 'Content editing', theme: 'Theme editor', custom: 'CMS or custom admin' },
            { factor: 'Maintenance', theme: 'Shopify handles hosting', custom: 'Needs hosting and updates' },
          ],
        },
      },
      {
        id: 'cost',
        heading: 'What affects the cost of a custom website?',
        paragraphs: [
          'Number of page types, user roles, integrations, content management needs, and whether you need an admin dashboard all affect cost. We scope these in a short discovery phase and quote a fixed price for the agreed scope.',
        ],
      },
    ],
    faqs: [
      { question: 'Which technologies do you use for custom websites?', answer: 'Our default stack is Next.js with React, TypeScript and Tailwind CSS on the front end, and Node.js with a relational database such as MySQL or PostgreSQL where a back end is needed. We choose hosting with you and can deploy to your preferred provider so you keep full control.' },
      { question: 'Can a custom website work with Shopify?', answer: 'Yes. A common pattern is to keep Shopify for products, cart and checkout, and build a custom front end or companion portal that reads from Shopify through its APIs. That gives you design freedom while Shopify continues to handle payments, taxes and order management reliably.' },
      { question: 'Will I be able to edit content myself?', answer: 'Yes. We either connect a headless CMS or build a simple admin area, depending on how often content changes and who edits it. Your team gets training and short written guides, so routine updates such as new pages, images and blog posts do not need a developer.' },
      { question: 'Is a custom website good for SEO?', answer: 'It can be very good, because we control rendering, speed, URLs and structured data. We server-render content, generate sitemaps and metadata automatically, and add redirects when URLs change. SEO still depends on content quality and links, which we can help with through our Shopify SEO service.' },
      { question: 'Who owns the code when the project ends?', answer: 'You do. The code lives in a repository under your account, deployed to hosting you control, and full ownership passes to you on final payment. We document the setup so another developer could take over if you ever needed them to.' },
    ],
    testimonials: [],
    caseStudySlugs: ['pakistan-skills-bridge-institute', 'techsolutions'],
    relatedServiceSlugs: ['shopify-store-development', 'figma-ui-ux-design', 'shopify-seo'],
    relatedPostSlugs: ['ecommerce-seo-2025'],
  },

  'figma-ui-ux-design': {
    wave: 2,
    published: true,
    updatedAt: REVIEWED,
    primaryKeyword: 'ecommerce UI UX design',
    metaTitle: 'Ecommerce UI UX Design in Figma',
    metaDescription:
      'Ecommerce UI UX design in Figma: user flows, wireframes, design systems and prototypes for online stores, portals and web apps, ready for developers.',
    h1: 'Ecommerce UI UX Design in Figma',
    answer:
      'Hungers Marketing offers ecommerce UI UX design in Figma for online stores, customer portals and web applications. We map user flows, test wireframes, then produce high-fidelity designs and a component library that developers can build from directly, so the product you launch matches what you approved and stays consistent as it grows.',
    intro:
      'UI UX design is how a product feels to use: whether people find what they need, understand what to do next and trust the result. We work in Figma from flows and wireframes through to polished screens and clickable prototypes. For ecommerce, that means navigation, search, product discovery, account areas and checkout-adjacent flows. For portals and web apps, it means dashboards, forms and multi-step tasks that need to be quick and error-free.',
    benefits: [
      { icon: 'MousePointer', title: 'Flow first', desc: 'User flows mapped before any screen is designed.' },
      { icon: 'Layers', title: 'Design systems', desc: 'Reusable components and tokens for consistent screens.' },
      { icon: 'Smartphone', title: 'Responsive', desc: 'Mobile, tablet and desktop layouts for every screen.' },
      { icon: 'Layers', title: 'Prototypes', desc: 'Clickable Figma prototypes for testing and sign-off.' },
      { icon: 'Code', title: 'Developer handover', desc: 'Specs, states and assets ready for build.' },
      { icon: 'Eye', title: 'Accessibility', desc: 'Contrast, focus states and readable type checked.' },
    ],
    sections: [
      {
        id: 'process',
        heading: 'How does our UI UX design process work?',
        paragraphs: [
          'We start with goals, users and constraints, then map the key user flows. Low-fidelity wireframes come next so structure is agreed before visual design. High-fidelity screens and a component library follow, and finally a prototype and handover pack for developers.',
        ],
      },
      {
        id: 'comparison',
        heading: 'Wireframes vs high-fidelity designs vs prototypes',
        table: {
          caption: 'Comparison of UI UX deliverables',
          columns: [
            { key: 'factor', label: 'Deliverable' },
            { key: 'purpose', label: 'Purpose' },
            { key: 'when', label: 'When it is used', isPrimary: true },
          ],
          rows: [
            { factor: 'Wireframes', purpose: 'Agree structure and content order', when: 'Early, before visual design' },
            { factor: 'High-fidelity designs', purpose: 'Final look, states and spacing', when: 'Sign-off and development' },
            { factor: 'Clickable prototype', purpose: 'Test flows with real users', when: 'Before build, for complex flows' },
            { factor: 'Component library', purpose: 'Keep future screens consistent', when: 'Products with many screens' },
          ],
        },
      },
      {
        id: 'cost',
        heading: 'What affects the cost of UI UX design?',
        paragraphs: [
          'The number of screens and flows, whether a design system is needed, how many device sizes are designed, the depth of research or user testing, and revision rounds. Packages below are starting points, and we confirm scope in writing.',
        ],
      },
    ],
    faqs: [
      { question: 'Do you carry out user research?', answer: 'Yes, scaled to your budget. That can be stakeholder interviews, reviewing analytics and support tickets, short customer surveys, or usability tests on a prototype. For smaller projects we rely on existing data and heuristic reviews, and we tell you which assumptions should be tested after launch.' },
      { question: 'Can you design web apps and dashboards as well as stores?', answer: 'Yes. Besides ecommerce storefronts we design customer portals, admin dashboards and learning platforms. These need careful information architecture, clear forms and good empty and error states, which we design alongside the main screens so developers are not left guessing during the build.' },
      { question: 'Will you create a design system?', answer: 'For products with many screens or a long roadmap, yes. A design system of components, colour and type tokens and usage notes keeps new screens consistent and speeds up both design and development. For a small site, a lighter component set is usually enough.' },
      { question: 'Can you work with our own developers?', answer: 'Yes. We hand over organised Figma files with components, states, spacing and exported assets, and we can join your sprint planning or answer questions in your project tools. If you prefer, our own development team can build the designs too.' },
      { question: 'What do I receive at the end of a UI UX project?', answer: 'You receive the Figma files with all agreed screens for each device size, a component library, a clickable prototype where included, exported assets and a short handover document. All files are transferred to your Figma account and are yours to use and change.' },
    ],
    testimonials: [],
    caseStudySlugs: ['oshuana', '4ocean', 'pakistan-skills-bridge-institute'],
    relatedServiceSlugs: ['shopify-store-design', 'custom-website-development', 'shopify-store-development'],
    relatedPostSlugs: ['shopify-cro-checklist-2025'],
  },

  'graphic-designing': {
    published: true,
    updatedAt: REVIEWED,
    primaryKeyword: 'ecommerce graphic design services',
    metaTitle: 'Ecommerce Graphic Design Services',
    metaDescription:
      'Ecommerce graphic design services for ad creative, social posts, product graphics and brand identity, produced monthly for Shopify brands in the UK and US.',
    h1: 'Ecommerce Graphic Design Services for Shopify Brands',
    answer:
      'Hungers Marketing provides ecommerce graphic design services for Shopify brands that need a steady flow of ad creative, social posts, product graphics and campaign visuals. Our designers work from your brand guidelines, or create them, and deliver editable source files every month so your marketing never waits on design.',
    intro:
      'Ecommerce brands use a lot of design: new ad variations every week, social posts, email banners, product infographics, packaging and seasonal campaigns. We provide that as a monthly creative service or as one-off projects such as a brand identity. Every asset is built from your brand system so the store, ads and emails look like one brand, and source files are always handed over.',
    benefits: [
      { icon: 'Layers', title: 'Ad creative', desc: 'Static and motion variations for testing on Meta and TikTok.' },
      { icon: 'Palette', title: 'Brand identity', desc: 'Logo, type, colour and usage guidelines.' },
      { icon: 'Layers', title: 'Campaign kits', desc: 'Matching assets for ads, email, social and store banners.' },
      { icon: 'ShoppingCart', title: 'Product graphics', desc: 'Infographics, comparison and ingredient visuals.' },
      { icon: 'Zap', title: 'Monthly capacity', desc: 'Planned output each month, prioritised with you.' },
      { icon: 'ShieldCheck', title: 'Source files', desc: 'Editable files and full rights on delivery.' },
    ],
    sections: [
      {
        id: 'who-its-for',
        heading: 'Who uses our graphic design service?',
        paragraphs: [
          'Shopify brands running paid social that need new creative every week, brands preparing a launch or rebrand, and marketing teams without an in-house designer. Creative is often paired with our performance marketing service so test results feed straight back into the next round of designs.',
        ],
      },
      {
        id: 'comparison',
        heading: 'Monthly creative plan vs one-off project',
        table: {
          caption: 'Comparison of graphic design engagement types',
          columns: [
            { key: 'factor', label: 'Factor' },
            { key: 'monthly', label: 'Monthly plan', isPrimary: true },
            { key: 'project', label: 'One-off project' },
          ],
          rows: [
            { factor: 'Best for', monthly: 'Ongoing ads and social', project: 'Identity, packaging, launches' },
            { factor: 'Billing', monthly: 'Monthly', project: 'Fixed project fee' },
            { factor: 'Planning', monthly: 'Monthly creative calendar', project: 'Brief and milestones' },
          ],
        },
      },
      {
        id: 'cost',
        heading: 'What affects the cost of graphic design?',
        paragraphs: [
          'Monthly volume, the mix of static and motion work, the number of formats per asset, and turnaround expectations. Brand identity and packaging are quoted as projects.',
        ],
      },
    ],
    faqs: [
      { question: 'How quickly do you turn around design requests?', answer: 'Turnaround depends on the size of the request and your plan. Simple social and ad variations are fastest, while identity, packaging and pitch decks take longer because they need concepts and review rounds. We agree a monthly calendar and expected turnaround times when you start.' },
      { question: 'Can you design to our existing brand guidelines?', answer: 'Yes. We work from your guidelines, fonts and asset library so everything stays consistent. If you do not have guidelines, we can create a lightweight brand system first, covering logo usage, colour, type and image style, so all future assets follow the same rules.' },
      { question: 'Do you create motion graphics for ads?', answer: 'Yes. We produce short motion pieces for Meta, TikTok and Instagram, such as animated product benefits, text-led hooks and simple product demonstrations. Longer video production or filming can be arranged separately when your campaign needs it.' },
      { question: 'Can I cancel a monthly design plan?', answer: 'Monthly plans run month to month after the agreed initial period, and the notice period is set out in your agreement. Any assets delivered up to the end of your plan, including source files, remain yours to keep and use.' },
      { question: 'Do I get the source files and rights?', answer: 'Yes. You receive editable source files for every asset, and usage rights transfer to you on payment. Where stock images or licensed fonts are used, we tell you which licences apply and purchase them in your name where needed.' },
    ],
    testimonials: [],
    caseStudySlugs: ['perfect-white-tee'],
    relatedServiceSlugs: ['performance-marketing', 'shopify-store-design'],
    relatedPostSlugs: ['meta-ads-creative-framework', 'brand-identity-d2c'],
  },
};
