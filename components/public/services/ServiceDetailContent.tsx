import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { ServiceIcon } from '@/components/shared/icons/ServiceIcon';
import JsonLd from '@/components/seo/JsonLd';
import RelatedLinks from '@/components/common/RelatedLinks';
import SectionHeader from '@/components/ui/SectionHeader';
import ServiceCard from '@/components/ui/ServiceCard';
import CtaBanner from '@/components/public/sections/CtaBanner';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import AnswerBlock from '@/components/seo/AnswerBlock';
import FaqSection from '@/components/seo/FaqSection';
import ContentSections from '@/components/public/landing/ContentSections';
import PageMetaBar from '@/components/public/landing/PageMetaBar';
import CaseStudyLinks from '@/components/public/landing/CaseStudyLinks';
import { BLOG_POSTS } from '@/data/blog';
import { MARKET_PAGES } from '@/data/markets';
import { getServiceBySlug, getRelatedServices, getPublishedServiceBySlug } from '@/data/services';
import { serviceSchema } from '@/lib/schema';
import { isOwnerPlaceholder } from '@/lib/placeholders';
import { serviceH1, PRICING_FINAL_NOTE } from '@/data/public/service-detail';

interface Props {
  slug: string;
}

export default function ServiceDetailContent({ slug }: Props) {
  const s = getServiceBySlug(slug);
  if (!s) return notFound();
  const related = getRelatedServices(s.slug, 3);
  const h1 = s.h1 || serviceH1[s.slug] || s.title;
  const parent = s.parent ? getPublishedServiceBySlug(s.parent) : undefined;

  const postSlugs = s.relatedPostSlugs?.length
    ? s.relatedPostSlugs
    : BLOG_POSTS.filter((post) => post.relatedServices?.includes(s.slug)).map((p) => p.slug);
  const relatedReading = postSlugs
    .map((postSlug) => BLOG_POSTS.find((p) => p.slug === postSlug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 3)
    .map((post) => ({ title: post.title, description: post.excerpt, href: `/blog/${post.slug}` }));

  const markets = MARKET_PAGES.filter((m) => m.published && (s.marketPaths || []).includes(m.path)).map((m) => ({
    title: m.h1,
    description: m.tagline,
    href: m.path,
  }));

  const childServices = getRelatedServices(s.slug, 20).filter((r) => r.parent === s.slug);
  const audit = s.slug === 'shopify-audit' ? undefined : getPublishedServiceBySlug('shopify-audit');

  const crumbs = [
    { name: 'Services', path: '/services' },
    ...(parent ? [{ name: parent.title, path: `/services/${parent.slug}` }] : []),
    { name: s.title, path: `/services/${s.slug}` },
  ];

  return (
    <>
      <JsonLd schema={serviceSchema(s, s.metaDescription || s.shortDesc)} />
      <section className="py-12 bg-[#0A0A0A] relative overflow-hidden">
        <div className="container-max relative">
          <Breadcrumbs items={crumbs} className="mb-6" />
          <div className="grid lg:grid-cols-3 gap-10 items-end">
            <div className="lg:col-span-2">
              <div className="w-14 h-14 rounded-2xl bg-brand flex items-center justify-center mb-5 shadow-lg shadow-brand/30">
                <ServiceIcon name={s.icon} size={26} className="text-white" aria-hidden="true" />
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.95]">{h1}</h1>
              <p className="mt-5 text-brand text-lg font-display">{s.tagline}</p>
              <PageMetaBar updatedAt={s.updatedAt || '2026-11-05'} />
            </div>
            <div className="flex lg:justify-end">
              <Link href={audit ? '/services/shopify-audit' : '/get-a-quote'} className="btn btn-primary">
                {audit ? 'Get a free store audit' : 'Request your audit'} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="container-max max-w-4xl">
          {s.answer ? <AnswerBlock summary={s.answer} label={`What is ${s.title}?`} /> : null}
          {!isOwnerPlaceholder(s.intro) ? (
            <p className="text-white/75 leading-relaxed text-base sm:text-lg">{s.intro}</p>
          ) : null}
        </div>
      </section>

      <section className="py-10">
        <div className="container-max">
          <SectionHeader eyebrow="What's included" title="What our" highlight={`${s.shortTitle} service covers`} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {s.benefits.map((b) => (
              <div key={b.title} className="surface-card p-7 rounded-2xl">
                <ServiceIcon name={b.icon} size={22} className="text-brand mb-4" aria-hidden="true" />
                <h3 className="font-display text-lg mb-2">{b.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="container-max">
          <SectionHeader eyebrow="Process" title="How we deliver" highlight={s.shortTitle} />
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {s.approach.map((a) => (
              <li key={a.step} className="surface-card p-6 rounded-2xl">
                <div className="font-accent text-3xl text-brand leading-none mb-3">{a.step}</div>
                <h3 className="font-display text-base mb-2">{a.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{a.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-10">
        <div className="container-max max-w-4xl">
          <ContentSections sections={s.sections} />
        </div>
      </section>

      <section className="py-10">
        <div className="container-max grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl mb-5">Deliverables</h2>
            <ul className="space-y-3">
              {s.includes.map((i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-brand flex items-center justify-center flex-shrink-0"><Check size={11} className="text-white" strokeWidth={3} aria-hidden="true" /></span>
                  <span className="text-white/75 text-sm">{i}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="surface-card rounded-2xl p-7">
            <h2 className="text-[11px] uppercase tracking-widest text-brand mb-3 font-semibold">Tools and stack</h2>
            <div className="flex flex-wrap gap-2">
              {s.tools.map((t) => (<span key={t} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-white/80">{t}</span>))}
            </div>
          </div>
        </div>
      </section>

      {s.packages.length ? (
        <section className="py-12">
          <div className="container-max">
            <SectionHeader eyebrow="Pricing" title={s.pricingHeading || `${s.shortTitle} Pricing`} highlight="" />
            <div className="grid md:grid-cols-3 gap-5 items-stretch">
              {s.packages.map((p) => (
                <div key={p.name} className={`rounded-2xl p-7 h-full flex flex-col ${p.highlighted ? 'bg-gradient-to-br from-brand to-brand text-white shadow-2xl shadow-brand/30' : 'surface-card'}`}>
                  <h3 className="font-display text-xl mb-1">{p.name}</h3>
                  <div className={`text-sm mb-5 ${p.highlighted ? 'text-white/85' : 'text-white/55'}`}>{p.description}</div>
                  <div className="font-accent text-3xl sm:text-4xl leading-tight mb-5">{p.gbpPrice || p.price}</div>
                  <ul className="space-y-2.5 mb-7 flex-1">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <Check size={14} className={`mt-0.5 flex-shrink-0 ${p.highlighted ? 'text-white' : 'text-brand'}`} strokeWidth={3} aria-hidden="true" />
                        <span className={p.highlighted ? 'text-white/90' : 'text-white/75'}>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/get-a-quote" className={`btn w-full justify-center ${p.highlighted ? 'btn-dark' : 'btn-primary'}`}>{p.cta || 'Get a Quote'} <ArrowRight size={14} aria-hidden="true" /></Link>
                </div>
              ))}
            </div>
            <div className="mt-8 space-y-3 text-center text-sm leading-relaxed text-white/60 max-w-4xl mx-auto">
              {s.pricingNote ? <p>{s.pricingNote}</p> : null}
              <p>{PRICING_FINAL_NOTE}</p>
            </div>
          </div>
        </section>
      ) : null}

      <CaseStudyLinks slugs={s.caseStudySlugs} title={`${s.shortTitle} case studies`} />

      <FaqSection items={s.faqs} title={`${s.title} FAQs`} subtitle="Straight answers to the questions clients ask us most." />

      {childServices.length ? (
        <RelatedLinks
          eyebrow="Channels"
          title={`Specialist ${s.shortTitle.toLowerCase()} services`}
          items={childServices.map((c) => ({ title: c.title, description: c.shortDesc, href: `/services/${c.slug}` }))}
        />
      ) : null}
      <RelatedLinks eyebrow="Related reading" title={`Guides related to ${s.shortTitle}`} items={relatedReading} />
      <RelatedLinks eyebrow="Markets" title="Where we deliver this service" items={markets} />

      <section className="py-12">
        <div className="container-max">
          <SectionHeader eyebrow="Related" title="Related" highlight="services" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {related.map((r, i) => (<ServiceCard key={r.slug} service={r} index={i} />))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
