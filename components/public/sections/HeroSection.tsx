import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { EXPERIENCE, STATS } from '@/constants/stats';

const HERO_FRAMES = [
  {
    domain: 'niswafashion.com',
    src: '/images/portfolio/niswa-fashion-homepage.webp',
    alt: 'Niswa Fashion custom Shopify 2.0 storefront homepage',
  },
  {
    domain: 'primallypure.com',
    src: '/images/portfolio/primally-pure.jpg',
    alt: 'Primally Pure custom Shopify skincare storefront',
  },
  {
    domain: '4ocean.com',
    src: '/images/portfolio/4ocean.jpg',
    alt: '4ocean Shopify storefront built from Figma',
  },
] as const;

function BrowserBar({ domain }: { domain: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-white/10 bg-[#161616] px-3.5 py-2">
      <span className="flex gap-1.5" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
      </span>
      <span className="truncate text-[11px] text-white/60">{domain}</span>
    </div>
  );
}

export default function HeroSection() {
  const [primaryFrame, secondFrame, thirdFrame] = HERO_FRAMES;

  return (
    <section className="border-b border-white/10 bg-[#0A0A0A] pb-16 pt-28 md:pb-24 md:pt-32">
      <div className="container-max grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-brand">
            Shopify Partner · UK, US &amp; UAE
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl leading-[1.06]">
            Shopify stores and paid media that grow ecommerce brands
          </h1>
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-white/70 sm:text-lg">
            We design, build and market Shopify stores from our UK office in Wolverhampton and delivery team in Lahore.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link href="/book-a-call" className="btn btn-primary">
              Book a free store review <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/case-studies" className="btn btn-ghost">
              See our work
            </Link>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6">
            <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="font-accent text-2xl font-bold leading-none text-white sm:text-3xl">
                    {stat.prefix ?? ''}
                    {stat.value}
                    {stat.suffix ?? ''}
                  </div>
                  <div className="mt-1.5 text-xs text-white/60">{stat.label}</div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-white/60">
              {EXPERIENCE} · Founded 2022 · Shopify Partner
            </p>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#121212]">
              <BrowserBar domain={primaryFrame.domain} />
              <div className="relative aspect-[16/10] w-full bg-[#0A0A0A]">
                <Image
                  src={primaryFrame.src}
                  alt={primaryFrame.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="mt-4 hidden grid-cols-2 gap-4 sm:grid">
              {[secondFrame, thirdFrame].map((frame) => (
                <div
                  key={frame.domain}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#121212]"
                >
                  <BrowserBar domain={frame.domain} />
                  <div className="relative aspect-[16/10] w-full bg-[#0A0A0A]">
                    <Image
                      src={frame.src}
                      alt={frame.alt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
