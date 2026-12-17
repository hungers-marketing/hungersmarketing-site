import type { ServiceMeta } from '@/types';

export const appDevelopmentService: ServiceMeta = {
  slug: 'app-development',
  title: 'App Development',
  shortTitle: 'App Development',
  eyebrow: 'Mobile, Web App & SaaS Engineering',
  tagline: 'iOS, Android, SaaS platforms and custom Shopify apps engineered for real-world use.',
  heroPromise:
    'We design and engineer React Native mobile apps, multi-tenant web apps and SaaS platforms, custom Shopify apps and startup MVPs for teams across the UK, US and UAE.',
  icon: 'Smartphone',
  shortDesc:
    'iOS and Android apps in React Native, web apps and SaaS platforms, custom Shopify apps, startup MVPs, third-party integrations and ongoing maintenance.',
  intro:
    'Building software that survives contact with real users takes disciplined architecture, clear UX and steady iteration. Our team builds production web, mobile and SaaS applications from initial MVP through ongoing release cycles.',
  overviewParagraphs: [
    'Software projects usually fail for one of two reasons: over-engineering features nobody asked for before launch, or cutting architectural corners so badly that version two requires a full rewrite. We take a pragmatic product-engineering approach, scoping clean data models, modular APIs and maintainable React Native or Next.js frontends that can grow smoothly with your user base.',
    'Our team built HungersGrowth, a full business-management SaaS, so we understand multi-tenant permissions, billing lifecycles, complex dashboards, notifications and live AI workflows from first-hand product ownership rather than theory. We apply that same production discipline to client SaaS platforms, mobile apps and private Shopify apps.',
    'Whether you are a startup founder shipping a focused MVP to validate with paying customers, an established business replacing manual spreadsheets with a custom operations app, or a Shopify merchant needing a private app that connects store events to your warehouse or ERP, we handle product UX, engineering, app-store submission and post-launch maintenance under one roof.',
  ],
  showShopifyPartnerBadge: false,
  heroProofLine: {
    text: 'Our team built HungersGrowth, a full business-management SaaS',
    linkLabel: 'Explore HungersGrowth',
    href: 'https://hungersgrowth.com',
  },
  overviewBullets: [
    'iOS and Android mobile apps built with React Native',
    'Multi-tenant web apps, SaaS platforms and startup MVPs',
    'Custom Shopify apps, payment/CRM/map integrations and maintenance',
  ],
  aiOneLiner:
    'In-app AI assistants, smart search and recommendations, backed by our own production AI features inside HungersGrowth.',
  metaTitle: 'App Development Company | iOS, Android & SaaS',
  metaDescription:
    'Mobile and web app development company for UK, US and UAE teams. React Native iOS and Android apps, SaaS platforms, custom Shopify apps and startup MVPs.',
  primaryKeyword: 'mobile and web app development company',
  h1: 'Mobile & Web App Development Company',
  answer:
    'Hungers Marketing is a mobile and web app development company building React Native iOS and Android apps, multi-tenant SaaS platforms, custom Shopify apps and startup MVPs, backed by the team that built HungersGrowth.',
  updatedAt: '2026-12-17',
  published: true,
  wave: 1,
  problems: [
    {
      title: 'MVP budgets drained by bloated scope and slow delivery',
      description:
        'Trying to build every future feature in release one delays user feedback by months and burns capital before you have validated the core product loop.',
    },
    {
      title: 'Maintaining two separate mobile codebases unnecessarily',
      description:
        'Building completely separate native iOS and Android apps for standard product workflows doubles engineering cost and slows every bug fix and feature release.',
    },
    {
      title: 'Off-the-shelf SaaS tools that do not fit your operations',
      description:
        'Stitching together rigid third-party subscriptions and spreadsheets creates data silos, recurring per-seat costs and workflows that slow your staff down.',
    },
    {
      title: 'Fragile prototypes that cannot scale after launch',
      description:
        'No-code hacks or undocumented freelancer builds often break under real customer traffic, lack proper authentication and become impossible to extend safely.',
    },
  ],
  includedItems: [
    {
      title: 'iOS and Android apps (React Native)',
      outcome: 'Launch on both the Apple App Store and Google Play from one clean, shared React Native codebase with native device performance.',
      detail: 'Covers responsive mobile UI, offline-friendly state, push notifications, biometric login and full App Store and Play Store submission support.',
    },
    {
      title: 'Web apps and SaaS platforms',
      outcome: 'Build reliable, multi-tenant web applications with role-based permissions, subscription billing, dashboards and clean API architecture.',
      detail: 'Engineered in Next.js, React, TypeScript and Node.js with structured database migrations, automated checks and predictable cloud deployment.',
    },
    {
      title: 'Custom Shopify apps',
      outcome: 'Solve store-specific workflows that public apps cannot handle cleanly, from custom pricing and B2B portals to ERP and fulfilment syncing.',
      detail: 'Built against the Shopify Admin and Storefront APIs, App Bridge and webhooks so private functionality integrates cleanly into Shopify Admin.',
      blogSlug: 'shopify-app-stack-2025',
    },
    {
      title: 'MVPs for startups',
      outcome: 'Go from validated idea to a production-grade first release quickly so you can onboard real users, gather feedback and pitch with working software.',
      detail: 'We help trim non-essential scope, design crisp Figma prototypes first and ship a clean v1 codebase ready for future iteration.',
    },
    {
      title: 'Integrations (payments, CRM, maps, notifications)',
      outcome: 'Connect Stripe billing, HubSpot or custom CRMs, interactive maps, SMS, email and push notifications with reliable webhook handling.',
      detail: 'Every integration is built with idempotency, retry logic and clear error logging so critical customer events are never silently dropped.',
    },
    {
      title: 'Maintenance and support',
      outcome: 'Keep your mobile and web apps healthy after launch with OS compatibility updates, dependency patching, monitoring and feature sprints.',
      detail: 'Structured monthly support retainers give you predictable engineering capacity without the overhead of recruiting a full internal team immediately.',
    },
  ],
  aiSection: {
    heading: 'Production AI features built directly inside your app',
    intro:
      'We build grounded, useful AI features inside web and mobile applications—backed by real product experience shipping AI workflows inside our own SaaS platform.',
    proofNote:
      'In HungersGrowth, our team built production AI features including an AI proposal writer, automated lead scoring and an embedded AI assistant.',
    items: [
      {
        title: 'Embedded AI assistants',
        description:
          'Context-aware assistants inside your app that help users draft proposals, summarise account history or answer operational questions using their own permitted workspace data.',
      },
      {
        title: 'Smart search and semantic filtering',
        description:
          'Natural-language search across records, catalogues, documents or tickets so users find exact answers without memorising rigid filter syntax.',
      },
      {
        title: 'Intelligent recommendations and scoring',
        description:
          'Automated lead scoring, next-best-action prompts and personalised product or content recommendations tuned to real usage signals.',
      },
      {
        title: 'Guardrails, permissions and cost controls',
        description:
          'Every AI feature is engineered with workspace-level data isolation, token usage limits, latency monitoring and clean fallbacks so production reliability never slips.',
      },
    ],
  },
  processSteps: [
    {
      step: '01',
      timeframe: 'Weeks 1 to 2',
      title: 'Product scoping and architecture',
      description:
        'We define user roles, core workflows, data schema, third-party integrations and MVP boundaries, producing a clear technical blueprint and milestone schedule.',
    },
    {
      step: '02',
      timeframe: 'Weeks 2 to 4',
      title: 'Figma UI/UX and interactive prototype',
      description:
        'Our designers map every screen, empty state and edge case in Figma so you can click through the product and refine user flows before heavy coding starts.',
    },
    {
      step: '03',
      timeframe: 'Weeks 4 to 10',
      title: 'Agile engineering sprints',
      description:
        'Frontend, mobile, backend APIs and integrations are built in two-week sprints with regular staging builds, TestFlight or Android test tracks and transparent progress notes.',
    },
    {
      step: '04',
      timeframe: 'Weeks 10 to 12',
      title: 'QA, security checks and store release',
      description:
        'We run end-to-end testing across target devices, verify authentication and payment webhooks, and handle cloud deployment plus Apple App Store and Google Play submission.',
    },
    {
      step: '05',
      timeframe: 'Ongoing',
      title: 'Maintenance, monitoring and v2 roadmap',
      description:
        'After release, we monitor crash logs and performance, keep iOS, Android and web dependencies current, and ship prioritised v2 features based on real user behaviour.',
    },
  ],
  fit: {
    greatFit: [
      'Startup founders and businesses in the UK, US or UAE building a focused MVP, SaaS platform or cross-platform React Native mobile app.',
      'Shopify and ecommerce brands needing a private custom Shopify app for bespoke workflows, B2B logic or ERP integration.',
      'Product owners who value clean TypeScript code, transparent weekly sprints and long-term maintainability.',
    ],
    notRightFit: [
      'Projects requiring low-level 3D gaming engines or specialised hardware firmware.',
      'Requests to clone copyrighted apps or build platforms without clear product ownership and compliance plans.',
      'Engagements with no single decision-maker available to review weekly sprint demos.',
    ],
  },
  benefits: [
    { icon: 'Smartphone', title: 'iOS and Android apps', desc: 'Cross-platform React Native apps built from one clean codebase.' },
    { icon: 'Layers', title: 'Web apps and SaaS', desc: 'Multi-tenant platforms with billing, roles and dashboards.' },
    { icon: 'ShoppingCart', title: 'Custom Shopify apps', desc: 'Private Admin and Storefront apps for bespoke store logic.' },
    { icon: 'Zap', title: 'Startup MVPs', desc: 'Focused v1 launches built cleanly to validate with real users.' },
    { icon: 'Globe', title: 'Core integrations', desc: 'Payments, CRM, maps, webhooks and push notifications.' },
    { icon: 'Wrench', title: 'Maintenance and support', desc: 'OS updates, monitoring and predictable feature sprints.' },
  ],
  approach: [
    { step: '01', title: 'Scope and architecture', desc: 'Define workflows, data model, APIs and MVP boundaries.' },
    { step: '02', title: 'Figma prototype', desc: 'Validate screens and user flows before writing code.' },
    { step: '03', title: 'Sprint engineering', desc: 'Ship mobile, web and backend APIs in testable sprints.' },
    { step: '04', title: 'QA and release', desc: 'Test across devices, deploy and support store submission.' },
  ],
  includes: [
    'iOS and Android mobile apps built with React Native',
    'Multi-tenant web applications and SaaS platforms',
    'Custom private Shopify apps and Admin extensions',
    'Lean, production-ready startup MVPs',
    'Stripe, CRM, maps, email and push notification integrations',
    'Post-launch maintenance, monitoring and iteration retainers',
  ],
  tools: ['React Native', 'Next.js', 'React', 'TypeScript', 'Node.js', 'Shopify', 'Stripe', 'Firebase'],
  packages: [],
  showPricing: false,
  pricingHeading: 'App Development Scope',
  pricingNote: 'Quoted after a free review of your product workflows, platforms and integration scope.',
  faqs: [
    {
      question: 'How do you price mobile, web app and SaaS development?',
      answer:
        'Every application is quoted after a free review of your feature list, target platforms (iOS, Android, web or Shopify), user roles and third-party integrations. We break builds into fixed-scope discovery and milestone phases so you see exact costs before engineering starts, with optional monthly retainers for post-launch iteration.',
    },
    {
      question: 'How long does it take to build an MVP or full app?',
      answer:
        'A focused startup MVP or custom private Shopify app typically takes six to ten weeks from architecture to launch. Larger multi-tenant SaaS platforms or feature-rich iOS and Android apps generally run ten to sixteen weeks, with clickable prototypes and live staging builds shared every one to two weeks.',
    },
    {
      question: 'Which platforms and technologies do you build with?',
      answer:
        'We build cross-platform iOS and Android mobile apps with React Native, web apps and SaaS platforms with Next.js, React, TypeScript and Node.js, and custom Shopify apps using Shopify Admin and Storefront APIs. We choose proven, widely supported technologies so your product remains easy to maintain long term.',
    },
    {
      question: 'Do we own the source code, IP and app store accounts?',
      answer:
        'Yes. You retain full intellectual property ownership of all custom source code, Figma designs, database schemas and documentation. Code lives in your Git repository and apps are published under your own Apple Developer, Google Play and cloud accounts so your company stays completely independent.',
    },
    {
      question: 'Do you provide maintenance and support after launch?',
      answer:
        'Yes. Every release includes a post-launch stabilisation window to address any early live issues, followed by optional monthly maintenance retainers covering iOS and Android OS updates, dependency security patches, uptime and crash monitoring and ongoing v2 feature development.',
    },
    {
      question: 'How do you track progress and report during development?',
      answer:
        'During active builds you get weekly sprint updates, recorded walkthroughs and access to staging web links or TestFlight and Android test builds so you can test real features as they land. Post-launch, we wire product analytics and error monitoring so every iteration is guided by real usage data.',
    },
  ],
  testimonials: [
    { name: 'Daniel Cooper', role: 'CTO', company: 'StackFlow', country: 'UK', flag: 'GB', rating: 5, quote: 'They lifted our product from “functional” to “delightful.” Activation jumped 19%.', result: '+19% activation' },
    { name: 'Priya Shah', role: 'PM', company: 'Vello', country: 'Canada', flag: 'CA', rating: 5, quote: 'Strong designers. Sharp eye and even sharper systems thinking.', result: 'Shipped MVP in 6 weeks' },
  ],
  caseStudySlugs: ['pakistan-skills-bridge-institute', 'techsolutions'],
  relatedServiceSlugs: [
    'web-development',
    'graphic-ui-ux-design',
    'shopify-development',
    'performance-marketing',
    'ecommerce-marketplace-management',
  ],
  relatedPostSlugs: [
    'shopify-app-stack-2025',
    'how-visibility-starts-with-digital-marketing',
  ],
  marketPaths: ['/shopify-agency-uk', '/shopify-agency-usa', '/shopify-agency-uae'],
};
