import SectionHeader from '@/components/ui/SectionHeader';
import { PROCESS } from '@/constants/stats';

export default function ProcessSection() {
  return (
    <section className="border-t border-white/10 py-16 md:py-24">
      <div className="container-max">
        <SectionHeader
          eyebrow="Process"
          title="How a project"
          highlight="runs"
          subtitle="Five clear stages from initial store audit to ongoing reporting."
        />

        <ol className="relative grid gap-4 md:grid-cols-5">
          {PROCESS.map((step) => (
            <li
              key={step.step}
              className="rounded-xl border border-white/10 bg-[#121212] p-5"
            >
              <div className="font-accent text-xs font-bold uppercase tracking-wider text-brand">
                Step {step.step}
              </div>
              <h3 className="mt-2 font-display text-lg font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                {step.desc}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
