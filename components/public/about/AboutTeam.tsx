import Image from 'next/image';
import { Linkedin } from '@/components/shared/icons/BrandIcons';
import { aboutTeam } from '@/data/public/about';

export default function AboutTeam() {
  return (
    <section className="page-section">
      <div className="container-max">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-brand">Our team</p>
          <h2 className="font-display text-3xl text-white md:text-4xl">The people behind your store</h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {aboutTeam.map((m) => (
            <article key={m.name} className="overflow-hidden rounded-2xl border border-white/10 bg-[#121212]">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={m.img}
                  alt={`${m.name}, ${m.role} at Hungers Marketing`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg text-white">{m.name}</h3>
                    <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand">{m.role}</p>
                  </div>
                  {m.linkedin ? (
                    <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`} className="mt-1 text-white/60 hover:text-white">
                      <Linkedin size={16} />
                    </a>
                  ) : null}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{m.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
