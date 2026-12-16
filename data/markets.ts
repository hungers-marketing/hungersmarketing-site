import type { LandingPageMeta } from '@/types';
import { stripSectionPlaceholders } from '@/lib/placeholders';

/**
 * Country landing pages. Only these three exist by design: no city or
 * "service x city" pages (doorway-page risk).
 */
const REVIEWED = '2026-11-05';

const MARKET_SOURCE: LandingPageMeta[] = [
  {
    slug: 'shopify-agency-uk',
    path: '/shopify-agency-uk',
    kind: 'country',
    published: true,
    wave: 1,
    areaServed: ['GB'],
    primaryKeyword: 'Shopify agency UK',
    metaTitle: 'Shopify Development Agency UK',
    metaDescription:
      'UK Shopify development agency with a Wolverhampton office: VAT and GBP setup, Royal Mail and DPD shipping, UK payments and paid media for British brands.',
    eyebrow: 'United Kingdom',
    h1: 'Shopify Development Agency for UK Brands',
    tagline: 'VAT-ready stores, UK delivery and paid media for British ecommerce brands.',
    answer:
      'Hungers Marketing is a Shopify development agency for UK brands, with a registered UK office in Wolverhampton and a delivery team in Lahore. We build and grow Shopify stores set up for British trading: VAT-inclusive GBP pricing, UK carriers such as Royal Mail and DPD, UK payment methods, and Meta and Google campaigns aimed at UK shoppers.',
    updatedAt: REVIEWED,
    sections: [
      {
        id: 'why-uk',
        heading: 'Why work with a UK-registered Shopify agency?',
        paragraphs: [
          'British ecommerce has its own rules and habits. Prices are expected to include VAT, customers expect next-day or named-day delivery options, returns rights under the Consumer Contracts Regulations shape your policies, and UK GDPR and the PECR cookie rules decide how you track visitors. An agency that sets stores up for UK trading from the start saves you rework later.',
          'Hungers Marketing has a UK office address in Wolverhampton and works with UK brands under UK contracts, invoicing in pounds sterling. Delivery is fully remote: our development, design and paid media specialists work from our head office in Lahore, with hours that overlap the whole UK working day.',
        ],
      },
      {
        id: 'vat-gbp',
        heading: 'How do you set up VAT and GBP pricing on Shopify?',
        paragraphs: [
          'We configure Shopify to display VAT-inclusive prices in GBP, set the correct standard, reduced or zero rates where your products need them, and make sure invoices and order confirmations show VAT clearly. If you sell to the EU, we set up Shopify Markets for euro pricing and help you decide between collecting VAT through the IOSS scheme or registering locally, working alongside your accountant on the tax decisions.',
        ],
        bullets: [
          'VAT-inclusive GBP pricing and correct tax rates per product type',
          'VAT number display and compliant order and invoice templates',
          'Shopify Markets for EU, US and other currencies with duties and import taxes',
          'Rounding rules so international prices look natural, not converted',
        ],
      },
      {
        id: 'delivery',
        heading: 'UK delivery and fulfilment setup',
        paragraphs: [
          'Delivery promise is a major conversion factor in the UK. We set up shipping profiles and rates that reflect your real costs, add next-day and named-day options where you offer them, and connect the carriers and tools you use so labels and tracking emails are automatic.',
        ],
        bullets: [
          'Royal Mail Click & Drop, DPD, Evri and Parcelforce integrations',
          'Shipping rules by weight, basket value and postcode (including Highlands and Islands surcharges)',
          'Click-and-collect and local delivery for brands with shops',
          'UK returns portals and clear Consumer Contracts Regulations returns wording',
          'Connections to UK third-party logistics providers through Shopify apps',
        ],
      },
      {
        id: 'payments',
        heading: 'Which payment methods do UK shoppers expect?',
        paragraphs: [
          'Card payments through Shopify Payments, Apple Pay, Google Pay and Shop Pay cover most UK buyers. PayPal remains popular, and buy-now-pay-later options such as Klarna and Clearpay are widely used in fashion and beauty. We set these up, test them on mobile, and make sure the checkout feels familiar to British customers.',
        ],
      },
      {
        id: 'compliance',
        heading: 'UK GDPR, cookies and tracking',
        paragraphs: [
          'UK rules require consent before non-essential cookies are set. We configure Shopify’s customer privacy settings or a consent app, connect consent mode for Google, and set up Meta Conversions API so you keep reliable conversion data while respecting choices. Privacy and cookie pages are reviewed so they match what the store actually does.',
        ],
      },
      {
        id: 'working-hours',
        heading: 'Working hours and communication',
        paragraphs: [
          'Our team’s working day overlaps the full UK business day, so calls, reviews and urgent fixes happen during your hours. Each client has a named lead, a shared project channel and a weekly update. Launches are scheduled for quiet UK trading periods, and we avoid going live on a Friday afternoon or before a bank holiday.',
        ],
      },
      {
        id: 'services',
        heading: 'Shopify services for UK brands',
        paragraphs: [
          'UK clients use us for new Shopify builds, store redesigns, migrations from WooCommerce or Magento, technical and content SEO for Google UK, monthly support retainers, and Meta and Google Ads targeting UK audiences. Many start with a free store audit so the first piece of work is the one that matters most.',
        ],
      },
      {
        id: 'case-studies',
        heading: 'Relevant case studies',
        paragraphs: [
          'Our published case studies are currently US brands. The Shopify work in them, custom themes, skincare and fashion stores, migrations and full-stack DTC builds, is the same work we deliver for UK clients, with UK tax, delivery and payment settings in place of US ones.',
          '{{OWNER_TO_SUPPLY: UK client case studies with permission}}',
        ],
      },
      {
        id: 'cost',
        heading: 'What does a UK Shopify agency cost?',
        paragraphs: [
          'Cost depends on scope: a theme customisation, a custom theme, a migration or an ongoing retainer are priced very differently. Our service pages list starting prices in pounds where they apply, and we quote a fixed price in GBP after a short discovery call. Our guide to Shopify agency pricing explains the factors in more detail.',
        ],
      },
    ],
    caseStudySlugs: ['clean-kind', 'niswa-fashion', 'perfect-white-tee'],
    serviceSlugs: [
      'shopify-store-development',
      'shopify-store-design',
      'shopify-migration',
      'shopify-seo',
      'shopify-support-maintenance',
      'performance-marketing',
    ],
    relatedPostSlugs: ['shopify-agency-pricing-2026', 'shopify-cro-checklist-2025'],
    faqs: [
      { question: 'Is Hungers Marketing a UK company?', answer: 'Hungers Marketing has a registered UK office address at Office 886, 85 Dunstall Hill, Wolverhampton, WV6 0SR, and works with UK clients in pounds sterling. Our head office and delivery team are in Lahore, Pakistan, and all projects are delivered remotely with hours that overlap the UK working day.' },
      { question: 'Can you set up VAT correctly on my Shopify store?', answer: 'Yes. We configure VAT-inclusive GBP pricing, the right tax rates for your products, VAT number display and compliant order documents, and Shopify Markets for selling abroad. Tax decisions such as registration and schemes stay with you and your accountant, and we implement what they advise.' },
      { question: 'Do you integrate Royal Mail and DPD with Shopify?', answer: 'Yes. We connect Royal Mail Click & Drop, DPD, Evri, Parcelforce or your third-party logistics provider through Shopify apps, set up shipping profiles and rates, and make sure tracking information reaches customers automatically. Next-day and named-day options are added where your fulfilment supports them.' },
      { question: 'Will I work with people in my time zone?', answer: 'Our team works hours that overlap the full UK business day, so meetings, approvals and urgent fixes happen during your working hours. Each client has a named project lead and a shared communication channel, and we send a written update every week.' },
      { question: 'Do you work with small UK brands or only large ones?', answer: 'Both. We work with founder-led brands launching their first Shopify store as well as established retailers moving platforms. Our service pages show starting prices so you can judge fit before calling, and our free store audit helps smaller brands decide where to spend first.' },
      { question: 'Can you run Google and Meta ads for the UK market?', answer: 'Yes. We run Meta, Google Shopping, Performance Max and search campaigns targeted at UK shoppers, with UK consent-compliant tracking. Reporting is in pounds and reconciled with your Shopify orders, so you see real UK revenue rather than only platform-reported conversions.' },
    ],
  },

  {
    slug: 'shopify-agency-usa',
    path: '/shopify-agency-usa',
    kind: 'country',
    published: true,
    wave: 1,
    areaServed: ['US'],
    primaryKeyword: 'Shopify agency USA',
    metaTitle: 'Shopify Agency USA',
    metaDescription:
      'Shopify agency for US brands: sales tax and USD setup, US payments and fulfilment, custom Shopify builds and paid media, with Eastern time overlap.',
    eyebrow: 'United States',
    h1: 'Shopify Agency for US Ecommerce Brands',
    tagline: 'Custom Shopify builds and growth for American DTC brands.',
    answer:
      'Hungers Marketing is a Shopify agency that builds and grows stores for US ecommerce brands. Our published work includes custom Shopify stores for American skincare, fashion, jewellery and mission-led brands. We handle sales tax and USD setup, US payment methods, fulfilment integrations and paid media, with working hours that overlap the US morning.',
    updatedAt: REVIEWED,
    sections: [
      {
        id: 'us-work',
        heading: 'What Shopify work have we done for US brands?',
        paragraphs: [
          'Most of our published case studies are American brands. We built a fully custom store for Clean + Kind, a US clean skincare brand; a custom Shopify skincare store for Primally Pure; a multi-category Shopify 2.0 store for Niswa Fashion; a jewellery store for Casa Ora Miami; Figma-to-Shopify builds for 4ocean and Oshuana; and a full-stack DTC build, from store to paid media and email, for Perfect White Tee in Los Angeles.',
          'That experience covers the details US stores need: large catalogues with complex navigation, subscriptions, bundles, buy-now-pay-later at checkout, and product pages built to answer the questions American shoppers ask before they buy.',
        ],
      },
      {
        id: 'sales-tax',
        heading: 'How do you handle US sales tax on Shopify?',
        paragraphs: [
          'US sales tax depends on where you have nexus, which states you are registered in, and how your products are classified. We set up Shopify Tax with your state registrations, assign product tax codes where categories are treated differently, such as clothing in some states, and make sure prices display tax-exclusive as US shoppers expect. Your accountant decides where to register; we implement it correctly in the store.',
        ],
        bullets: [
          'Shopify Tax configured for your state registrations',
          'Product tax codes for categories with special treatment',
          'Tax-exclusive USD pricing with clear checkout totals',
          'Shopify Markets for Canada and international customers',
        ],
      },
      {
        id: 'payments',
        heading: 'Which payment methods should a US store offer?',
        paragraphs: [
          'Shopify Payments with Apple Pay, Google Pay and Shop Pay covers most US buyers. PayPal and Venmo remain popular, and buy-now-pay-later options such as Afterpay, Klarna and Affirm can lift conversion on higher-priced items. Niswa Fashion, for example, runs Shop Pay and Afterpay. We set these up and test them on mobile, where most US ecommerce browsing happens.',
        ],
      },
      {
        id: 'fulfilment',
        heading: 'US shipping and fulfilment setup',
        paragraphs: [
          'We set up shipping profiles by zone and weight, free-shipping thresholds that protect your margins, and integrations with the carriers and fulfilment partners US brands use.',
        ],
        bullets: [
          'USPS, UPS and FedEx rates through Shopify Shipping or apps such as ShipStation',
          'Third-party logistics and Shopify Fulfillment Network integrations',
          'Delivery date estimates on product and cart pages',
          'Returns and exchanges apps with clear policy wording',
          'Inventory sync for brands selling on Amazon or in retail alongside Shopify',
        ],
      },
      {
        id: 'time-zones',
        heading: 'How does time-zone overlap work with a US client?',
        paragraphs: [
          'Our team in Lahore works ahead of US time, so a US client’s morning overlaps our afternoon and early evening. In practice that means calls in your morning, work progressing while you sleep, and updates waiting for you when you start the day. For Eastern time the overlap is several hours; for Pacific time we schedule calls at the start of your day.',
          'Each US client has a named lead, a shared channel in Slack or your preferred tool, and a weekly written update. Launches are scheduled outside US peak trading, and Black Friday and Cyber Monday freezes are planned well in advance.',
        ],
      },
      {
        id: 'compliance',
        heading: 'US privacy and accessibility basics',
        paragraphs: [
          'State privacy laws such as the CCPA in California give shoppers rights over their data, and accessibility claims against ecommerce sites are common in the US. We set up privacy and cookie settings, a clear privacy policy link, and build themes with accessible contrast, focus states, alt text and keyboard navigation in mind. These steps reduce risk but are not legal advice.',
        ],
      },
      {
        id: 'services',
        heading: 'Shopify services for US brands',
        paragraphs: [
          'US clients use us for custom Shopify development, Figma storefront design, migrations from WooCommerce, Magento or BigCommerce, Shopify SEO for Google US, support retainers, and Meta and Google Ads targeting American audiences. Our free store audit is the usual starting point.',
        ],
      },
      {
        id: 'cost',
        heading: 'What does a Shopify agency cost for a US brand?',
        paragraphs: [
          'We quote in US dollars for US clients after a discovery call. The main cost drivers are the number of unique templates, custom functionality, data migration, integrations and whether you need ongoing marketing. Because our delivery team is in Lahore, our rates are typically lower than US-based agencies for comparable senior work.',
          '{{OWNER_TO_SUPPLY: confirm USD pricing approach or starting prices for US clients}}',
        ],
      },
    ],
    caseStudySlugs: ['clean-kind', 'primally-pure', 'niswa-fashion', 'perfect-white-tee', 'casa-ora-miami', '4ocean'],
    serviceSlugs: [
      'shopify-store-development',
      'shopify-store-design',
      'shopify-migration',
      'shopify-seo',
      'shopify-support-maintenance',
      'performance-marketing',
    ],
    relatedPostSlugs: ['google-ads-vs-meta-ads-shopify-2026', 'shopify-app-stack-2025'],
    faqs: [
      { question: 'Do you work with US-based Shopify brands?', answer: 'Yes. Most of our published case studies are US brands, including Clean + Kind, Primally Pure, Niswa Fashion, Casa Ora Miami, 4ocean, Oshuana and Perfect White Tee. We work remotely with US clients, invoice in US dollars and schedule calls in your morning to make the most of time-zone overlap.' },
      { question: 'Can you set up US sales tax in Shopify?', answer: 'Yes. We configure Shopify Tax for the states where you are registered, assign product tax codes for categories with special treatment, and display tax-exclusive prices as US shoppers expect. Where and when to register is a decision for you and your accountant, and we implement it in the store.' },
      { question: 'What time zones do you cover for US clients?', answer: 'Our Lahore team works ahead of US time, so your morning overlaps our afternoon and evening. Eastern time clients get several hours of overlap, and Pacific time clients usually have calls at the start of their day. Work continues overnight, so updates are ready when you start.' },
      { question: 'Do you integrate US fulfilment and 3PL providers?', answer: 'Yes. We connect USPS, UPS and FedEx rates, tools such as ShipStation, third-party logistics providers and returns apps, and set up shipping profiles and free-shipping thresholds. Delivery estimates can be shown on product and cart pages so shoppers know when to expect their order.' },
      { question: 'Why hire an agency outside the US?', answer: 'You get senior Shopify development and marketing at rates usually lower than US-based agencies, with a team that has built stores for American brands. The trade-off is remote working across time zones, which we manage with a named lead, scheduled overlap hours and weekly written updates.' },
      { question: 'Can you run paid ads for the US market?', answer: 'Yes. We manage Meta, Google Shopping, Performance Max and search campaigns targeting US audiences, with Conversions API and enhanced conversions for reliable tracking. Reports are in US dollars and reconciled with Shopify orders, so you see real revenue and acquisition cost.' },
    ],
  },

  {
    slug: 'shopify-agency-uae',
    path: '/shopify-agency-uae',
    kind: 'country',
    published: false, // Wave 2 draft: needs UAE proof and owner review before publishing.
    wave: 2,
    areaServed: ['AE'],
    primaryKeyword: 'Shopify agency Dubai',
    metaTitle: 'Shopify Agency Dubai and UAE',
    metaDescription:
      'Shopify agency for Dubai and UAE brands: AED pricing, 5% VAT, cash on delivery and Tabby or Tamara, Arabic and right-to-left storefronts and GCC delivery.',
    eyebrow: 'United Arab Emirates',
    h1: 'Shopify Agency for Dubai and UAE Brands',
    tagline: 'AED, VAT, COD and Arabic-ready Shopify stores for the UAE.',
    answer:
      'Hungers Marketing is a Shopify agency serving brands in Dubai and across the UAE. We set up stores for local trading with AED pricing, 5% VAT, cash on delivery and local payment options such as Tabby and Tamara, Arabic and right-to-left storefronts, and delivery to the wider GCC, delivered remotely from Lahore with close working-hour overlap.',
    updatedAt: REVIEWED,
    sections: [
      {
        id: 'uae-setup',
        heading: 'What does a UAE Shopify store need?',
        bullets: [
          'AED pricing with VAT-inclusive display at the 5% UAE rate',
          'Cash on delivery and COD fee rules',
          'Tabby, Tamara and Apple Pay at checkout',
          'Arabic language and right-to-left layout with Shopify Markets',
          'Delivery to Saudi Arabia, Qatar, Kuwait, Bahrain and Oman with duties',
          'Integrations with UAE couriers such as Aramex',
        ],
      },
      {
        id: 'time-zones',
        heading: 'Working hours and communication',
        paragraphs: [
          'Lahore is one hour ahead of the UAE, so our working day overlaps almost completely with yours, including the Monday to Friday UAE working week.',
        ],
      },
      {
        id: 'proof',
        heading: 'UAE case studies',
        paragraphs: ['{{OWNER_TO_SUPPLY: UAE client projects and case studies with permission before this page is published}}'],
      },
    ],
    caseStudySlugs: ['niswa-fashion', 'clean-kind'],
    serviceSlugs: ['shopify-store-development', 'shopify-store-design', 'performance-marketing'],
    faqs: [
      { question: 'Can you build an Arabic Shopify store?', answer: 'Yes. Shopify Markets and a theme that supports right-to-left layouts let you run English and Arabic versions of your store. We check navigation, product pages, forms and checkout in both directions, and work with your translator so product content reads naturally rather than machine translated.' },
      { question: 'Does Shopify support cash on delivery in the UAE?', answer: 'Yes. Cash on delivery can be enabled as a manual payment method, with optional fees and rules to limit it by order value or region. Many UAE brands combine COD with card payments and buy-now-pay-later options such as Tabby or Tamara.' },
      { question: 'How is VAT handled for UAE stores?', answer: 'The UAE standard VAT rate is 5%, and prices are usually shown VAT-inclusive. We configure tax settings and invoices accordingly, while registration and filing decisions remain with you and your accountant.' },
      { question: 'Can you ship to the wider GCC from a UAE store?', answer: 'Yes. We set up Shopify Markets and shipping zones for GCC countries, with duties and import taxes where needed, and connect couriers such as Aramex so tracking is automatic for customers in each country.' },
      { question: 'What are your working hours for UAE clients?', answer: 'Our Lahore team is one hour ahead of the UAE, so our working days overlap almost completely. Calls, reviews and urgent fixes happen during your normal working hours, and each client has a named lead and weekly written update.' },
    ],
  },
];

export const MARKET_PAGES: LandingPageMeta[] = MARKET_SOURCE.map((page) => ({
  ...page,
  sections: stripSectionPlaceholders(page.sections) || [],
}));

export const getMarketPage = (slug: string) => MARKET_PAGES.find((m) => m.slug === slug);
