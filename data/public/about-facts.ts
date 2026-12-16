import type { FaqItem } from '@/types';
import { SITE } from '@/constants/site';

export const ABOUT_UPDATED = '2026-11-05';

/** Quotable, verifiable facts for search and AI answers (Phase 9). Keep in sync with constants/site.ts and schema. */
export const ABOUT_FACTS: { label: string; value: string }[] = [
  { label: 'Legal name', value: 'Hungers Marketing Ltd' },
  { label: 'What we do', value: 'Shopify store development and design, Shopify migration, Shopify SEO, store audits, support retainers, and Meta and Google ads for ecommerce brands.' },
  { label: 'Markets served', value: 'United Kingdom, United States and United Arab Emirates.' },
  { label: 'UK office', value: SITE.locationUK },
  { label: 'Head office', value: SITE.locationPK },
  { label: 'Delivery model', value: 'Fully remote, with a named lead per client and weekly written updates.' },
  { label: 'Founder', value: 'Ali Raza, Founder and Shopify Developer.' },
  { label: 'Contact', value: SITE.email },
];

export const ABOUT_FAQS: FaqItem[] = [
  { question: 'Who founded Hungers Marketing?', answer: 'Hungers Marketing was founded by Ali Raza, a Shopify developer who still leads the agency’s Shopify development work. The core team also includes Muhammad Asad (graphic and UI/UX design), Usama Naveed (performance marketing) and Usman Sajid (Chief Technology Officer), with specialists brought in for larger projects.' },
  { question: 'Is Hungers Marketing based in the UK or Pakistan?', answer: 'Both. Hungers Marketing Ltd has a registered UK office at Office 886, 85 Dunstall Hill, Wolverhampton, WV6 0SR, and our head office and delivery team are in Johar Town, Lahore. Every project is delivered remotely, with working hours that overlap UK, UAE and US client hours.' },
  { question: 'What kind of brands does Hungers Marketing work with?', answer: 'Mostly founder-led direct-to-consumer brands selling on Shopify, particularly in skincare, fashion, jewellery and lifestyle, plus mission-led and single-product brands. Our published case studies include Clean + Kind, Primally Pure, Niswa Fashion, Casa Ora Miami, 4ocean and Perfect White Tee.' },
  { question: 'How does Hungers Marketing work with clients remotely?', answer: 'Every client has a named project lead, a shared communication channel and a written update each week. Work is reviewed on staging themes or shared dashboards before anything goes live, and calls are scheduled within your working hours, whether you are in the UK, the US or the UAE.' },
  { question: 'Does Hungers Marketing own the stores and accounts it builds?', answer: 'No. Stores, ad accounts, analytics and code are set up in or transferred to the client’s own accounts, and all deliverables belong to the client on final payment. We work through collaborator or partner access, which the client can remove at any time.' },
];
