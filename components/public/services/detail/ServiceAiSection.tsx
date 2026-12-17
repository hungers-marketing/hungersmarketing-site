import Image from 'next/image';
import { Cpu, ExternalLink } from 'lucide-react';
import type { ServiceImage } from '@/data/services/images';
import type { ServiceAiSection as ServiceAiSectionData } from '@/types';

interface ServiceAiSectionProps {
  aiSection: ServiceAiSectionData;
  image?: ServiceImage;
}

export default function ServiceAiSection({ aiSection, image }: ServiceAiSectionProps) {
  return (
    <section id="ai" className="page-section scroll-mt-32">
      <div className="container-max">
        <div className="rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-8 lg:p-10">
          <div className={image ? 'grid items-center gap-8 lg:grid-cols-2 lg:gap-10' : ''}>
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-brand">
              <Cpu size={14} aria-hidden="true" />
              <span>AI-powered workflows</span>
            </div>
            <h2 className="font-display text-3xl text-white sm:text-4xl">
              {aiSection.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
              {aiSection.intro}
            </p>
            {aiSection.proofNote ? (
              <p className="mt-3 rounded-xl border border-brand/25 bg-brand/5 px-4 py-3 text-sm leading-relaxed text-white/85">
                {aiSection.proofNote}
              </p>
            ) : null}
          </div>
          {image ? (
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0A0A0A]">
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
            </div>
          ) : null}
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {aiSection.items.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-white/10 bg-[#161616] p-5"
              >
                <h3 className="font-display text-base text-white sm:text-lg">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0A0A0A] px-4 py-3.5 text-sm text-white/70">
            <span>Built by the team behind HungersGrowth</span>
            <a
              href="https://hungersgrowth.com"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1.5 text-brand hover:text-brand-hover hover:underline"
            >
              <span>hungersgrowth.com</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
