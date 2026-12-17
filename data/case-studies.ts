import type { BespokeCaseStudyDetails } from "@/types";
import { HUNGERSGROWTH_CASE_STUDY } from "@/data/case-study-details/hungersgrowth";

export const CASE_STUDY_DETAILS: Record<string, BespokeCaseStudyDetails> = {
  hungersgrowth: HUNGERSGROWTH_CASE_STUDY,
  "perfect-white-tee": {
    challenge:
      "Perfect White Tee was a premium California essentials brand: strong product, zero digital infrastructure. They had no Shopify store, no brand system, no paid media, and no email list. Their entire revenue depended on wholesale with no direct-to-consumer channel. Without a full-stack build from the ground up, they had no path to capturing the US DTC market.",
    strategy:
      "We took full ownership of every growth lever from day one. We designed and built a custom Shopify 2.0 store with Liquid development, mobile-first UX, and a conversion-optimised product page architecture. Simultaneously, we developed a complete brand identity system: typography, colour palette, and art direction tailored for the US premium essentials market.\n\nOnce the store was live, we launched a full-funnel Meta Ads structure built around creative testing first, audience consolidation second, and budget scaling third. We separated campaigns by job: cold acquisition for new demand, retargeting for product education and social proof, Dynamic Product Ads for high-intent return visitors, and retention-driven Klaviyo flows to convert first-time buyers into repeat customers. Alongside Meta, we deployed Google Shopping and Performance Max to capture high-intent searches created by paid social demand. The result was a compounding system where each channel fed the next.",
    milestones: [
      "Built a custom Shopify 2.0 store with 3.9% conversion rate against an industry average of 1.5%.",
      "Launched full-funnel Meta Ads structure achieving 4.8x blended ROAS at scale.",
      "Deployed Google Shopping and Performance Max securing Top 3 placement for core SKUs.",
      "Built Klaviyo email system generating 32% of total monthly revenue through automated flows and campaigns.",
      "Designed complete brand identity system deployed across all DTC touchpoints.",
      "Scaled the brand from zero to $2M+ per month in six months.",
    ],
    chartTitle: "Monthly Revenue ($)",
    chartLabels: [
      "Month 1",
      "Month 2",
      "Month 3",
      "Month 4",
      "Month 5",
      "Month 6",
    ],
    chartValues: [120000, 310000, 590000, 940000, 1400000, 2100000],
    chartHeight: "220px",
    chartColor: "#FF4A1C",
    chartSuffix: "K",
    narrativeTitle: "How We Built a $2M+/Month DTC System From Scratch",
    narrativeBody:
      "By controlling every touchpoint: store, brand, paid media, and email, we eliminated the fragmentation that kills most Shopify brands. Meta did not scale in isolation. It created demand through creative, sent that demand into a high-converting Shopify store, fed abandoned-cart and post-purchase email flows, and increased branded/high-intent Google searches. Every month we used the data from winning hooks, PDP behavior, AOV, and repeat purchase rate to decide which audiences, offers, and product bundles deserved more spend. That is how the account moved from launch traction to a $2M+/month growth engine within six months.",
    stats: [
      { label: "Monthly revenue (in 6 months)", value: "$2M+" },
      { label: "Blended ROAS", value: "4.8x" },
      { label: "Email revenue share", value: "32%" },
    ],
    timeline: "6 Months",
    focus: "$2M/Month Scale",
    imageAlt: "Perfect White Tee Shopify store and ecommerce marketing results",
    imageCaption: "DTC Fashion - US Market",
    imageHeading: "Perfect White Tee - Full-Stack DTC Build",
    valueTitle: "End-to-End Growth Support",
    valueBody:
      "We replicate this full-stack store build, paid media, and email architecture across every Shopify brand we take on.",
    ctaLabel: "Replicate These Results",
    storeLink: "https://perfectwhitetee.com/",
    growthStoryTitle: "How We Set Up Meta Ads to Reach $2M/Month",
    growthStoryIntro:
      "Our best strategy was not to over-segment audiences. We built a creative-led Meta system where the ads did the targeting, the store converted the traffic, and email increased the lifetime value behind every purchase.",
    growthStorySteps: [
      {
        title: "Phase 01 - Foundation Tracking",
        body: "Before scaling spend, we made attribution usable: Meta Pixel, Conversions API, GA4 events, purchase tracking, catalog setup, and clean product feed logic. This gave us enough signal quality to scale without guessing.",
      },
      {
        title: "Phase 02 - Creative Testing Engine",
        body: "We launched rapid creative tests around fabric quality, premium basics, fit, styling, founder-led brand story, social proof, and comparison angles. Instead of relying on interest targeting, we let high-volume creatives find the right buyers.",
      },
      {
        title: "Phase 03 - Consolidated Prospecting",
        body: "Winning creatives moved into broader prospecting and Advantage+ style structures. We reduced campaign clutter, protected the learning phase, and let Meta optimise around purchase intent rather than micro-audience assumptions.",
      },
      {
        title: "Phase 04 - Retargeting & DPA",
        body: "Warm traffic saw product education, review-led proof, urgency-free reminders, and Dynamic Product Ads tied to viewed products. This brought hesitant shoppers back without cheapening the brand with constant discount pressure.",
      },
      {
        title: "Phase 05 - Scale Rules",
        body: "Budgets were increased only when blended ROAS, MER, CAC, AOV, and email revenue share supported the move. Scaling happened in controlled steps, with new creative added before fatigue could collapse performance.",
      },
      {
        title: "Phase 06 - Channel Compounding",
        body: "Meta created demand, Google captured high-intent searches, and Klaviyo converted abandoned carts and repeat buyers. The system became stronger each month because paid traffic created owned-audience revenue, not just one-off purchases.",
      },
    ],
    proofBlocks: [
      {
        title: "Store Foundation",
        metric: "3.9% CVR",
        definition:
          "Custom Shopify 2.0 build with Liquid development, mobile-first product pages, speed-conscious theme structure, and checkout paths designed to turn paid traffic into buyers.",
      },
      {
        title: "Paid Media Engine",
        metric: "4.8x ROAS",
        definition:
          "Creative-led Meta Ads system with broad prospecting, Advantage+ style scaling, retargeting, Dynamic Product Ads, catalog logic, and Google Shopping/Performance Max for high-intent capture.",
      },
      {
        title: "Retention System",
        metric: "32% Revenue",
        definition:
          "Klaviyo flows and campaigns converted first-time visitors into owned-audience revenue through welcome, abandoned cart, post-purchase upsell, win-back, and broadcast email campaigns.",
      },
    ],
    channelMetrics: [
      {
        label: "Shopify Conversion Rate",
        value: "3.9%",
        detail: "Against a 1.5% industry benchmark",
      },
      {
        label: "Monthly revenue (by month 6)",
        value: "$2.1M",
        detail: "Reached in 6 months from zero DTC",
      },
      {
        label: "Email Revenue Share",
        value: "32%",
        detail: "Automated flows plus campaigns",
      },
      {
        label: "Blended ROAS",
        value: "4.8x",
        detail: "Across Meta and Google at scale",
      },
      {
        label: "Core SKU Search Position",
        value: "Top 3",
        detail: "Google Shopping and Performance Max",
      },
      {
        label: "Build Timeline",
        value: "6 Months",
        detail: "From zero DTC to full-stack scale",
      },
    ],
    clientOutcomeTitle: "What Perfect White Tee Walked Away With",
    clientOutcomeIntro:
      "A complete DTC growth system the brand could own, operate, and keep scaling — not just a campaign that performed for one month.",
    clientOutcomes: [
      "A custom Shopify store built to convert paid traffic into premium DTC purchases.",
      "A complete brand identity system deployed across site, ads, email, and product storytelling.",
      "A Meta Ads account structure built around creative testing, consolidated prospecting, retargeting, and Dynamic Product Ads.",
      "A Google Shopping and Performance Max setup capturing high-intent demand created by paid social.",
      "A Klaviyo lifecycle system covering welcome, abandoned cart, post-purchase, upsell, win-back, and broadcast campaigns.",
      "A full measurement layer across Meta, GA4, catalog events, and purchase tracking so scaling decisions were based on blended business performance.",
      "A repeatable growth operating system that took the brand from zero DTC infrastructure to $2M+ per month in six months.",
    ],
    clientOutcomeQuote:
      "The $2M/month result came from compounding systems: creative demand, conversion-focused Shopify, high-intent search capture, and owned-audience retention working together.",
    executionModules: [
      "Shopify 2.0 architecture, Liquid theme development, PDP hierarchy, cart flow, mobile-first UX, and conversion tracking designed for paid traffic.",
      "Brand identity system including typography, colour palette, image direction, landing page art direction, and consistent DTC creative rules.",
      "Meta Ads acquisition structure spanning creative testing, broad prospecting, Advantage+ style scaling, retargeting, Dynamic Product Ads, and budget rules.",
      "Google Shopping and Performance Max campaigns built around high-intent product searches and core SKU visibility.",
      "Klaviyo lifecycle marketing with welcome, abandoned cart, post-purchase upsell, win-back, and broadcast revenue campaigns.",
      "GA4, Meta Pixel, catalog events, and Meta CAPI measurement layer to improve attribution confidence across paid, email, and onsite behaviour.",
    ],
  },
  "clean-kind": {
    heroTitle: "Clean + Kind - Full Custom Shopify Store Built in 14 Days",
    challenge:
      "Clean + Kind is a US clean skincare brand built on a strong product philosophy - non-toxic, research-backed formulations with full ingredient transparency. But they had no Shopify store capable of communicating that identity. They needed more than a standard theme install: the store required custom Liquid development to support ingredient education pages, a medical advisor showcase, a science-forward PDP layout, and a brand UI system that matched their premium-but-accessible positioning. The full store had to be live and production-ready in 14 days.",
    strategy:
      "We took a structure-first approach. Before writing a single line of Liquid, we mapped the full store architecture: homepage, collection pages, product detail pages, ingredient deep-dive pages, about/brand story page, and supporting policy and contact templates. Each template was scoped against Clean + Kind's brand identity - clean whites, soft greens, minimal typography - and built to carry ingredient science content without losing conversion focus.\n\nWe built entirely within Shopify 2.0's section and block system, using metafields to power dynamic ingredient data across PDPs and education pages. The ingredient carousel featuring Copper Peptides, Hyaluronic Acid, Niacinamide, and others was built as a custom Liquid section with cleanliness score display, linking out to dedicated ingredient education pages. Every page was QA'd for mobile performance, image optimisation, and load speed before handoff.",
    milestones: [
      "Built a fully custom Shopify 2.0 store from scratch in 14 days with zero pre-built template dependency.",
      "Developed 9+ custom page templates including homepage, PDP, collection, ingredient education, about, cart, and policy pages.",
      "Built a custom ingredient education section system using Shopify metafields and dynamic Liquid blocks - displaying ingredient cleanliness scores linked to dedicated ingredient pages.",
      "Implemented a mobile-first, speed-optimised theme architecture with optimised image loading across all templates.",
      "Designed and developed a medical advisor showcase section featuring Dr. Amir Kalantar with credential linking.",
      "Built a custom skincare quiz section and email capture popup with discount offer integration.",
      "Delivered a brand-consistent UI system aligned to Clean + Kind's science-forward positioning.",
    ],
    chartTitle: "Build Timeline",
    chartLabels: [
      "Day 1-2",
      "Day 3-5",
      "Day 6-8",
      "Day 9-10",
      "Day 11-12",
      "Day 13-14",
    ],
    chartValues: [2, 5, 8, 10, 12, 14],
    chartHeight: "220px",
    chartColor: "#FF4A1C",
    chartSuffix: "d",
    narrativeTitle: "How We Built a Production-Ready Shopify Store in 14 Days",
    narrativeBody:
      "By pre-scoping every template before development began, we eliminated rework. Each day had a defined output: architecture and wireframes on Day 1-2, homepage and global header/footer on Day 3-4, PDP and collection templates on Day 5-7, ingredient pages and about page on Day 8-10, cart, checkout, and policy pages on Day 11-12, and full QA, speed optimisation, and launch prep on Day 13-14. The result was a fully custom Shopify store handed off on schedule with zero scope gaps.",
    stats: [
      { label: "Full Build Timeline", value: "14 Days" },
      { label: "Custom Shopify Build", value: "100%" },
      { label: "Custom Page Templates", value: "9+" },
    ],
    timeline: "14 Days",
    focus: "Full Store Build From Scratch",
    coreService: "Custom Shopify Development",
    imageAlt: "Clean + Kind custom Shopify store built by Hungers Marketing",
    imageCaption: "Clean Skincare - US Market",
    imageHeading: "Clean + Kind - Custom Shopify Build",
    valueTitle: "End-to-End Build Delivery",
    valueBody:
      "We replicate this full custom Shopify architecture, page system, and UX structure across every store we take on.",
    ctaLabel: "Replicate These Results",
    storeLink: "https://shopcleankind.com",
    timelinePhases: [
      {
        phase: "Architecture",
        days: "Day 1-2",
        deliverable: "Template map, metafield schema, section plan",
      },
      {
        phase: "Core Pages",
        days: "Day 3-5",
        deliverable: "Homepage, header, footer, collection pages",
      },
      {
        phase: "PDP System",
        days: "Day 6-8",
        deliverable: "Product pages, ingredient panels, gallery",
      },
      {
        phase: "Education Pages",
        days: "Day 9-10",
        deliverable: "9 ingredient pages with cleanliness scores",
      },
      {
        phase: "Supporting Pages",
        days: "Day 11-12",
        deliverable: "About, cart, policy, contact templates",
      },
      {
        phase: "QA & Launch",
        days: "Day 13-14",
        deliverable: "Mobile QA, speed audit, GA4, live handoff",
      },
    ],
    channelMetrics: [
      {
        label: "Full Delivery Timeline",
        value: "14 Days",
        detail: "Architecture to live handoff",
      },
      {
        label: "Custom Page Templates",
        value: "9+",
        detail: "Built from scratch in Liquid",
      },
      {
        label: "Custom Shopify Build",
        value: "100%",
        detail: "No pre-built theme shortcuts",
      },
      {
        label: "Platform Architecture",
        value: "Shopify 2.0",
        detail: "Sections, blocks, and metafields",
      },
      {
        label: "UX Architecture",
        value: "Mobile-First",
        detail: "Optimised across all device sizes",
      },
      {
        label: "End-to-End Build",
        value: "1 Team",
        detail: "Scoped, built, and launched by Hungers",
      },
    ],
    clientOutcomeTitle: "What Clean + Kind Walked Away With",
    clientOutcomeIntro:
      "A complete Shopify foundation the brand could own, edit, extend, and scale after handoff - not just a fast theme launch.",
    clientOutcomes: [
      "A full custom Shopify 2.0 store built around Clean + Kind's science-first skincare positioning.",
      "A reusable page-template system covering homepage, collections, PDPs, ingredient education, about, cart, policy, and contact flows.",
      "Metafield-powered ingredient architecture that lets the team manage cleanliness scores, benefits, and product relationships without developer support.",
      "Dedicated ingredient education pages for Copper Peptides, Hyaluronic Acid, Niacinamide, Shea Butter, Azelaic Acid, Tallow, Mandelic Acid, Manuka Honey, and Panthenol.",
      "A conversion-focused PDP system with trust, ingredient transparency, usage education, and mobile-first buying flow built into the template.",
      "A production-ready store handed off in 14 days with QA, speed optimisation, GA4 setup, and launch checks completed.",
    ],
    clientOutcomeQuote:
      "14 days did not mean shortcuts. It meant every template, section, and metafield relationship was scoped before development began.",
    executionSubtitle:
      "Every page and flow built as part of one connected Shopify system.",
    executionModules: [
      "Store Architecture & Scoping: Full template map, section/block architecture plan, metafield schema design, and Shopify 2.0 structure scoped before a single line of code was written.",
      "Homepage & Global Elements: Custom homepage sections including hero banner, ingredient carousel, brand story block, values section, featured collection grid, and social proof - plus global header, announcement bar, and footer.",
      "Product Detail Pages: Custom PDP layout with ingredient transparency panel, usage instructions block, medical advisor credibility section, trust badges, and mobile-optimised image gallery with variant selectors.",
      "Ingredient Education Pages: 9+ individual ingredient pages built with cleanliness score display, benefit copy, and cross-link to relevant products.",
      "About & Brand Story Page: Full brand story page including founder quote section, medical director profile, brand values block, and brand philosophy statement sections - all built as reusable custom Liquid sections.",
      "QA, Speed & Launch: Full mobile and desktop QA across all templates, image compression and lazy-load implementation, GA4 pixel setup, page speed audit, and final pre-launch checklist sign-off in 14 days.",
    ],
  },
  "niswa-fashion": {
    heroTitle:
      "Niswa Fashion - Custom Shopify Store Built for a Multi-Category Modest Fashion Brand",
    challenge:
      "Niswa Fashion is a women-operated US modest fashion brand serving a loyal, values-driven customer base of Muslim women across America and beyond. Their catalog spans abayas, hijabs available in 15+ distinct fabric types, maxi dresses, bridal and bridesmaids collections, modest swimwear, kids clothing, and jewellery and accessories - a product depth that demanded careful information architecture to stay shoppable.\n\nThey needed a Shopify store sophisticated enough to organise 200+ SKUs across 40+ collections without overwhelming the buying flow. Beyond the catalog, the brand required multi-currency support for their growing international audience, Shop Pay and Afterpay BNPL integration to improve conversion and average order value, a loyalty rewards program to drive repeat purchase, and a mega menu navigation system capable of surfacing the right product to the right shopper on the first click.\n\nA pre-built theme install wasn't a viable path. The navigation complexity, the Shop-by-Edit filtering logic, the content pages, and the brand's premium-but-accessible visual identity all required a purpose-built Shopify 2.0 system.",
    strategy:
      "We started with navigation architecture before a single template was built. Niswa's catalog required a multi-tier mega menu with clear category logic across eight top-level sections: New Arrivals, Modal Hijabs, Apparel, Hijabs broken out by 15+ fabric types, Kids, Jewellery & Accessories, and a Warehouse Clearout Sale section.\n\nEach navigation tier was mapped to its underlying collection and filter logic before development began, ensuring the browse flow matched how Niswa's customers actually shop - by occasion, by fabric, by price range, and by lifestyle edit.\n\nFrom there we built the full store as a single connected system. The homepage was structured around hero banners, editorial category tiles, a new arrivals carousel, a best sellers product grid, and a trust bar communicating 40,000+ customers, the women-operated brand identity, and the brand's charitable giving commitment. PDPs were built with multi-image mobile galleries, colour and size variant selectors, Quick View modals, Shop Pay and Afterpay instalment banners, and trust signal sections.",
    milestones: [
      "Built a fully custom Shopify 2.0 store for a multi-category modest fashion brand with 200+ SKUs across 40+ collections.",
      "Designed and developed a multi-tier mega menu navigation system across 8 top-level categories and 40+ sub-collections with Shop-by-Edit filtering logic.",
      "Integrated Shop Pay and Afterpay BNPL payment options with banner placements across the homepage and all PDPs.",
      "Set up multi-currency support across 150+ global currencies for US and international buyer coverage.",
      "Built custom homepage sections: announcement bar, hero banner, new arrivals carousel, editorial category tiles, best sellers grid, trust bar, and VIP email/SMS capture block.",
      "Integrated a loyalty rewards program with a dedicated rewards landing page and VIP incentive email capture.",
      "Built a Brand Ambassador recruitment page as part of Niswa's community growth architecture.",
      "Configured GA4 and Meta Pixel tracking, email and SMS opt-in integration, and Shop Pay/Afterpay checkout flow across all pages.",
      "Delivered a mobile-first, speed-optimised store with lazy-load images, compressed assets, and full QA across all templates.",
    ],
    chartTitle: "Build Timeline",
    chartLabels: [
      "Phase 1",
      "Phase 2",
      "Phase 3",
      "Phase 4",
      "Phase 5",
      "Phase 6",
    ],
    chartValues: [1, 2, 3, 4, 5, 6],
    chartHeight: "220px",
    chartColor: "#FF4A1C",
    chartSuffix: "",
    narrativeTitle:
      "How We Built a Full Multi-Category Fashion Store Without Scope Gaps",
    narrativeBody:
      "By locking the full template map before writing a single line of Liquid, every phase had a defined output. Navigation logic and collection hierarchy first. Homepage and global elements second. Collection templates and the PDP system third. Content and support pages fourth. Integrations - Shop Pay, Afterpay, GA4, Meta Pixel, email and SMS capture, rewards - fifth. QA and launch last. This sequencing meant zero rework between phases and a fully production-ready handoff.",
    stats: [
      { label: "Happy Customers Served", value: "40,000+" },
      { label: "Custom Sections & Templates", value: "20+" },
      { label: "Custom Shopify Build", value: "100%" },
    ],
    timeline: "Full Custom Build",
    focus: "Multi-Category Fashion Store",
    coreService: "Custom Shopify Development",
    imageAlt: "Niswa Fashion custom Shopify store built by Hungers Marketing",
    imageCaption: "Modest Fashion - US Market",
    imageHeading: "Niswa Fashion - Custom Shopify Build",
    valueTitle: "End-to-End Build Delivery",
    valueBody:
      "We replicate this full custom Shopify architecture, page system, and UX structure across every multi-category store we take on.",
    ctaLabel: "Replicate This Store Build",
    storeLink: "https://www.niswafashion.com",
    timelinePhases: [
      {
        phase: "Architecture",
        days: "Phase 1",
        deliverable:
          "Mega menu map, collection hierarchy, template scope, Shop-by-Edit logic",
      },
      {
        phase: "Homepage",
        days: "Phase 2",
        deliverable:
          "Hero, announcement bar, carousel, editorial tiles, trust bar",
      },
      {
        phase: "Collections & PDP",
        days: "Phase 3",
        deliverable:
          "All collection templates, PDP system, Quick View, variant logic",
      },
      {
        phase: "Content Pages",
        days: "Phase 4",
        deliverable: "FAQs, size chart, about, brand ambassador, rewards, blog",
      },
      {
        phase: "Integrations",
        days: "Phase 5",
        deliverable:
          "Shop Pay, Afterpay, GA4, Meta Pixel, email/SMS, rewards program",
      },
      {
        phase: "QA & Launch",
        days: "Phase 6",
        deliverable: "Full QA, speed audit, multi-currency check, live handoff",
      },
    ],
    channelMetrics: [
      {
        label: "Happy Customers",
        value: "40,000+",
        detail: "Served on the live store",
      },
      {
        label: "Navigation Categories",
        value: "8",
        detail: "Top-level mega menu sections",
      },
      {
        label: "Custom Templates",
        value: "20+",
        detail: "Built from scratch in Liquid",
      },
      {
        label: "Currencies Supported",
        value: "150+",
        detail: "For US and international buyers",
      },
      {
        label: "Custom Shopify Build",
        value: "100%",
        detail: "No pre-built shortcuts",
      },
      {
        label: "End-to-End Build",
        value: "1 Team",
        detail: "Scoped, built, and launched by Hungers",
      },
    ],
    clientOutcomeTitle: "What Niswa Fashion Walked Away With",
    clientOutcomeIntro:
      "A scalable Shopify foundation the brand can own, extend, and grow - not just a fast theme launch.",
    clientOutcomes: [
      "A fully custom Shopify 2.0 store built to handle a deep multi-category modest fashion catalog with room to scale.",
      "A custom mega menu navigation system across 8 top-level categories and 40+ sub-collections - fully editable by the team as new lines launch.",
      "A Shop-by-Edit discovery system that lets customers find products by occasion, lifestyle need, and buying context.",
      "Shop Pay and Afterpay BNPL integration across all PDPs and the homepage to improve conversion rate and AOV.",
      "Multi-currency support covering 150+ global currencies for US and international buyers.",
      "A complete loyalty rewards program with dedicated landing page and VIP email/SMS capture system.",
      "A brand ambassador recruitment page built as a standalone community growth channel.",
      "A full content page library - FAQs, size guide, returns, about, reviews, blog - supporting customer service at scale.",
      "A mobile-first, speed-optimised store handed off with GA4, Meta Pixel, and all integrations fully configured and tested.",
    ],
    clientOutcomeQuote:
      "A multi-category modest fashion store requires navigation architecture, not just design. Getting the collection hierarchy and Shop-by-Edit logic right before writing a single line of Liquid is what makes the whole store feel effortless to browse.",
    executionSubtitle:
      "Every page, section, and integration built as one connected Shopify system.",
    executionModules: [
      "Navigation & Store Architecture: Full mega menu architecture mapping 8 top-level categories with sub-collection logic, Shop-by-Edit filter set design, and full template delivery plan scoped before development began.",
      "Homepage & Global Elements: Custom homepage sections including announcement bar, hero banner, new arrivals carousel, editorial category tiles, best sellers grid, brand trust bar, and VIP email/SMS capture.",
      "Collection Templates & Filtering System: Custom collection templates for Abayas, Hijabs, Dresses, Matching Sets, Swim, Kids, Accessories, and Sale with filter, sort, and quick-view logic.",
      "Product Detail Pages: Custom PDP layout with mobile-first gallery, colour and size variant selectors, Shop Pay and Afterpay banners, trust badges, reviews, and related products.",
      "Content & Support Pages: Size Chart, FAQs, Shipping & Delivery, Return & Refund Policy, About Us, Reviews, Brand Ambassador, Rewards, Gift Card, and Blog templates.",
      "Integrations, QA & Launch: Shop Pay, Afterpay, multi-currency, GA4, Meta Pixel, email/SMS capture, rewards testing, mobile QA, image compression, lazy loading, and pre-launch sign-off.",
    ],
    caseImages: [
      {
        src: "/images/portfolio/niswa-fashion-mega-menu.jpg",
        alt: "Niswa Fashion Shopify mega menu screenshot",
        label: "Mega Menu",
      },
      {
        src: "/images/portfolio/niswa-fashion-homepage.webp",
        alt: "Niswa Fashion Shopify homepage screenshot",
        label: "Homepage",
      },
    ],
  },
  "casa-ora-miami": {
    caseImages: [
      {
        src: "/images/portfolio/casa-ora-miami-custom-jewelry.webp",
        alt: "Casa Ora Miami Shopify store custom jewelry collection section",
        label: "Custom jewelry collection",
      },
      {
        src: "/images/portfolio/casa-ora-miami-fine-necklace.webp",
        alt: "Casa Ora Miami Shopify store fine necklace collection page with filters",
        label: "Collection page with filters",
      },
    ],
    heroTitle:
      "Casa Ora Miami - Shopify Jewelry Store Developed for a USA-Based Premium Jewelry Brand",
    challenge:
      "Casa Ora Miami is a Miami-based jewelry brand serving the USA market with a catalog built around custom jewelry and fine jewelry. Their product range includes bracelets, earrings, necklaces, pendants, rings, studs, and premium jewelry pieces - a catalog that required clear navigation, clean collection hierarchy, and a storefront experience that could communicate quality, style, and trust.\n\nThe brand needed more than a basic Shopify setup. They required a store that could present jewelry products in a polished, easy-to-shop format while also supporting the operational side of the business. Product categories needed to be organised properly, supplier workflows needed to be linked, and the store needed an email marketing foundation to capture subscribers, promote new arrivals, and support repeat customer engagement.\n\nFor a jewelry brand, the buying flow depends heavily on visual trust, product clarity, mobile shopping experience, and smooth navigation. Casa Ora Miami needed a Shopify store that made it easy for USA customers to browse by category, explore featured collections, understand the brand positioning, and move from product discovery to purchase with minimal friction.",
    strategy:
      "We started by structuring the store around Casa Ora Miami's two main catalog directions: Custom Jewelry and Fine Jewelry. From there, each category was broken into clear collection paths including bracelets, earrings, necklaces, pendants, rings, and studs so customers could quickly find the product type they were looking for.\n\nThe homepage was planned as a premium jewelry storefront experience. We organised the layout around a strong hero section, featured collection blocks, product carousels, trust-building content, customer review areas, newsletter capture, and brand storytelling. The goal was to make the store feel elegant, easy to browse, and aligned with the expectations of USA jewelry shoppers.\n\nAlongside the storefront build, we connected Casa Ora Miami with supplier workflows so the store could operate more smoothly from product management to fulfilment support. We also set up email marketing infrastructure, including newsletter capture and promotional flow planning, so the brand could continue building customer relationships after the first visit.",
    milestones: [
      "Developed a Shopify jewelry store for Casa Ora Miami focused on the USA market.",
      "Structured the store around Custom Jewelry and Fine Jewelry catalog systems.",
      "Built clear collection navigation for bracelets, earrings, necklaces, pendants, rings, and studs.",
      "Designed the storefront experience to support premium jewelry positioning and product trust.",
      "Created a mobile-first shopping experience for USA customers browsing from phones and tablets.",
      "Set up supplier linking to support product sourcing, fulfilment coordination, and backend operations.",
      "Built email marketing foundations for newsletter capture, customer retention, and promotional campaigns.",
      "Organised product presentation with clean product cards, pricing visibility, and collection-based browsing.",
      "Added customer trust sections, brand storytelling, and review-style content areas to improve buyer confidence.",
      "Delivered a Shopify store structure that Casa Ora Miami can continue scaling with new collections and supplier-connected products.",
    ],
    chartTitle: "Build Timeline",
    chartLabels: [
      "Phase 1",
      "Phase 2",
      "Phase 3",
      "Phase 4",
      "Phase 5",
      "Phase 6",
    ],
    chartValues: [1, 2, 3, 4, 5, 6],
    chartHeight: "220px",
    chartColor: "#FF4A1C",
    chartSuffix: "",
    narrativeTitle:
      "How We Built a Jewelry Store That Supports Both Sales and Operations",
    narrativeBody:
      "The project was handled as a complete Shopify business setup, not only a visual website build. First, we organised the store architecture and category structure. Second, we built the homepage and product discovery sections. Third, we worked on product pages and collection layout. Fourth, we linked supplier-side workflows. Fifth, we implemented email marketing foundations. Finally, we tested the store across desktop and mobile before preparing it for live customer traffic.",
    stats: [
      { label: "Market-Focused Shopify Build", value: "USA" },
      { label: "Core Jewelry Catalog Systems", value: "2" },
      { label: "Shopify Store Development", value: "100%" },
    ],
    timeline: "Full Store Development",
    focus: "Jewelry E-commerce Store",
    coreService: "Shopify Store Development + Email Marketing",
    imageAlt:
      "Casa Ora Miami Shopify jewelry store developed by Hungers Marketing",
    imageCaption: "Jewelry E-commerce - USA Market",
    imageHeading: "Casa Ora Miami - Shopify Store Development",
    valueTitle: "Sales and Operations Foundation",
    valueBody:
      "We build Shopify stores that support product discovery, supplier workflow, and customer retention from the same foundation.",
    ctaLabel: "Build a Store for Real Sales",
    ctaHeading: "Want a Shopify Store Built for Real Sales?",
    ctaSubheading:
      "Book a complimentary strategy session where we review your store structure, product pages, email marketing, supplier workflow, and conversion opportunities.",
    storeLink: "https://www.casaoramiami.com",
    timelinePhases: [
      {
        phase: "Architecture",
        days: "Phase 1",
        deliverable:
          "Store map, category planning, custom/fine jewelry collection structure",
      },
      {
        phase: "Homepage",
        days: "Phase 2",
        deliverable:
          "Hero, featured products, collection sections, trust blocks, newsletter capture",
      },
      {
        phase: "Collections",
        days: "Phase 3",
        deliverable:
          "Bracelet, earring, necklace, pendant, ring, stud, and fine jewelry layouts",
      },
      {
        phase: "Product Pages",
        days: "Phase 4",
        deliverable:
          "Product details, pricing visibility, image presentation, purchase flow",
      },
      {
        phase: "Supplier Linking",
        days: "Phase 5",
        deliverable:
          "Supplier workflow connection and product operation support",
      },
      {
        phase: "Email Marketing & QA",
        days: "Phase 6",
        deliverable:
          "Newsletter setup, campaign foundation, mobile QA, launch preparation",
      },
    ],
    channelMetrics: [
      {
        label: "Target Market",
        value: "USA",
        detail: "Built for American jewelry shoppers",
      },
      {
        label: "Catalog Systems",
        value: "2",
        detail: "Custom Jewelry + Fine Jewelry",
      },
      {
        label: "Product Categories",
        value: "7+",
        detail:
          "Bracelets, earrings, necklaces, pendants, rings, studs and more",
      },
      {
        label: "Supplier Workflow",
        value: "1",
        detail: "Connected for operational support",
      },
      {
        label: "Marketing Channel",
        value: "Email",
        detail: "Newsletter and campaign foundation",
      },
      {
        label: "Shopify Build",
        value: "100%",
        detail: "Store developed by Hungers Marketing",
      },
    ],
    clientOutcomeTitle: "What Casa Ora Miami Walked Away With",
    clientOutcomeIntro:
      "A Shopify jewelry store built to support premium product presentation, supplier operations, and customer retention.",
    clientOutcomes: [
      "A complete Shopify store developed for a USA-based jewelry brand.",
      "A clean catalog structure for Custom Jewelry and Fine Jewelry.",
      "Organised collection navigation for bracelets, earrings, necklaces, pendants, rings, studs, and related jewelry products.",
      "A premium homepage experience designed to support brand trust and product discovery.",
      "Product and collection layouts created for mobile-first e-commerce browsing.",
      "Supplier linking to support sourcing, product management, and fulfilment coordination.",
      "Email marketing foundations for newsletter capture, customer engagement, and future promotional campaigns.",
      "A scalable Shopify structure that allows the brand to add new jewelry collections over time.",
      "A store experience designed to support customer confidence, repeat traffic, and online sales growth.",
    ],
    clientOutcomeQuote:
      "For a jewelry brand, the store must do more than display products. It has to create trust, organise collections clearly, support supplier operations, and keep customers connected through email marketing after the first visit.",
    executionSubtitle:
      "A complete Shopify jewelry store system built for product discovery, supplier workflow, and email marketing growth.",
    executionModules: [
      "Store Architecture & Jewelry Category Planning: We mapped the store around Custom Jewelry and Fine Jewelry, then organised each product type into clear collection paths.",
      "Homepage & Brand Presentation: We built a premium homepage structure with hero messaging, featured collections, product sections, brand storytelling, trust content, and newsletter capture.",
      "Collection Pages & Product Discovery: Collection pages made browsing simple across bracelets, earrings, necklaces, pendants, rings, studs, and fine jewelry items.",
      "Product Detail Page Experience: Product pages were prepared with clear titles, pricing, imagery, purchase actions, product information, and trust-building layout.",
      "Supplier Linking & Store Operations: Supplier-side workflows were connected to support product sourcing, fulfilment coordination, and backend e-commerce operations.",
      "Email Marketing Setup & Launch Support: Newsletter capture and campaign-ready structure gave the brand a customer retention channel for launches, promotions, abandoned shoppers, and repeat purchases.",
    ],
  },
  "primally-pure": {
    heroTitle:
      "Primally Pure - Fully Custom Shopify Store Built for a High-Volume Natural Skincare Brand",
    challenge:
      "Primally Pure is a natural skincare and personal care brand with a deep product catalog across face care, hair and body, sunscreen, baby care, wellness tools, men's care, home products, bundles, subscriptions, and content-led education. The brand required a Shopify system that could support both premium product presentation and complex shopping flows across categories, skin concerns, routines, bundles, and repeat-purchase products.\n\nThe challenge was not only to build an attractive storefront. The store needed strong technical architecture for product listing, bundle handling, SEO, email marketing, order management, and conversion-focused shopping. Customers needed to discover products by category, skin state, routine, ingredient education, use case, and bundle value without feeling overwhelmed.\n\nBecause skincare shoppers often need trust before buying, the store also required strong content sections, reviews, product education, ingredient information, FAQs, rewards, newsletter capture, and retention flows. Every part of the store needed to work together - homepage, collections, PDPs, bundles, blog content, quizzes, SEO, email capture, and backend order workflows.",
    strategy:
      "We started by analysing the full product catalog and mapping the store into clear e-commerce systems: Face, Hair + Body, Home, Featured, Bundles, Subscriptions, Skin-Specific Regimens, Wellness Tools, Men, Baby, and educational content. This helped create a structure where customers could shop by category, skin concern, routine, and product type.\n\nThe storefront was developed as a fully custom Shopify experience with clean category navigation, conversion-focused homepage sections, product listing support, collection layouts, bundle areas, and content-driven trust sections. We built the page experience to support both first-time buyers and repeat customers who already know the brand and want to reorder quickly.\n\nFor growth, we implemented SEO foundations across product listings, collections, metadata, internal linking, and content structure. Email marketing was added to support newsletter capture, promotional campaigns, product education, abandoned carts, and repeat purchase flows. We also supported bundle handling and order management so the store could operate more smoothly beyond the frontend.",
    milestones: [
      "Developed a fully custom Shopify store for a USA-focused natural skincare brand.",
      "Structured the store around major category systems including Face, Hair + Body, Home, Bundles, Baby, Men, Sunscreen, Wellness Tools, and Subscriptions.",
      "Built conversion-focused homepage sections for product discovery, featured collections, bundle promotion, trust messaging, and newsletter capture.",
      "Handled product listing across skincare, body care, sunscreen, home, wellness, and bundle categories.",
      "Set up and managed bundle products to support higher average order value and curated routine-based shopping.",
      "Implemented SEO foundations across collection pages, product pages, metadata, content structure, and internal linking.",
      "Supported email marketing setup for newsletter capture, promotional campaigns, abandoned cart recovery, and customer retention.",
      "Helped manage order workflows and backend operations for smoother store management.",
      "Built product page structures with product details, ingredient information, FAQs, review sections, related products, and trust signals.",
      "Delivered a mobile-first Shopify experience designed for beauty and skincare customers in the USA market.",
    ],
    chartTitle: "Build Timeline",
    chartLabels: [
      "Phase 1",
      "Phase 2",
      "Phase 3",
      "Phase 4",
      "Phase 5",
      "Phase 6",
      "Phase 7",
      "Phase 8",
    ],
    chartValues: [1, 2, 3, 4, 5, 6, 7, 8],
    chartHeight: "220px",
    chartColor: "#FF4A1C",
    chartSuffix: "",
    narrativeTitle:
      "How We Built a Store That Supports Product Discovery, Retention, and Operations",
    narrativeBody:
      "The project was handled as a complete Shopify growth system. First, we structured the catalog and navigation. Second, we developed the custom storefront and homepage. Third, we built collection and product templates. Fourth, we handled product listing, bundle setup, and SEO. Fifth, we connected email marketing and retention systems. Sixth, we supported order management and QA so the store could run efficiently after launch.",
    stats: [
      { label: "5-Star Review Trust Signal", value: "40,000+" },
      { label: "Core Category Systems", value: "8+" },
      { label: "Fully Custom Shopify Build", value: "100%" },
    ],
    timeline: "Full Store Development & Management",
    focus: "Skincare E-commerce, SEO & Bundles",
    coreService: "Fully Custom Shopify Development",
    imageAlt:
      "Primally Pure fully custom Shopify skincare store developed by Hungers Marketing",
    imageCaption: "Natural Skincare E-commerce - USA Market",
    imageHeading: "Primally Pure - Fully Custom Shopify Development",
    valueTitle: "Discovery, Retention and Operations Foundation",
    valueBody:
      "We build Shopify systems that connect catalog architecture, SEO, bundles, email marketing, and backend workflows into one store foundation.",
    ctaLabel: "Build a Shopify Store That Can Scale",
    ctaHeading: "Ready to Build a Shopify Store That Can Scale?",
    ctaSubheading:
      "Book a complimentary strategy session where we review your store structure, product pages, SEO, bundles, email marketing, order workflows, and conversion opportunities.",
    storeLink: "https://primallypure.com",
    timelinePhases: [
      {
        phase: "Architecture",
        days: "Phase 1",
        deliverable:
          "Product catalog map, category logic, collection hierarchy, bundle planning",
      },
      {
        phase: "Store Development",
        days: "Phase 2",
        deliverable:
          "Custom Shopify sections, homepage, navigation, mobile-first layouts",
      },
      {
        phase: "Products & Collections",
        days: "Phase 3",
        deliverable:
          "Product listing, category setup, tags, collection structure",
      },
      {
        phase: "Bundles",
        days: "Phase 4",
        deliverable:
          "Bundle products, routine kits, value-based product grouping",
      },
      {
        phase: "SEO",
        days: "Phase 5",
        deliverable:
          "Metadata, collection SEO, product SEO, internal linking, content structure",
      },
      {
        phase: "Email Marketing",
        days: "Phase 6",
        deliverable:
          "Newsletter capture, campaign structure, abandoned cart and retention setup",
      },
      {
        phase: "Order Management",
        days: "Phase 7",
        deliverable:
          "Backend workflow support, order handling, store operations",
      },
      {
        phase: "QA & Launch",
        days: "Phase 8",
        deliverable: "Mobile QA, desktop QA, SEO checks, final launch support",
      },
    ],
    channelMetrics: [
      {
        label: "5-Star Review Trust Signal",
        value: "40,000+",
        detail: "Strong social proof across the store",
      },
      {
        label: "Category Systems",
        value: "8+",
        detail: "Face, body, home, baby, men, sunscreen, bundles and more",
      },
      {
        label: "Growth Foundation",
        value: "SEO",
        detail: "Product, collection, and content optimisation",
      },
      {
        label: "AOV System",
        value: "Bundles",
        detail: "Routine-based bundle handling",
      },
      {
        label: "Retention Channel",
        value: "Email",
        detail: "Newsletter, campaigns, and lifecycle marketing",
      },
      {
        label: "Backend Support",
        value: "Orders",
        detail: "Store and order management workflows",
      },
    ],
    clientOutcomeTitle: "What Primally Pure Walked Away With",
    clientOutcomeIntro:
      "A fully custom Shopify skincare store built to support product discovery, SEO growth, retention marketing, bundles, and daily operations.",
    clientOutcomes: [
      "A fully custom Shopify store developed for a USA natural skincare and personal care brand.",
      "A scalable category structure across face care, body care, sunscreen, baby, men, wellness tools, home, subscriptions, and bundles.",
      "Custom product listing support for a large multi-category skincare catalog.",
      "Bundle handling designed to support routine-based shopping and higher average order value.",
      "SEO foundations across collections, products, metadata, internal linking, and content hierarchy.",
      "Email marketing setup for subscriber growth, campaigns, abandoned carts, and repeat purchases.",
      "Product page layouts designed for skincare education, ingredients, FAQs, trust signals, and related products.",
      "A mobile-first store experience built for modern beauty shoppers.",
      "Order management and backend workflow support for smoother operations.",
      "A Shopify foundation that can continue scaling with new products, bundles, content, and campaigns.",
    ],
    clientOutcomeQuote:
      "A high-volume skincare store needs more than a beautiful design. It needs product architecture, SEO, email marketing, bundle logic, order workflows, and product education working together as one Shopify system.",
    executionSubtitle:
      "A complete Shopify skincare commerce system built for discovery, SEO, retention, bundles, and operations.",
    executionModules: [
      "Store Architecture & Catalog Strategy: We mapped the full product catalog into clear shopping systems across Face, Hair + Body, Home, Bundles, Baby, Men, Sunscreen, Wellness Tools, regimens, and subscriptions.",
      "Fully Custom Store Development: We developed a custom Shopify storefront with premium sections, clean navigation, mobile-first layouts, homepage modules, product grids, featured collections, bundle areas, trust blocks, and conversion-focused CTAs.",
      "Product Listing & Collection Management: Product information, pricing visibility, images, categories, tags, SEO fields, and collection placement were structured for easier browsing and product management.",
      "Bundle Handling & AOV Strategy: Bundle-based product structures helped customers shop routines, kits, and value-based combinations while supporting education, cross-selling, and higher AOV.",
      "SEO Architecture & Content Optimisation: We implemented page titles, meta descriptions, collection SEO, product SEO, internal linking, structured content hierarchy, blog alignment, and skincare category keyword architecture.",
      "Email Marketing & Customer Retention: Newsletter capture, promotional campaigns, product education, abandoned cart recovery, bundle promotions, and lifecycle marketing were built into the growth foundation.",
      "Order Management & Backend Support: We supported order workflows and backend operations so the store could handle product orders, customer activity, fulfilment coordination, and ongoing management more efficiently.",
      "QA, Mobile Testing & Launch Support: We checked desktop and mobile flows, collection browsing, PDPs, bundle setup, email capture, SEO fields, navigation, and checkout before launch support.",
    ],
  },
  oshuana: {
    caseImages: [
      {
        src: "/images/portfolio/oshuana-homepage.webp",
        alt: "Oshuana Shopify store homepage hero for the Oshuana Eye Bag Massager",
        label: "Homepage hero",
      },
      {
        src: "/images/portfolio/oshuana-comparison.webp",
        alt: "Oshuana Shopify store comparison section showing why the product is better",
        label: "Comparison section",
      },
    ],
    heroTitle:
      "Oshuana - Pixel-Perfect One Product Shopify Store Built from Figma to Shopify",
    challenge:
      "Oshuana is a one-product-focused Shopify store built around the Oshuana Eye Bag Massager, supported by an accessory product, the Electro Gel Pad. The brand needed a direct-response store that could explain the product quickly, build trust, educate visitors, and move shoppers toward purchase without the complexity of a large multi-category catalog.\n\nThe challenge was to convert a Figma design into Shopify with pixel-level accuracy while keeping the store easy to manage through PageFly. A standard theme layout was not enough because the product required a long-form landing page structure: hero messaging, benefit sections, product education, before/after-style storytelling, customer proof, guarantee blocks, repeated CTA placement, and mobile-optimised buying flow.\n\nFor a one-product store, every section has to earn its place. The page needed to answer customer objections, communicate the product value, highlight the 30-day money-back guarantee, present the product benefits clearly, and make the checkout flow simple across desktop and mobile.",
    strategy:
      "We started by treating the store as a conversion landing page, not a traditional multi-page catalog. The Figma layout was converted into a Shopify-ready PageFly build with accurate spacing, typography, imagery placement, section hierarchy, CTA positioning, and mobile responsiveness.\n\nThe homepage and product flow were structured around a clear one-product sales journey. Visitors first see the product promise, rating indicator, sale messaging, and guarantee. As they scroll, the page explains the pain points, product benefits, usage value, customer confidence elements, and repeated buy-now opportunities. This creates a guided path from awareness to product understanding to purchase action.\n\nThe product page was also optimised around trust and clarity. Product media, pricing, sale presentation, product notes, add-to-cart action, satisfaction guarantee, money-back guarantee, delivery time, customer feeling/review section, benefit sections, and supporting product education were arranged to reduce friction and support buyer confidence.",
    milestones: [
      "Built a one-product-focused Shopify store for Oshuana using PageFly.",
      "Converted the Figma design into a pixel-perfect Shopify landing page.",
      "Developed a direct-response page structure for the Oshuana Eye Bag Massager.",
      "Created a mobile-first layout for product discovery and purchase flow.",
      "Built repeated CTA sections to keep the buying action visible throughout the page.",
      "Structured hero messaging around rating, sale urgency, product promise, and guarantee.",
      "Developed product education sections explaining the product benefits and use case.",
      "Added trust-building areas including satisfaction guarantee, 30-day money-back guarantee, delivery time, customer proof, and policy links.",
      "Built the product page layout with image gallery, sale pricing, add-to-cart flow, guarantee blocks, and detailed benefit sections.",
      "Added accessory/product support for Electro Gel Pad as a connected product path.",
      "Created newsletter/email capture placement for customer retention.",
      "Delivered a Shopify store that is easier to manage through PageFly while still matching the Figma design direction.",
    ],
    chartTitle: "Build Timeline",
    chartLabels: [
      "Phase 1",
      "Phase 2",
      "Phase 3",
      "Phase 4",
      "Phase 5",
      "Phase 6",
      "Phase 7",
    ],
    chartValues: [1, 2, 3, 4, 5, 6, 7],
    chartHeight: "220px",
    chartColor: "#FF4A1C",
    chartSuffix: "",
    narrativeTitle:
      "How We Built a One Product Store That Works Like a Sales Funnel",
    narrativeBody:
      "The project was delivered as a full Figma-to-Shopify conversion system. First, we reviewed the Figma design and mapped every section into Shopify/PageFly blocks. Second, we built the landing page structure with pixel-perfect layout accuracy. Third, we created the product page experience with purchase-focused sections. Fourth, we optimised mobile responsiveness. Fifth, we added trust, guarantee, policy, and email capture areas. Finally, we tested the store flow across homepage, product page, cart, and support pages.",
    stats: [
      { label: "Product-Focused Store", value: "1" },
      { label: "Pixel-Perfect Design Source", value: "Figma" },
      { label: "Shopify Page Builder Build", value: "PageFly" },
    ],
    timeline: "Full Landing Page Build",
    focus: "One Product Store, PageFly Build & CRO Landing Page",
    coreService: "Figma to Shopify One Product Store Development",
    imageAlt:
      "Oshuana one product Shopify store built from Figma to Shopify using PageFly by Hungers Marketing",
    imageCaption: "One Product Store - Figma to Shopify",
    imageHeading: "Oshuana - PageFly Shopify Landing Page Build",
    valueTitle: "One-Product Sales Funnel Foundation",
    valueBody:
      "We build Shopify landing pages that turn approved Figma designs into editable, mobile-first product sales journeys.",
    ctaLabel: "Build From Figma to Shopify",
    ctaHeading: "Need a Pixel-Perfect Shopify Store from Figma?",
    ctaSubheading:
      "Book a complimentary strategy session where we review your Figma design, Shopify structure, landing page flow, mobile UX, and conversion opportunities.",
    storeLink: "https://oshuana.com",
    timelinePhases: [
      {
        phase: "Figma Review",
        days: "Phase 1",
        deliverable:
          "Design audit, layout mapping, section planning, responsive requirements",
      },
      {
        phase: "PageFly Build",
        days: "Phase 2",
        deliverable:
          "Landing page development, section hierarchy, CTA structure",
      },
      {
        phase: "Product Page",
        days: "Phase 3",
        deliverable:
          "Product media, pricing, add-to-cart, guarantee and delivery sections",
      },
      {
        phase: "CRO Sections",
        days: "Phase 4",
        deliverable:
          "Benefit blocks, product education, trust content, repeated CTAs",
      },
      {
        phase: "Mobile UX",
        days: "Phase 5",
        deliverable:
          "Mobile spacing, responsive layout, CTA visibility, image optimisation",
      },
      {
        phase: "Support Pages",
        days: "Phase 6",
        deliverable:
          "About, contact, shipping, refund, privacy, terms, guarantee pages",
      },
      {
        phase: "QA & Launch",
        days: "Phase 7",
        deliverable:
          "PageFly testing, cart flow, product links, mobile QA, final handoff",
      },
    ],
    channelMetrics: [
      {
        label: "Product-Focused Store",
        value: "1",
        detail: "Built around the Oshuana Eye Bag Massager",
      },
      {
        label: "Page Builder System",
        value: "PageFly",
        detail: "Editable Shopify landing page build",
      },
      {
        label: "Design Source",
        value: "Figma",
        detail: "Pixel-perfect conversion from approved design",
      },
      {
        label: "Guarantee Messaging",
        value: "30 Days",
        detail: "Money-back guarantee trust section",
      },
      {
        label: "First UX",
        value: "Mobile",
        detail: "Optimised for mobile product shoppers",
      },
      {
        label: "Sales Flow",
        value: "CTA",
        detail: "Repeated purchase actions across the page",
      },
    ],
    clientOutcomeTitle: "What Oshuana Walked Away With",
    clientOutcomeIntro:
      "A one-product Shopify store built to sell clearly, build trust quickly, and stay editable through PageFly.",
    clientOutcomes: [
      "A pixel-perfect Shopify store developed from Figma.",
      "A PageFly landing page build that keeps the store editable and easier to manage.",
      "A one-product sales journey focused on the Oshuana Eye Bag Massager.",
      "A connected accessory product path for Electro Gel Pad.",
      "A clean hero section with product promise, sale messaging, rating indicator, and CTA.",
      "Product education sections explaining benefits, use cases, and product value.",
      "Trust-building blocks including satisfaction guarantee, delivery time, money-back guarantee, and policy links.",
      "A product page structured for image browsing, sale pricing, add-to-cart action, and buyer confidence.",
      "Mobile-first responsive layout across homepage, product page, and support pages.",
      "Newsletter/email capture placement for retention and future promotions.",
      "A Shopify foundation that can support ads, landing page traffic, and direct-response product marketing.",
    ],
    clientOutcomeQuote:
      "A one-product Shopify store is not just a product page. It is a complete sales funnel - every section must explain, build trust, remove objections, and guide the visitor toward one clear action.",
    executionSubtitle:
      "A pixel-perfect Figma to Shopify one-product store built with PageFly for conversion-focused selling.",
    executionModules: [
      "Figma Design Review & Page Mapping: We reviewed the Figma design and mapped every visual section into Shopify/PageFly blocks so the page stayed responsive, editable, and conversion-focused.",
      "PageFly Landing Page Development: We built the main landing page using PageFly with accurate spacing, layout hierarchy, image placement, CTA structure, product messaging, benefit blocks, and direct-response sales flow.",
      "One Product Store Architecture: The store was structured around the Oshuana Eye Bag Massager as the primary product, with Electro Gel Pad handled as an accessory path.",
      "Product Page Build & Purchase Flow: The product page included product media, sale pricing, add-to-cart action, guarantee messaging, delivery information, customer proof, and benefit-led content sections.",
      "Trust Sections & CRO Content Blocks: Guarantee messaging, product benefits, customer confidence content, sale urgency, rating indicators, policy links, and repeated buy-now CTAs were added throughout the page.",
      "Mobile-First Responsiveness: Mobile spacing, CTA visibility, image scaling, and section order were adjusted so the long-form product story stayed easy to read, scroll, and purchase from.",
      "Email Capture & Support Pages: Email subscription placement and essential support pages were connected, including About, Contact, Shipping, Privacy, Terms, Return and Refund, and Money-Back Guarantee.",
      "QA, Launch Testing & Handoff: We tested page flow, product buttons, navigation, cart path, mobile responsiveness, PageFly behaviour, image loading, policy links, and Shopify handoff.",
    ],
  },
  "4ocean": {
    caseImages: [
      {
        src: "/images/portfolio/4ocean-homepage.webp",
        alt: "4ocean Shopify store homepage hero with ocean cleanup imagery",
        label: "Homepage hero",
      },
      {
        src: "/images/portfolio/4ocean-memberships.webp",
        alt: "4ocean Shopify store subscription and membership section",
        label: "Subscriptions and memberships",
      },
    ],
    heroTitle:
      "4ocean - Pixel-Perfect Shopify Store Built from Figma Using PageFly",
    challenge:
      "4ocean is a mission-driven e-commerce brand built around ocean cleanup, recycled-material products, bracelets, subscriptions, corporate gifting, impact reporting, and community participation. The store needed to communicate both product value and purpose-driven impact in a way that felt clear, trustworthy, and easy to shop.\n\nThe challenge was to convert a Figma design into Shopify with pixel-perfect accuracy while keeping the page structure editable through PageFly. The brand did not need a simple product grid alone. It needed a complete mission-led shopping journey with hero sections, product collection blocks, impact messaging, bracelet education, subscription promotion, reviews, newsletter capture, corporate gift pathways, and mobile-first responsive layouts.\n\nBecause 4ocean sells around a purpose, every section needed to balance storytelling and conversion. The store had to explain what customers are buying, what impact their purchase supports, how subscriptions work, how collections are organised, and how visitors can take action through shopping, memberships, partnerships, or newsletter signups.",
    strategy:
      "We started by treating the Figma design as a complete Shopify experience system, not only a visual mockup. Every section was mapped into PageFly blocks so the final Shopify pages could stay visually accurate, responsive, and easier to manage after launch.\n\nThe storefront structure was built around 4ocean's main customer paths: shop bracelets and products, explore story-based collections, join subscriptions or memberships, understand the cleanup mission, read customer proof, discover corporate gifting or retailer opportunities, and join the email list. This allowed the site to support both direct product sales and deeper mission engagement.\n\nUsing PageFly, we developed landing sections with strong visual hierarchy, repeated CTAs, image-led storytelling, product collection placements, reviews, impact blocks, and newsletter capture. The build focused on preserving Figma spacing, typography, imagery, section rhythm, and responsive behavior while making the Shopify experience smooth across desktop and mobile.",
    milestones: [
      "Developed a pixel-perfect Shopify storefront from Figma using PageFly.",
      "Built a mission-led e-commerce experience for the USA market.",
      "Created PageFly landing sections for product discovery, impact storytelling, and conversion flow.",
      "Structured shop pathways for bracelets, apparel, new arrivals, story-based collections, and product categories.",
      "Built content sections that explain the cleanup mission and connect product purchase with impact.",
      "Developed subscription and membership sections for Clean Ocean Club, Bracelet of the Month, and Plastic Offset flows.",
      "Added customer proof and review-style sections to support trust and brand credibility.",
      "Built newsletter capture areas for community growth, offers, stories, and retention marketing.",
      "Created pathways for corporate gifting, retailer interest, and partner engagement.",
      "Optimised the store for mobile-first browsing and direct-response CTA flow.",
      "Delivered a Shopify build that stays editable through PageFly while matching the approved Figma design direction.",
    ],
    chartTitle: "Build Timeline",
    chartLabels: [
      "Phase 1",
      "Phase 2",
      "Phase 3",
      "Phase 4",
      "Phase 5",
      "Phase 6",
      "Phase 7",
      "Phase 8",
    ],
    chartValues: [1, 2, 3, 4, 5, 6, 7, 8],
    chartHeight: "220px",
    chartColor: "#FF4A1C",
    chartSuffix: "",
    narrativeTitle:
      "How We Built a Mission-Led Shopify Store That Still Converts",
    narrativeBody:
      "The project was delivered as a Figma-to-Shopify PageFly build. First, we reviewed the Figma design and mapped the page sections. Second, we converted the designs into Shopify using PageFly. Third, we structured product, collection, subscription, and impact sections. Fourth, we optimised the mobile layout. Fifth, we connected key conversion paths including shop, subscribe, corporate gift, retailer, reviews, and newsletter. Finally, we tested the store across page flows before handoff.",
    stats: [
      { label: "Pixel-Perfect Design Source", value: "Figma" },
      { label: "Shopify Page Builder Build", value: "PageFly" },
      { label: "Market-Focused Store Experience", value: "USA" },
    ],
    timeline: "Pixel-Perfect Store Development",
    focus: "Mission-Led E-commerce, Subscriptions & Impact Storytelling",
    coreService: "Figma to Shopify PageFly Development",
    imageAlt:
      "4ocean pixel-perfect Shopify store built from Figma using PageFly by Hungers Marketing",
    imageCaption: "Mission-Led E-commerce - USA Market",
    imageHeading: "4ocean - Figma to Shopify PageFly Development",
    valueTitle: "Mission-Led Conversion Foundation",
    valueBody:
      "We turn approved Figma designs into editable Shopify experiences with product paths, impact storytelling, subscription flows, and clear CTAs working together.",
    ctaLabel: "Build From Figma to Shopify",
    ctaHeading: "Need a Pixel-Perfect Shopify Store from Figma?",
    ctaSubheading:
      "Book a complimentary strategy session where we review your Figma design, Shopify structure, PageFly build, mobile UX, CTA flow, and conversion opportunities.",
    storeLink: "https://www.4ocean.com",
    timelinePhases: [
      {
        phase: "Figma Review",
        days: "Phase 1",
        deliverable: "Design audit, section mapping, PageFly build planning",
      },
      {
        phase: "PageFly Build",
        days: "Phase 2",
        deliverable:
          "Pixel-perfect Shopify development, spacing, layout, responsive setup",
      },
      {
        phase: "Shop Flow",
        days: "Phase 3",
        deliverable:
          "Product categories, bracelets, apparel, new arrivals, story collections",
      },
      {
        phase: "Impact Sections",
        days: "Phase 4",
        deliverable:
          "Mission messaging, cleanup story, recycled-material content, trust blocks",
      },
      {
        phase: "Subscriptions",
        days: "Phase 5",
        deliverable:
          "Clean Ocean Club, Bracelet of the Month, Plastic Offset pathways",
      },
      {
        phase: "CRO & CTAs",
        days: "Phase 6",
        deliverable:
          "Repeated shop CTAs, reviews, newsletter capture, engagement paths",
      },
      {
        phase: "Secondary Flows",
        days: "Phase 7",
        deliverable: "Corporate gift, retailer, partner, and community links",
      },
      {
        phase: "QA & Launch",
        days: "Phase 8",
        deliverable:
          "Mobile QA, PageFly testing, cart flow, links, final handoff",
      },
    ],
    channelMetrics: [
      {
        label: "Design Source",
        value: "Figma",
        detail: "Pixel-perfect Shopify conversion",
      },
      {
        label: "Page Builder System",
        value: "PageFly",
        detail: "Editable landing page sections",
      },
      {
        label: "Target Market",
        value: "USA",
        detail: "Built for American shoppers",
      },
      {
        label: "Product Flow",
        value: "Shop",
        detail: "Bracelets, apparel, new arrivals and collections",
      },
      {
        label: "Recurring Flow",
        value: "Subscribe",
        detail: "Membership, monthly bracelets and offset paths",
      },
      {
        label: "Story System",
        value: "Impact",
        detail: "Mission-led content and cleanup messaging",
      },
    ],
    clientOutcomeTitle: "What 4ocean Walked Away With",
    clientOutcomeIntro:
      "A mission-led Shopify storefront built to sell products, explain impact, and stay editable through PageFly.",
    clientOutcomes: [
      "A pixel-perfect Shopify store developed from Figma.",
      "A PageFly build that keeps major landing sections editable.",
      "A USA-market Shopify experience designed around product selling and mission storytelling.",
      "Product discovery paths for bracelets, apparel, new arrivals, all products, and story-based collections.",
      "Subscription and membership sections for recurring customer engagement.",
      "Impact storytelling blocks that explain the ocean cleanup mission and product purpose.",
      "Review and customer proof areas to support brand trust.",
      "Newsletter capture for community growth, offers, stories, and retention.",
      "Secondary conversion pathways for corporate gifting, retailer interest, and partner engagement.",
      "Mobile-first responsive layout across product, collection, subscription, and story sections.",
      "A Shopify foundation that supports product sales, memberships, impact content, and brand community growth.",
    ],
    clientOutcomeQuote:
      "A purpose-driven Shopify store needs more than strong design. It needs product architecture, impact storytelling, CTA flow, subscription paths, and mobile-first execution working together as one conversion system.",
    executionSubtitle:
      "A pixel-perfect Figma to Shopify PageFly build for a mission-led USA e-commerce brand.",
    executionModules: [
      "Figma Review & Page Mapping: We reviewed the Figma design and mapped every section into a Shopify/PageFly build structure so each section stayed responsive, editable, and conversion-ready.",
      "PageFly Shopify Development: We converted the design into Shopify using PageFly, maintaining spacing, typography, image placement, section hierarchy, CTA placement, and responsive behavior.",
      "Product & Collection Shopping Flow: The shopping experience was structured around All Products, Bracelets, Apparel, New Arrivals, and story-based collections.",
      "Impact Storytelling Sections: Mission-focused sections connected product purchase with ocean cleanup, recycled materials, daily cleanup messaging, and the broader environmental story.",
      "Subscription & Membership Flow: Clean Ocean Club, Bracelet of the Month, and Plastic Offset paths were created for recurring customer action and long-term community participation.",
      "CRO Content Blocks & CTA Flow: Repeated shop CTAs, mission CTAs, customer proof, product benefits, story-led collection cards, and trust-building content kept visitors moving toward clear actions.",
      "Newsletter, Corporate Gift & Retailer Paths: Newsletter capture and secondary conversion paths for corporate gifting, retailer interest, partner engagement, and community participation were included.",
      "Mobile QA, PageFly Testing & Launch Support: Responsive behavior, PageFly sections, CTA links, product paths, subscription flows, newsletter capture, cart interactions, support pages, and mobile usability were tested before handoff.",
    ],
  },
  "pakistan-skills-bridge-institute": {
    caseImages: [
      {
        src: "/images/portfolio/psbi-lms-dashboard.webp",
        alt: "Illustration of the Pakistan Skills Bridge Institute LMS admin dashboard",
        label: "LMS dashboard (illustration, sample data)",
      },
      {
        src: "/images/portfolio/psbi-website.webp",
        alt: "Illustration of the Pakistan Skills Bridge Institute public website homepage",
        label: "Public website (illustration)",
      },
    ],
    heroTitle:
      "Pakistan Skills Bridge Institute - Full Frontend, Backend & LMS Platform Built with Next.js and Node.js",
    challenge:
      "Pakistan Skills Bridge Institute is a professional digital skills training institute offering career-focused programs across web development, mobile app development, AI, cyber security, WordPress, Shopify, e-commerce, digital marketing, social media marketing, TikTok Shop, business development, design, languages, finance, and more. The institute needed a platform that could present its public brand professionally while also handling complex internal academic and administrative operations.\n\nThe public website required a modern education-focused frontend with homepage sections, course catalog, instructors, blogs, contact pages, student testimonials, success stories, FAQs, admissions CTAs, and a multi-step enrolment flow. The frontend needed to communicate credibility, practical learning, career support, instructor expertise, and industry-aligned training.\n\nThe bigger challenge was the backend and LMS. PSBI needed a complete operational system to manage students, teachers, courses, classes, enrollments, payments, finance records, users, roles, and internal workflows. A simple static website or template-based LMS was not enough. The institute required a custom platform that could support real admissions, learning operations, admin control, and future expansion.",
    strategy:
      "We approached the project as a full education technology build, not just a website design project. The first layer was the public-facing frontend: a polished Next.js website with course discovery, instructor profiles, blogs, enrollment CTAs, support sections, and responsive layouts for students browsing from mobile and desktop.\n\nThe second layer was the backend architecture. We planned the platform around core institute operations: user management, student management, teacher management, course management, class management, finance management, enrollment management, and admin-level controls. Each module was structured so the institute team could manage day-to-day operations from a central dashboard.\n\nThe third layer was the LMS workflow. We built the system to support the full student lifecycle - from enrollment and profile creation to course selection, batch/class assignment, teacher allocation, payment tracking, learning records, attendance-style management, certificates, and reporting. The objective was to give PSBI a custom digital backbone that supports both growth and control.",
    milestones: [
      "Developed the full public frontend for Pakistan Skills Bridge Institute using Next.js.",
      "Built the backend system using Node.js to support LMS and institute operations.",
      "Created a full custom LMS instead of relying on a pre-built education template.",
      "Built course catalog pages for 20+ professional training programs.",
      "Developed a multi-step enrollment form covering personal information, education, course details, finance, and review/submit flow.",
      "Created admin dashboard architecture for managing institute operations from one central system.",
      "Built user management with role-based access for admins, students, teachers, and internal staff.",
      "Developed student management for profiles, enrollments, course records, batches, and academic tracking.",
      "Developed teacher management for instructor profiles, assigned classes, course responsibilities, and internal records.",
      "Built class management for batches, schedules, course assignments, and student grouping.",
      "Built finance management for fees, installment tracking, payment records, pending dues, and financial reporting support.",
      "Created course management for program details, durations, pricing, categories, instructors, and course visibility.",
      "Built content sections for blogs, learning resources, student stories, FAQs, and institute credibility.",
      "Optimised the frontend for mobile-first browsing, admissions conversion, and education SEO.",
      "Delivered a scalable platform foundation that can support future features like certificates, attendance, reports, online classes, and student portals.",
    ],
    chartTitle: "Build Timeline",
    chartLabels: [
      "Phase 1",
      "Phase 2",
      "Phase 3",
      "Phase 4",
      "Phase 5",
      "Phase 6",
      "Phase 7",
      "Phase 8",
      "Phase 9",
      "Phase 10",
      "Phase 11",
    ],
    chartValues: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    chartHeight: "220px",
    chartColor: "#FF4A1C",
    chartSuffix: "",
    narrativeTitle:
      "How We Built a Complete LMS Instead of a Basic Institute Website",
    narrativeBody:
      "The project was delivered in structured full-stack phases. First, we mapped the public website and course discovery experience. Second, we designed the database and backend API structure. Third, we built the admin dashboard and role-based management system. Fourth, we developed the student, teacher, class, course, and finance modules. Fifth, we connected enrollment flows with backend records. Sixth, we tested the LMS workflows across users, roles, forms, and dashboards before launch.",
    stats: [
      { label: "Professional Courses Supported", value: "20+" },
      { label: "Admin + Student + Teacher System", value: "Full LMS" },
      { label: "Frontend & Backend Architecture", value: "Next.js" },
    ],
    timeline: "Complete Frontend, Backend & LMS Build",
    focus: "Education Platform, LMS, Admin Dashboard & Finance",
    coreService: "Full-Stack LMS & Web Platform Development",
    imageAlt:
      "Pakistan Skills Bridge Institute full-stack LMS and education platform developed by Hungers Marketing",
    imageCaption: "Education Platform - Full-Stack LMS",
    imageHeading:
      "Pakistan Skills Bridge Institute - Next.js & Node.js LMS Development",
    valueTitle: "Connected Education Operating System",
    valueBody:
      "We build custom platforms where public websites, admin dashboards, LMS workflows, user roles, finance, and operations work as one system.",
    ctaLabel: "Build a Custom LMS",
    ctaHeading: "Need a Custom LMS or Web Application Built?",
    ctaSubheading:
      "Book a complimentary strategy session where we review your LMS idea, frontend, backend, admin dashboard, user roles, finance workflows, student management, and platform architecture.",
    storeLink: "https://pakistanskillsbridgeinstitute.com",
    timelinePhases: [
      {
        phase: "Discovery & Architecture",
        days: "Phase 1",
        deliverable:
          "Platform scope, LMS modules, dashboard structure, user roles, database planning",
      },
      {
        phase: "Frontend Development",
        days: "Phase 2",
        deliverable:
          "Homepage, courses, about, instructors, blogs, contact, responsive UI",
      },
      {
        phase: "Enrollment Flow",
        days: "Phase 3",
        deliverable:
          "Multi-step form, student information, education, course details, finance, review",
      },
      {
        phase: "Backend Development",
        days: "Phase 4",
        deliverable:
          "Node.js APIs, database models, authentication, role-based access",
      },
      {
        phase: "Admin Dashboard",
        days: "Phase 5",
        deliverable: "Central dashboard, records, actions, management panels",
      },
      {
        phase: "Student Management",
        days: "Phase 6",
        deliverable: "Student profiles, enrollments, batches, academic records",
      },
      {
        phase: "Teacher Management",
        days: "Phase 7",
        deliverable:
          "Teacher profiles, assigned courses, class records, schedules",
      },
      {
        phase: "Class Management",
        days: "Phase 8",
        deliverable:
          "Batches, schedules, course assignments, teacher/student mapping",
      },
      {
        phase: "Finance Management",
        days: "Phase 9",
        deliverable:
          "Fees, installments, payment records, dues, finance reporting",
      },
      {
        phase: "Content & SEO",
        days: "Phase 10",
        deliverable:
          "Blogs, learning resources, metadata, course SEO, internal linking",
      },
      {
        phase: "QA & Launch",
        days: "Phase 11",
        deliverable:
          "Testing, bug fixing, responsive QA, backend validation, final handoff",
      },
    ],
    channelMetrics: [
      {
        label: "Courses Supported",
        value: "20+",
        detail: "Multi-category professional training catalog",
      },
      {
        label: "Enrollment Flow",
        value: "4-Step",
        detail: "Personal, education, course/finance, review",
      },
      {
        label: "Learning System",
        value: "Full LMS",
        detail: "Students, teachers, classes, courses and roles",
      },
      {
        label: "Accounts Module",
        value: "Finance",
        detail: "Fees, installments, payments and dues",
      },
      {
        label: "Control Dashboard",
        value: "Admin",
        detail: "Central system for institute operations",
      },
      {
        label: "Full-Stack Build",
        value: "Next.js + Node.js",
        detail: "Custom frontend and backend architecture",
      },
    ],
    clientOutcomeTitle:
      "What Pakistan Skills Bridge Institute Walked Away With",
    clientOutcomeIntro:
      "A complete education technology platform built to manage students, teachers, classes, finance, admissions, courses, and institute operations.",
    clientOutcomes: [
      "A modern public-facing education website built with Next.js.",
      "A custom backend built with Node.js for LMS and operational workflows.",
      "A complete LMS system designed around institute management needs.",
      "A course catalog supporting 20+ professional training programs.",
      "A multi-step enrollment system that collects structured admission data.",
      "An admin dashboard for managing the institute from one central panel.",
      "User management with role-based access for admins, students, teachers, and internal staff.",
      "Student management for profiles, enrollments, batches, records, and academic tracking.",
      "Teacher management for instructor profiles, course assignments, schedules, and records.",
      "Class management for batches, timetables, course allocation, and teacher/student mapping.",
      "Finance management for fees, installment records, payment tracking, pending dues, and finance visibility.",
      "Blog and educational content sections for SEO, student guidance, and institute authority.",
      "Responsive frontend pages for mobile and desktop users.",
      "A scalable platform foundation ready for future upgrades such as attendance, certificates, online classes, notifications, reports, and student/teacher portals.",
    ],
    clientOutcomeQuote:
      "A serious education institute does not need only a website. It needs a connected digital operating system - frontend, backend, LMS, admissions, finance, students, teachers, classes, and admin workflows working together as one platform.",
    executionSubtitle:
      "A complete education platform built as one connected frontend, backend, and LMS system.",
    executionModules: [
      "Frontend Website Development: Modern Next.js frontend with homepage, courses, about, instructors, blogs, contact, admissions links, testimonials, success stories, FAQ, and CTA sections.",
      "Course Catalog & Program Discovery: 20+ professional programs with course cards, categories, pricing, duration, ratings, technologies, and view-detail pathways.",
      "Multi-Step Enrollment System: Structured flow covering personal details, identity, contact, education, course selection, finance details, and review/submit.",
      "Backend API & Database Architecture: Node.js APIs for users, students, teachers, courses, classes, enrollments, finance, and admin operations.",
      "Admin Dashboard: Centralized dashboard for admissions, users, students, teacher assignments, classes, records, and finance workflows.",
      "User & Role Management: Role-based logic for admin, staff, teachers, and students so each user sees the right data and permissions.",
      "Student Management: Student profiles, admission records, enrolled courses, batch allocation, academic tracking, payment status, and admin actions.",
      "Teacher Management: Instructor profiles, assigned courses, class allocations, expertise, schedule responsibilities, and records.",
      "Class & Batch Management: Batches, course schedules, student grouping, teacher assignment, class records, and operational visibility.",
      "Finance Management: Fees, installment records, payment tracking, pending dues, collected amounts, finance notes, and reporting support.",
      "Blog, Content & SEO System: Blogs, educational resources, career guidance, course content, metadata, and SEO-friendly pages.",
      "QA, Security & Launch Support: Public pages, enrollment flow, dashboard modules, forms, role access, APIs, responsive layouts, and workflows tested before handoff.",
    ],
  },
  techsolutions: {
    caseImages: [
      {
        src: "/images/portfolio/techsolutions-homepage.webp",
        alt: "TechSolutions website homepage with technology partners and services section",
        label: "Services section",
      },
      {
        src: "/images/portfolio/techsolutions-clients.webp",
        alt: "TechSolutions website section showing public and private sector clients",
        label: "Public and private sector clients",
      },
    ],
    heroTitle:
      "TechSolutions - Custom Digital Platform Built for Software, AI, Government Tenders & Workforce Services",
    challenge:
      "TechSolutions is positioned as a technology and operations company serving software, AI, CMS, UI/UX, government tender, and workforce deployment needs. The brand needed a website that could communicate both sides of the business without confusing users: high-end digital engineering on one side and large-scale government/enterprise workforce execution on the other.\n\nThe public website needed to support multiple audience types: enterprise clients looking for custom software, public-sector stakeholders reviewing tender execution capability, companies needing workforce deployment, candidates exploring careers, and prospects requesting a consultation. This required a strong information architecture, not just a visually attractive homepage.\n\nThe biggest challenge was to make the site feel credible, technical, and operational at the same time. TechSolutions needed service pages, government tender pages, project showcase sections, career pathways, team/about content, blogs, FAQs, contact CTAs, and a strong high-tech identity that could support public and private-sector trust.",
    strategy:
      "We started by structuring the platform around TechSolutions' core business pillars: software engineering, AI solutions, CMS development, UI/UX and digital experience, government tender execution, and HR/workforce deployment. This created a clear service architecture that could support both technology buyers and public-sector operations clients.\n\nThe homepage was designed as an enterprise-grade entry point with high-tech visuals, service cards, partner/client positioning, enterprise capability sections, process breakdown, metrics, testimonials, blogs, FAQs, and contact CTAs. The goal was to make the brand feel capable of handling complex digital systems, workforce deployment, procurement support, and operational execution.\n\nWe also developed dedicated pages for services, about, government tenders, careers, blogs, and contact. These pages were built to support lead generation, content discovery, credibility, candidate interest, and project validation. The site structure gives TechSolutions a scalable foundation for adding new services, tender projects, case studies, blogs, and operational sections over time.",
    milestones: [
      "Developed a custom business website for TechSolutions with a high-tech enterprise interface.",
      "Structured the platform around software development, AI solutions, CMS development, UI/UX, government tenders, and workforce services.",
      "Built a homepage that communicates digital engineering, government execution, workforce deployment, and enterprise credibility.",
      "Created services architecture for frontend development, backend development, mobile app development, DevOps, AI integration, chatbot development, predictive analytics, process automation, CMS, WordPress, headless CMS, and UI/UX.",
      "Developed a government tenders section covering public-sector delivery, workforce deployment, data digitization, driver services, citizen support, sales force, and back-office data operations.",
      "Built careers pathways for technical roles, engineering roles, support roles, operations roles, data entry operators, and drivers.",
      "Added blog/resource sections for technology, government digital transformation, workforce outsourcing, and custom software topics.",
      "Built contact and consultation pathways to capture leads through calls, forms, WhatsApp, and direct contact CTAs.",
      "Created an About page with company timeline, operational benchmarks, delivery matrix, team section, and credibility positioning.",
      "Built responsive frontend layouts for desktop and mobile users.",
      "Delivered a scalable website structure that can support future admin dashboard, CMS, job posting, tender management, and lead management modules.",
    ],
    chartTitle: "Build Timeline",
    chartLabels: [
      "Phase 1",
      "Phase 2",
      "Phase 3",
      "Phase 4",
      "Phase 5",
      "Phase 6",
      "Phase 7",
      "Phase 8",
      "Phase 9",
    ],
    chartValues: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    chartHeight: "220px",
    chartColor: "#FF4A1C",
    chartSuffix: "",
    narrativeTitle:
      "How We Built a Website That Explains a Complex Business Model Clearly",
    narrativeBody:
      "The project was delivered as a structured business platform. First, we mapped the service architecture and audience journeys. Second, we built a custom high-tech frontend interface. Third, we structured the public-sector and workforce project sections. Fourth, we created careers and blog/resource flows. Fifth, we added consultation and contact conversion paths. Finally, we tested responsive behaviour, navigation, page linking, SEO metadata, and CTA flow before launch.",
    stats: [
      { label: "Service Categories Structured", value: "16+" },
      { label: "Public-Sector Project Sections", value: "6+" },
      { label: "Custom Digital Platform Build", value: "100%" },
    ],
    timeline: "Full Platform Development",
    focus:
      "Software Services, AI Solutions, Government Tenders & Lead Generation",
    coreService: "Custom Website & Business Platform Development",
    imageAlt:
      "TechSolutions custom software and government workforce platform developed by Hungers Marketing",
    imageCaption: "Software & Government Workforce Platform",
    imageHeading: "TechSolutions - Custom Business Website Development",
    valueTitle: "Complex Business Platform Foundation",
    valueBody:
      "We build custom web platforms that turn technical services, public-sector credibility, workforce operations, content, and lead capture into one clear buying flow.",
    ctaLabel: "Build a Custom Business Platform",
    ctaHeading: "Need a Custom Business Platform Built?",
    ctaSubheading:
      "Book a complimentary strategy session where we review your website structure, frontend, backend, service architecture, lead funnel, admin needs, and growth roadmap.",
    storeLink: "https://techsolutionsorg.com",
    timelinePhases: [
      {
        phase: "Architecture",
        days: "Phase 1",
        deliverable:
          "Business pillars, service categories, audience journeys, page map",
      },
      {
        phase: "Frontend Development",
        days: "Phase 2",
        deliverable:
          "Homepage, high-tech UI, responsive layouts, service blocks",
      },
      {
        phase: "Services Pages",
        days: "Phase 3",
        deliverable:
          "Software, AI, CMS, UI/UX and workforce service architecture",
      },
      {
        phase: "Government Tenders",
        days: "Phase 4",
        deliverable:
          "Public-sector project sections, tender credibility, active project showcase",
      },
      {
        phase: "Careers Flow",
        days: "Phase 5",
        deliverable:
          "Technical roles, operations roles, hiring pathways, CTA structure",
      },
      {
        phase: "About & Team",
        days: "Phase 6",
        deliverable: "Timeline, benchmarks, delivery matrix, team section",
      },
      {
        phase: "Blogs & Resources",
        days: "Phase 7",
        deliverable: "Article cards, resource structure, content pathways",
      },
      {
        phase: "Lead Generation",
        days: "Phase 8",
        deliverable:
          "Contact CTAs, WhatsApp, quote funnel, consultation routing",
      },
      {
        phase: "SEO & QA",
        days: "Phase 9",
        deliverable:
          "Metadata, internal links, mobile QA, final launch support",
      },
    ],
    channelMetrics: [
      {
        label: "Service Categories",
        value: "16+",
        detail: "Software, AI, CMS, UI/UX and operations services",
      },
      {
        label: "Project Sections",
        value: "6+",
        detail: "Government, enterprise and workforce deployments",
      },
      {
        label: "Main Audience Paths",
        value: "4",
        detail: "Enterprise, government, workforce, careers",
      },
      {
        label: "Core Pages",
        value: "5+",
        detail: "Home, services, about, tenders, careers, blogs, contact",
      },
      {
        label: "Conversion Flow",
        value: "Lead",
        detail: "Consultation, contact, WhatsApp and quote CTAs",
      },
      {
        label: "Content Foundation",
        value: "SEO",
        detail: "Services, tenders, careers and resource pages",
      },
    ],
    clientOutcomeTitle: "What TechSolutions Walked Away With",
    clientOutcomeIntro:
      "A custom digital platform built to present software expertise, government execution capability, workforce services, and enterprise credibility in one connected system.",
    clientOutcomes: [
      "A modern custom website for a software and government workforce services company.",
      "A clear service architecture for software development, AI, CMS, UI/UX, DevOps, automation, and workforce services.",
      "A professional homepage that communicates high-tech capability and public-sector execution.",
      "A dedicated government tenders page for public-sector project showcase and service deployment credibility.",
      "A careers page supporting technical, engineering, AI, DevOps, QA, data entry, driver, and operations roles.",
      "An About page with company timeline, delivery matrix, team section, and operational benchmark content.",
      "A blog/resource structure for technology, government digital transformation, workforce, and software topics.",
      "Lead generation pathways through consultation CTAs, contact routing, WhatsApp, and quote-based CTAs.",
      "SEO-friendly structure for software development, AI solutions, government tender, and workforce service keywords.",
      "A responsive frontend experience for desktop and mobile users.",
      "A scalable foundation that can later support CMS controls, admin dashboard, job posting management, tender management, and lead tracking.",
    ],
    clientOutcomeQuote:
      "A company that offers software engineering, AI, government tender execution, and workforce deployment needs more than a normal website. It needs a structured business platform that explains services clearly, builds trust fast, and turns complex capability into a simple buying flow.",
    executionSubtitle:
      "A custom technology and government workforce platform built for services, tenders, careers, content, and lead generation.",
    executionModules: [
      "Brand & Platform Architecture: We mapped TechSolutions' business model into clear pillars: custom software, AI solutions, CMS development, UI/UX, government tenders, and workforce deployment.",
      "Custom Frontend Development: We developed a modern high-tech frontend interface with dark styling, technical sections, service cards, capability blocks, process modules, metrics, testimonials, and CTAs.",
      "Services System: The services page covers frontend, backend, mobile, DevOps, AI integration, chatbots, predictive analytics, automation, CMS, WordPress, headless CMS, migration, UI/UX, prototyping, design systems, and UX audits.",
      "Government Tenders & Project Showcase: A dedicated tender section presents public-sector and enterprise deployments including workforce, digitization, support, sales, and data operations.",
      "Careers & Workforce Pathways: Careers pathways support engineers, UI/UX designers, AI specialists, DevOps, QA, data entry operators, drivers, and dispatch/operations staff.",
      "About Page & Credibility Sections: Timeline, company evolution, audit metrics, operational benchmarks, delivery matrix, team cards, and credibility sections strengthen trust.",
      "Blog & Resource System: Blog sections cover government digital transformation, workforce services, custom software, compliance, modern software scaling, and outsourcing.",
      "Lead Generation & Contact Flow: Consultation CTAs, WhatsApp links, contact routing, service CTAs, footer details, and repeated Get Started pathways support conversion.",
      "SEO & Content Structure: SEO-friendly page structure supports software development, AI services, government tenders, workforce deployment, careers, blogs, and enterprise keywords.",
      "QA, Responsive Testing & Launch Support: Navigation, CTAs, responsive layouts, service links, tender sections, careers, blog cards, footer links, contact routing, metadata, and mobile usability were tested.",
    ],
  },
};
