import Link from 'next/link';
import { ArrowRight, ExternalLink, ShieldCheck } from 'lucide-react';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import Image from 'next/image';
import ServiceIllustration from '@/components/public/services/illustrations/ServiceIllustration';
import { SERVICE_IMAGES } from '@/data/services/images';
import { SITE_STATS } from '@/constants/stats';
import type { ServiceMeta } from '@/types';

interface ServiceHeroProps {
  service: ServiceMeta;
}

export default function ServiceHero({ service }: ServiceHeroProps) {
  const h1 = service.h1 || service.title;
  const crumbs = [
    { name: 'Services', path: '/services' },
    { name: service.shortTitle, path: `/services/${service.slug}` },
  ];

  const trustItems: string[] = [];
  if (service.showShopifyPartnerBadge) {
    trustItems.push('Shopify Partner');
  }
  trustItems.push(`${SITE_STATS.brands.display} brands worked with`);
  trustItems.push(`${SITE_STATS.retention.display} client retention`);
  if (service.showAdSpendStats) {
    trustItems.push(`${SITE_STATS.adSpend.display} ad spend managed`);
    trustItems.push(`${SITE_STATS.roas.display} average ROAS`);
  }

  return (
    <section className="page-section bg-[#0A0A0A] relative overflow-hidden">
      <div className="container-max">
        <Breadcrumbs items={crumbs} className="mb-6" />
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#121212] px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-widest text-white/75">
                {service.eyebrow}
              </span>
            </div>

            <h1 className="font-display text-4xl text-white sm:text-5xl lg:text-6xl">
              {h1}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              {service.heroPromise}
            </p>

            {service.heroProofLine ? (
              <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-[#121212] px-4 py-2.5 text-sm text-white/80">
                <span>{service.heroProofLine.text}.</span>
                <a
                  href={service.heroProofLine.href}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1 text-brand hover:text-brand-hover hover:underline"
                >
                  {service.heroProofLine.linkLabel}
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            ) : null}

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link href="/book-a-call" className="btn btn-primary">
                Book a free review <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/case-studies" className="btn btn-ghost">
                See our work
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-white/65 sm:text-sm">
              {trustItems.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2">
                  {idx === 0 && service.showShopifyPartnerBadge ? (
                    <ShieldCheck size={15} className="text-brand" aria-hidden="true" />
                  ) : idx > 0 ? (
                    <span className="text-white/30" aria-hidden="true">·</span>
                  ) : null}
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            {SERVICE_IMAGES[service.slug]?.hero ? (
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#121212]">
                <Image
                  src={SERVICE_IMAGES[service.slug].hero!.src}
                  alt={SERVICE_IMAGES[service.slug].hero!.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="rounded-2xl border border-white/10 bg-[#121212] p-3 sm:p-4">
                <ServiceIllustration slug={service.slug} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
