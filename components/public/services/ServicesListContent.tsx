import Link from 'next/link';
import { ArrowRight, Check, Cpu, ExternalLink } from 'lucide-react';
import JsonLd from '@/components/seo/JsonLd';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import TestimonialsSection from '@/components/public/sections/TestimonialsSection';
import CtaBanner from '@/components/public/sections/CtaBanner';
import ServiceIllustration from '@/components/public/services/illustrations/ServiceIllustration';
import Image from 'next/image';
import { SERVICE_IMAGES, SERVICES_OVERVIEW_IMAGES } from '@/data/services/images';
import { PUBLISHED_SERVICES } from '@/data/services';
import { buildServiceItemListSchema } from '@/lib/seo/schema';

const START_ROUTES = [
  {
    prompt: 'Launching a new store',
    detail: 'Build a fast Shopify 2.0 storefront or migrate cleanly from your old platform.',
    href: '/services/shopify-development',
    serviceName: 'Shopify Development',
  },
  {
    prompt: 'Selling on Amazon, eBay, TikTok Shop or Temu',
    detail: 'Sync stock to Shopify, optimise channel listings and run disciplined marketplace ads.',
    href: '/services/ecommerce-marketplace-management',
    serviceName: 'Ecommerce & Marketplace Management',
  },
  {
    prompt: 'Need more sales from ads and search',
    detail: 'Combine Meta, Google and TikTok ads with technical SEO, Klaviyo flows and clean tracking.',
    href: '/services/performance-marketing',
    serviceName: 'Performance Marketing & SEO',
  },
  {
    prompt: 'Building an app or platform',
    detail: 'Ship a React Native mobile app, multi-tenant SaaS platform or custom Shopify app.',
    href: '/services/app-development',
    serviceName: 'App Development',
  },
] as const;

export default function ServicesListContent() {
  return (
    <>
      <JsonLd schema={buildServiceItemListSchema(PUBLISHED_SERVICES)} />

      {/* 1. Short hero */}
      <section className="page-section bg-[#0A0A0A]">
        <div className="container-max">
          <Breadcrumbs items={[{ name: 'Services', path: '/services' }]} className="mb-6" />
          <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#121212] px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-widest text-white/75">Services</span>
            </div>
            <h1 className="font-display text-4xl text-white sm:text-5xl lg:text-6xl">
              Six services, one team, from store to sales
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
              Shopify development, marketplace management, UI/UX and brand design, performance marketing, custom web builds and app engineering for UK, US and UAE brands.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link href="/book-a-call" className="btn btn-primary">
                Book a free review <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/case-studies" className="btn btn-ghost">
                See our work
              </Link>
            </div>
          </div>
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#121212]">
            <Image
              src={SERVICES_OVERVIEW_IMAGES.hero.src}
              alt={SERVICES_OVERVIEW_IMAGES.hero.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          </div>
        </div>
      </section>

      {/* 2. Bento grid of the 6 services */}
      <section className="page-section">
        <div className="container-max">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
            {PUBLISHED_SERVICES.map((service, index) => {
              const isLarge = index < 2;
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className={`group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121212] p-6 transition-colors hover:border-white/25 hover:bg-[#161616] ${
                    isLarge ? 'lg:col-span-6' : 'lg:col-span-3'
                  }`}
                >
                  <div>
                    {SERVICE_IMAGES[service.slug]?.hero ? (
                      <div
                        className={`relative mb-5 w-full overflow-hidden rounded-xl border border-white/10 bg-[#0A0A0A] ${
                          isLarge ? 'aspect-[16/9]' : 'aspect-[4/3]'
                        }`}
                      >
                        <Image
                          src={SERVICE_IMAGES[service.slug].hero!.src}
                          alt={SERVICE_IMAGES[service.slug].hero!.alt}
                          fill
                          sizes={isLarge ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, 25vw'}
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                    ) : (
                      <div
                        className={`mb-5 overflow-hidden rounded-xl border border-white/10 bg-[#0A0A0A] p-2.5 ${
                          isLarge ? 'max-h-56' : 'max-h-44'
                        }`}
                      >
                        <ServiceIllustration
                          slug={service.slug}
                          className={`w-full object-contain ${isLarge ? 'max-h-48' : 'max-h-36'}`}
                        />
                      </div>
                    )}

                    <p className="text-[11px] uppercase tracking-widest text-brand mb-2">
                      {service.eyebrow}
                    </p>
                    <h2 className="font-display text-2xl text-white">
                      {service.shortTitle}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-white/75">
                      {service.tagline}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {service.overviewBullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 text-xs leading-relaxed text-white/65 sm:text-sm">
                          <Check size={14} className="mt-0.5 shrink-0 text-brand" strokeWidth={2.5} aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm text-brand">
                    <span>Explore</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Not sure where to start? */}
      <section className="page-section">
        <div className="container-max">
          <div className="max-w-2xl mb-7">
            <p className="text-xs uppercase tracking-widest text-brand mb-3">Quick guide</p>
            <h2 className="font-display text-3xl text-white sm:text-4xl">
              Not sure where to start?
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {START_ROUTES.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#121212] p-5 transition-colors hover:border-brand/40 hover:bg-[#161616]"
              >
                <div>
                  <h3 className="font-display text-lg text-white">{route.prompt}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/65 sm:text-sm">
                    {route.detail}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs text-brand sm:text-sm">
                  <span>{route.serviceName}</span>
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. AI in every service strip */}
      <section className="page-section">
        <div className="container-max">
          <div className="rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-brand">
                  <Cpu size={14} aria-hidden="true" />
                  <span>Practical AI</span>
                </div>
                <h2 className="font-display text-2xl text-white sm:text-3xl">
                  AI in every service
                </h2>
              </div>
              <a
                href="https://hungersgrowth.com"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1.5 text-xs text-brand hover:text-brand-hover hover:underline sm:text-sm"
              >
                <span>Built by the team behind HungersGrowth</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>

            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {PUBLISHED_SERVICES.map((service) => (
                <div
                  key={service.slug}
                  className="rounded-xl border border-white/10 bg-[#161616] p-4"
                >
                  <p className="text-sm text-white">{service.shortTitle}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                    {service.aiOneLiner}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team photo */}
      <section className="page-section">
        <div className="container-max">
          <div className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#121212]">
            <Image
              src={SERVICES_OVERVIEW_IMAGES.team.src}
              alt={SERVICES_OVERVIEW_IMAGES.team.alt}
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" aria-hidden="true" />
            <p className="absolute bottom-5 left-5 right-5 max-w-xl text-base text-white sm:bottom-8 sm:left-8 sm:text-xl">
              One team for your store, your channels and your growth, from Wolverhampton and Lahore.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Testimonials + Final CTA */}
      <TestimonialsSection />
      <CtaBanner />
    </>
  );
}
