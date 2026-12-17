import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { PortfolioItem } from '@/types';

export default function CaseStudyFeatured({ item }: { item: PortfolioItem }) {
  return (
    <Link
      href={`/case-studies/${item.slug}`}
      className="group grid overflow-hidden rounded-2xl border border-white/10 bg-[#121212] transition-colors hover:border-white/20 lg:grid-cols-12"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#0A0A0A] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
        {item.video ? (
          <video
            src={item.video}
            poster={item.image}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover"
            disablePictureInPicture
            aria-label={`${item.title} case study video preview`}
          />
        ) : (
          <Image src={item.image} alt={`${item.title} case study`} fill priority sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover object-top" />
        )}
      </div>
      <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
          Featured · {item.category}
        </p>
        <h2 className="mt-3 font-display text-3xl text-white sm:text-4xl">{item.title}</h2>
        <p className="mt-4 font-display text-2xl text-brand sm:text-3xl">{item.metric}</p>
        <p className="mt-4 line-clamp-4 text-base leading-relaxed text-white/65">{item.description}</p>
        <div className="mt-6 flex flex-wrap gap-1.5">
          {item.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-white/60">
              {tag}
            </span>
          ))}
        </div>
        <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white">
          Read the case study
          <ArrowRight size={16} className="text-brand transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
