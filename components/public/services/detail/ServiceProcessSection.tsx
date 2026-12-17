import type { ServiceProcessStep } from '@/types';

interface ServiceProcessSectionProps {
  shortTitle: string;
  steps: ServiceProcessStep[];
}

export default function ServiceProcessSection({
  shortTitle,
  steps,
}: ServiceProcessSectionProps) {
  if (!steps.length) return null;

  return (
    <section id="process" className="page-section scroll-mt-32">
      <div className="container-max">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-widest text-brand mb-3">Process</p>
          <h2 className="font-display text-3xl text-white sm:text-4xl">
            How we deliver {shortTitle}
          </h2>
        </div>

        <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {steps.map((item) => (
            <li
              key={item.step}
              className="flex flex-col rounded-2xl border border-white/10 bg-[#121212] p-5"
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-accent text-2xl text-brand">{item.step}</span>
                <span className="rounded-full border border-white/10 bg-[#161616] px-2.5 py-1 text-[11px] text-white/70">
                  {item.timeframe}
                </span>
              </div>
              <h3 className="font-display text-base text-white">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/65 sm:text-sm">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
