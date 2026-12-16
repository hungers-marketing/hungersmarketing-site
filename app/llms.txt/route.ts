import { NextResponse } from 'next/server';
import { SITE_NAME, SITE_URL, DEFAULT_DESCRIPTION } from '@/constants/seo';
import { SITE } from '@/constants/site';
import { PUBLISHED_SERVICES } from '@/data/services';
import { MARKET_PAGES } from '@/data/markets';
import { BLOG_POSTS } from '@/data/blog';
import { PORTFOLIO } from '@/data/portfolio';
import { CASE_STUDY_SCOPE } from '@/data/proof';

export const dynamic = 'force-static';
export const revalidate = 86400;

export async function GET() {
  const content = `# ${SITE_NAME}
> ${DEFAULT_DESCRIPTION}

- UK office: ${SITE.locationUK}
- Head office: ${SITE.locationPK}
- Markets served: United Kingdom, United States, United Arab Emirates
- Delivery: fully remote
- Contact: ${SITE.email}

## Services
${PUBLISHED_SERVICES.map((s) => `- [${s.title}](${SITE_URL}/services/${s.slug}): ${s.shortDesc}`).join('\n')}

## Markets
${MARKET_PAGES.filter((m) => m.published).map((m) => `- [${m.h1}](${SITE_URL}${m.path}): ${m.tagline}`).join('\n')}

## Case studies
${PORTFOLIO.map((p) => `- [${p.title}](${SITE_URL}/case-studies/${p.slug}): ${CASE_STUDY_SCOPE[p.slug] || p.category}`).join('\n')}

## Guides
${BLOG_POSTS.map((b) => `- [${b.title}](${SITE_URL}/blog/${b.slug}): ${b.excerpt}`).join('\n')}

## Company
- About and key facts: ${SITE_URL}/about
- Free Shopify store audit: ${SITE_URL}/services/shopify-audit
- Book a call: ${SITE_URL}/book-a-call
`;

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
    },
  });
}
