import type { BespokeCaseStudyDetails } from '@/types';

/** Case study for our own product, HungersGrowth. Only published, real capabilities are listed. */
export const HUNGERSGROWTH_CASE_STUDY: BespokeCaseStudyDetails = {
  heroTitle: 'HungersGrowth: the all-in-one business platform we designed, built and run',
  challenge:
    'Running an agency meant running a stack of separate tools: a CRM for leads, a different inbox for every email account, a tool for campaigns, another for invoices, spreadsheets for the team and a separate chat app. Client data was copied by hand between them, and nobody could see the full picture of a client, a deal or the team in one place.\n\nWe knew other agencies and small service businesses had the same problem, so instead of adding another subscription we decided to build our own product: one platform that covers the day-to-day operations of a service business, and that we could also sell as software.',
  strategy:
    'We designed HungersGrowth as a multi-tenant SaaS platform, where every customer gets their own isolated workspace. We started from the records every business needs (customers, companies and deals) and built each module around them, so an update in one place shows everywhere: a pipeline change, an email, an invoice or a task.\n\nThe product was planned and delivered in phases, module by module, with a strong focus on a clean, minimal interface in both dark and light themes. Alongside the app we built the public website, a help centre and a demo experience, then deployed the platform on a UK server.',
  milestones: [
    'Designed a multi-tenant architecture where every customer workspace is isolated at the database level.',
    'Built the Customers module: people, companies, deals, tags and filters in one CRM.',
    'Built Email marketing for campaigns and follow-up sequences, sending through Amazon SES.',
    'Built Lead generation to discover new businesses with their key contact details.',
    'Built a shared Inbox that connects several email accounts at once, each with its own space.',
    'Built Finance for invoices and payments, connected to customer records.',
    'Built the Team module for staff records and attendance, plus Tasks for client projects.',
    'Built Automations and Meetings to handle follow-ups and bookings without manual work.',
    'Added an AI assistant to help with writing, analysis and everyday admin.',
    'Created a HubSpot-style navigation with pinned items, and dark and light themes across the app.',
    'Launched the public website at hungersgrowth.com, with a help centre and demo pages.',
  ],
  chartTitle: 'Build Phases',
  chartLabels: ['Phase 1', 'Phase 2', 'Phase 3', 'Phase 4', 'Phase 5', 'Phase 6'],
  chartValues: [1, 2, 3, 4, 5, 6],
  chartHeight: '220px',
  chartColor: '#FF4A1C',
  chartSuffix: '',
  narrativeTitle: 'How We Turned Our Own Agency Problems Into a Product',
  narrativeBody:
    'Every module in HungersGrowth started as a real problem in our own agency work. We mapped how a lead becomes a client, how work is delivered and how the client is invoiced, then built one connected platform around that flow. The result is software that we understand from the inside, because we built it for the same kind of work our clients do.',
  stats: [
    { label: 'Core Modules', value: '9' },
    { label: 'Workspace Model', value: 'Multi-tenant' },
    { label: 'Built In-House', value: '100%' },
  ],
  timeline: 'Ongoing Product Development',
  focus: 'SaaS Product Design, Development and Launch',
  coreService: 'SaaS Platform Development',
  imageAlt: 'HungersGrowth business platform dashboard designed and built by Hungers Marketing',
  imageCaption: 'Our own SaaS product',
  imageHeading: 'HungersGrowth - All-in-One Business Platform',
  valueTitle: 'From Agency Know-How to Software',
  valueBody:
    'We design and build custom platforms, dashboards and SaaS products the same way we built HungersGrowth: starting from the real workflow, then turning it into simple, connected software.',
  ctaLabel: 'Build Your Platform With Us',
  ctaHeading: 'Need a Custom Platform or SaaS Product Built?',
  ctaSubheading:
    'Book a free call where we review your idea, workflow and the modules you need, and plan how to design, build and launch it.',
  storeLink: 'https://hungersgrowth.com',
  timelinePhases: [
    { phase: 'Architecture', days: 'Phase 1', deliverable: 'Multi-tenant workspaces, data isolation, roles and permissions' },
    { phase: 'CRM Core', days: 'Phase 2', deliverable: 'Customers, companies, deals, tags and filters' },
    { phase: 'Communication', days: 'Phase 3', deliverable: 'Inbox with multiple email accounts, email campaigns and sequences' },
    { phase: 'Growth Tools', days: 'Phase 4', deliverable: 'Lead generation, automations and meetings' },
    { phase: 'Operations', days: 'Phase 5', deliverable: 'Finance and invoices, team, attendance and tasks' },
    { phase: 'Launch', days: 'Phase 6', deliverable: 'Public website, help centre, demo pages and UK deployment' },
  ],
  channelMetrics: [
    { label: 'Core Modules', value: '9', detail: 'Customers, email, leads, finance, team, tasks, inbox, automations, meetings' },
    { label: 'Workspaces', value: 'Isolated', detail: 'Each customer has a separate, secure workspace' },
    { label: 'Themes', value: '2', detail: 'Dark and light, across the whole app' },
    { label: 'Email Sending', value: 'SES', detail: 'Campaigns and system emails through Amazon SES' },
    { label: 'AI', value: 'Built in', detail: 'AI assistant for writing, analysis and admin' },
    { label: 'Hosting', value: 'UK', detail: 'Deployed on a UK server' },
  ],
  clientOutcomeTitle: 'What HungersGrowth Delivers',
  clientOutcomeIntro:
    'One platform for the everyday operations of an agency or service business, built and maintained by the same team that runs Hungers Marketing.',
  clientOutcomes: [
    'Customer records, companies and deals in one CRM.',
    'Email campaigns and follow-up sequences from the same system that holds your contacts.',
    'Lead generation to find new businesses to approach.',
    'One inbox for several email accounts.',
    'Invoices and payments linked to clients.',
    'Team records, attendance and tasks in the same workspace.',
    'Automations and meeting bookings that reduce manual follow-up.',
    'An AI assistant inside the app.',
    'A clean interface in dark and light themes.',
  ],
  clientOutcomeQuote:
    'We built HungersGrowth because we needed it ourselves. Every module comes from a real problem we hit while running client work.',
  executionSubtitle:
    'A multi-tenant SaaS platform designed, developed, launched and maintained entirely by the Hungers Marketing team.',
  executionModules: [
    'Product & Architecture: We planned the product as a multi-tenant SaaS with isolated workspaces, roles and permissions, and a phase-by-phase roadmap.',
    'CRM Core: Customers, companies, deals, tags and filters form the centre of the platform, so every other module connects to the same records.',
    'Inbox & Email Marketing: Multiple email accounts in one inbox, plus campaigns and sequences sent through Amazon SES.',
    'Lead Generation: A module for discovering new businesses and their key contact details, ready for outreach.',
    'Finance: Invoices and payments connected to customer records.',
    'Team & Tasks: Staff records, attendance and task management for client projects.',
    'Automations & Meetings: Follow-ups and bookings handled by the system instead of by hand.',
    'AI Assistant: Built-in AI help for writing, analysis and everyday admin work.',
    'UI & Navigation: A minimal interface with pinned navigation and dark and light themes.',
    'Website, Help Centre & Deployment: The hungersgrowth.com website, help centre and demo pages, with the app deployed on a UK server.',
  ],
};
