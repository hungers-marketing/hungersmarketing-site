import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { PortfolioItem } from "@/types";

interface CaseStudyHeroProps {
  item: PortfolioItem;
  heroTitle: string;
  coreService: string;
  timeline: string;
  focus: string;
  imageAlt: string;
}

export default function CaseStudyHero({ item, heroTitle, coreService, timeline, focus, imageAlt }: CaseStudyHeroProps) {
  const details = [
    { label: "Client", value: item.client },
    { label: "Service", value: coreService },
    { label: "Timeline", value: timeline },
    { label: "Focus", value: focus },
  ];

  return (
    <section className="bg-[#0A0A0A] pb-12 pt-10">
      <div className="container-max">
        <Link
          href="/case-studies"
          className="group mb-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/60 transition-colors hover:text-brand"
        >
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" aria-hidden="true" />
          Back to case studies
        </Link>

        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">{item.category}</p>
        <h1 className="mt-3 max-w-4xl font-display text-3xl text-white sm:text-4xl lg:text-5xl">{heroTitle}</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">{item.description}</p>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-6 lg:grid-cols-4">
          {details.map((d) => (
            <div key={d.label}>
              <dt className="text-xs text-white/50">{d.label}</dt>
              <dd className="mt-1 text-sm text-white">{d.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-white/60">
              {tag}
            </span>
          ))}
        </div>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-[#121212]">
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
              aria-label={`${item.title} case study video`}
            />
          ) : (
            <Image src={item.image} alt={imageAlt} fill priority sizes="100vw" className="object-cover object-top" />
          )}
        </div>
      </div>
    </section>
  );
}
