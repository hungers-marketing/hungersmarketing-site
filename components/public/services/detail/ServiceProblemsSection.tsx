import Image from 'next/image';
import { AlertCircle } from 'lucide-react';
import type { ServiceImage } from '@/data/services/images';
import type { ServiceProblemItem } from '@/types';

interface ServiceProblemsSectionProps {
  shortTitle: string;
  overviewParagraphs: string[];
  problems: ServiceProblemItem[];
  image?: ServiceImage;
}

export default function ServiceProblemsSection({
  shortTitle,
  overviewParagraphs,
  problems,
  image,
}: ServiceProblemsSectionProps) {
  return (
    <section id="overview" className="page-section scroll-mt-32">
      <div className="container-max">
        <div className={image ? 'grid items-center gap-8 lg:grid-cols-2 lg:gap-12' : ''}>
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-widest text-brand mb-3">Overview</p>
          <h2 className="font-display text-3xl text-white sm:text-4xl">
            Why teams bring us in for {shortTitle.toLowerCase()}
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-white/75 sm:text-base">
            {overviewParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
        {image ? (
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#121212]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        ) : null}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {problems.map((problem) => (
            <div
              key={problem.title}
              className="rounded-xl border border-white/10 bg-[#121212] p-6"
            >
              <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <AlertCircle size={18} aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg text-white">{problem.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
