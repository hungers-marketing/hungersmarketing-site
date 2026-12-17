import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import TestimonialCard from '@/components/ui/TestimonialCard';
import { getPortfolioBySlug } from '@/data/portfolio';
import { CASE_STUDY_SCOPE } from '@/data/proof';
import type { PortfolioItem, TestimonialItem } from '@/types';

interface ServiceProofSectionProps {
  shortTitle: string;
  proofTitle?: string;
  caseStudySlugs?: string[];
  testimonials?: TestimonialItem[];
}

export default function ServiceProofSection({
  shortTitle,
  proofTitle,
  caseStudySlugs,
  testimonials,
}: ServiceProofSectionProps) {
  const caseStudies = (caseStudySlugs || [])
    .map((slug) => getPortfolioBySlug(slug))
    .filter((item): item is PortfolioItem => Boolean(item));

  const reviews = testimonials || [];

  if (!caseStudies.length && !reviews.length) return null;

  return (
    <section id="work" className="page-section scroll-mt-32">
      <div className="container-max">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-widest text-brand mb-3">Selected work</p>
            <h2 className="font-display text-3xl text-white sm:text-4xl">
              {proofTitle || `${shortTitle} case studies and client feedback`}
            </h2>
          </div>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-1.5 text-sm text-brand hover:text-brand-hover hover:underline"
          >
            View all case studies <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        {caseStudies.length ? (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((item) => (
              <Link
                key={item.slug}
                href={`/case-studies/${item.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121212] transition-colors hover:border-white/25 hover:bg-[#161616]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0A0A]">
                  <Image
                    src={item.image}
                    alt={`${item.title} project preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-brand mb-2">
                      {item.category}
                    </p>
                    <h3 className="font-display text-lg text-white">
                      {item.title} case study
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">
                      {CASE_STUDY_SCOPE[item.slug] || item.result}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs text-brand">
                    Read case study <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : null}

        {reviews.length ? (
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {reviews.map((testimonial, index) => (
              <TestimonialCard
                key={`${testimonial.name}-${testimonial.company ?? index}`}
                testimonial={testimonial}
                index={index}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
