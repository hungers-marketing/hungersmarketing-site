import { notFound } from 'next/navigation';
import JsonLd from '@/components/seo/JsonLd';
import ServiceHero from '@/components/public/services/detail/ServiceHero';
import ServiceStickyNav from '@/components/public/services/detail/ServiceStickyNav';
import ServiceToolStrip from '@/components/public/services/detail/ServiceToolStrip';
import ServiceProblemsSection from '@/components/public/services/detail/ServiceProblemsSection';
import ServiceIncludedSection from '@/components/public/services/detail/ServiceIncludedSection';
import ServiceAiSection from '@/components/public/services/detail/ServiceAiSection';
import { SERVICE_IMAGES } from '@/data/services/images';
import ServiceProofSection from '@/components/public/services/detail/ServiceProofSection';
import ServiceProcessSection from '@/components/public/services/detail/ServiceProcessSection';
import ServiceFitSection from '@/components/public/services/detail/ServiceFitSection';
import ServicePricingSection from '@/components/public/services/detail/ServicePricingSection';
import ServiceFaqSection from '@/components/public/services/detail/ServiceFaqSection';
import ServiceFinalCta from '@/components/public/services/detail/ServiceFinalCta';
import ServiceRelatedSection from '@/components/public/services/detail/ServiceRelatedSection';
import ServiceMobileBar from '@/components/public/services/detail/ServiceMobileBar';
import { BLOG_POSTS } from '@/data/blog';
import { getServiceBySlug } from '@/data/services';
import { serviceSchema } from '@/lib/schema';

interface Props {
  slug: string;
}

export default function ServiceDetailContent({ slug }: Props) {
  const s = getServiceBySlug(slug);
  if (!s) return notFound();

  const postSlugs = s.relatedPostSlugs?.length
    ? s.relatedPostSlugs
    : BLOG_POSTS.filter((post) => post.relatedServices?.includes(s.slug)).map((p) => p.slug);

  const relatedReading = postSlugs
    .map((postSlug) => BLOG_POSTS.find((p) => p.slug === postSlug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 3)
    .map((post) => ({
      title: post.title,
      description: post.excerpt,
      href: `/blog/${post.slug}`,
    }));

  return (
    <>
      <JsonLd schema={serviceSchema(s, s.metaDescription || s.shortDesc)} />

      <ServiceHero service={s} />
      <ServiceStickyNav />
      <ServiceToolStrip
        tools={s.tools}
        label={
          s.slug === 'ecommerce-marketplace-management'
            ? 'Marketplaces and central store hub'
            : 'Platforms and tools we work with'
        }
      />
      <ServiceProblemsSection
        shortTitle={s.shortTitle}
        overviewParagraphs={s.overviewParagraphs}
        problems={s.problems}
        image={SERVICE_IMAGES[s.slug]?.problem}
      />
      <ServiceIncludedSection
        shortTitle={s.shortTitle}
        items={s.includedItems}
        images={SERVICE_IMAGES[s.slug] ? [SERVICE_IMAGES[s.slug].includedA, SERVICE_IMAGES[s.slug].includedB] : undefined}
      />
      <ServiceAiSection aiSection={s.aiSection} image={SERVICE_IMAGES[s.slug]?.ai} />
      <ServiceProofSection
        shortTitle={s.shortTitle}
        proofTitle={s.proofTitle}
        caseStudySlugs={s.caseStudySlugs}
        testimonials={s.testimonials}
      />
      <ServiceProcessSection shortTitle={s.shortTitle} steps={s.processSteps} />
      <ServiceFitSection fit={s.fit} />
      <ServicePricingSection
        showPricing={s.showPricing}
        heading={s.pricingHeading}
        note={s.pricingNote}
        packages={s.packages}
      />
      <ServiceFaqSection title={`${s.shortTitle} FAQs`} items={s.faqs} />
      <ServiceFinalCta serviceName={s.shortTitle} serviceSlug={s.slug} />
      <ServiceRelatedSection posts={relatedReading} />
      <ServiceMobileBar />
    </>
  );
}
