import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import JsonLd from '@/components/seo/JsonLd';
import RelatedLinks from '@/components/common/RelatedLinks';
import ServiceCard from '@/components/ui/ServiceCard';
import SectionHeader from '@/components/ui/SectionHeader';
import CtaBanner from '@/components/public/sections/CtaBanner';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import AnswerBlock from '@/components/seo/AnswerBlock';
import FaqSection from '@/components/seo/FaqSection';
import ContentSections from '@/components/public/landing/ContentSections';
import PageMetaBar from '@/components/public/landing/PageMetaBar';
import CaseStudyLinks from '@/components/public/landing/CaseStudyLinks';
import { BLOG_POSTS } from '@/data/blog';
import { getPublishedServiceBySlug } from '@/data/services';
import { buildMarketServiceSchema } from '@/lib/seo/schema';
import type { LandingPageMeta, ServiceMeta } from '@/types';

/** Server-rendered country / industry landing page. */
export default function LandingPageContent({ page }: { page: LandingPageMeta }) {
  const services = page.serviceSlugs
    .map((slug) => getPublishedServiceBySlug(slug))
    .filter((s): s is ServiceMeta => Boolean(s));
  const posts = (page.relatedPostSlugs || [])
    .map((slug) => BLOG_POSTS.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((p) => ({ title: p.title, description: p.excerpt, href: `/blog/${p.slug}` }));
  const crumbs = [
    ...(page.breadcrumbParent ? [page.breadcrumbParent] : []),
    { name: page.eyebrow, path: page.path },
  ];

  return (
    <>
      <JsonLd schema={buildMarketServiceSchema(page)} />
      <section className="py-12 bg-[#0A0A0A] relative overflow-hidden">
        <div className="container-max relative">
          <Breadcrumbs items={crumbs} className="mb-6" />
          <div className="inline-block px-3 py-1 rounded-full surface-card text-[11px] uppercase tracking-widest mb-5">{page.eyebrow}</div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.98] max-w-4xl">{page.h1}</h1>
          <p className="mt-5 text-brand text-lg font-display max-w-3xl">{page.tagline}</p>
          <PageMetaBar updatedAt={page.updatedAt} />
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/services/shopify-audit" className="btn btn-primary">Get a free store audit <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link href="/book-a-call" className="btn btn-ghost">Book a strategy call</Link>
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="container-max max-w-4xl">
          <AnswerBlock summary={page.answer} label="In short" />
          <div className="mt-10">
            <ContentSections sections={page.sections} />
          </div>
        </div>
      </section>

      {services.length ? (
        <section className="py-12">
          <div className="container-max">
            <SectionHeader eyebrow="Services" title="Services for" highlight={page.eyebrow} />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {services.map((s, i) => (<ServiceCard key={s.slug} service={s} index={i} />))}
            </div>
          </div>
        </section>
      ) : null}

      <CaseStudyLinks slugs={page.caseStudySlugs} />
      <FaqSection items={page.faqs} title={`${page.primaryKeyword.replace(/^\w/, (c) => c.toUpperCase())} FAQs`} subtitle="Answers to the questions brands ask before working with us." />
      <RelatedLinks eyebrow="Guides" title="Related reading" items={posts} />
      <CtaBanner />
    </>
  );
}
