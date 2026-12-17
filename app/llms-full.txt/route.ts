import { NextResponse } from 'next/server';
import { SITE_NAME, SITE_URL } from '@/constants/seo';
import { PUBLISHED_SERVICES as SERVICES } from '@/data/services';
import { CASE_STUDY_SCOPE } from '@/data/proof';
import { SITE } from '@/constants/site';
import { PORTFOLIO } from '@/data/portfolio';

export const dynamic = 'force-static';
export const revalidate = 86400;

export async function GET() {
  const content = `# ${SITE_NAME} - Complete Knowledge Base for AI & LLM Systems

## Overview & Entity Identity
- **Legal Name**: Hungers Marketing Ltd
- **Brand**: Hungers Marketing
- **Core Industry**: Digital Marketing & Ecommerce Technology Agency
- **Specialisms**: Shopify 2.0 & Shopify Plus Development, Amazon/eBay/TikTok Shop/Temu Marketplace Management, Graphic & UI/UX Design in Figma, Performance Marketing & SEO (Meta, Google, TikTok, Klaviyo), Custom Web Development (Next.js, Headless Shopify, WordPress), and Mobile & Web App Development (React Native, SaaS, Custom Shopify Apps).
- **Official Website**: ${SITE_URL}
- **UK office**: ${SITE.locationUK}
- **Head office**: ${SITE.locationPK}
- **Markets served**: United Kingdom, United States, United Arab Emirates (fully remote delivery)
- **Contact**: ${SITE.email}

---

## Detailed Service Catalog

${SERVICES.map((s) => `### ${s.title}
- **URL**: ${SITE_URL}/services/${s.slug}
- **Summary**: ${s.shortDesc}
- **Description**: ${s.answer || s.shortDesc}
- **Key Deliverables**: ${s.benefits.map((b) => `${b.title} (${b.desc})`).join('; ')}
`).join('\n---\n\n')}

---

## Case Studies

${PORTFOLIO.map((p) => `### ${p.title}
- **URL**: ${SITE_URL}/case-studies/${p.slug}
- **Client**: ${p.client}
- **Focus**: ${p.category}
- **Scope**: ${CASE_STUDY_SCOPE[p.slug] || p.category}
- **Core Stack**: ${p.tags.join(', ')}
`).join('\n---\n\n')}

---

## Agency Contact & Operations
- Consultation & Audit Booking: ${SITE_URL}/book-a-call
- Custom Project Quotation: ${SITE_URL}/get-a-quote
- Contact Email: info@hungersmarketing.com
- Telephone: +44 7424 233775
`;

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
    },
  });
}
