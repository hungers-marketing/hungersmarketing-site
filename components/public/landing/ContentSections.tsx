import ComparisonTable from '@/components/seo/ComparisonTable';
import { withoutPlaceholders } from '@/lib/placeholders';
import type { ContentSection } from '@/types';

/** Server-rendered long-form sections (H2 > H3), skipping owner placeholders. */
export default function ContentSections({ sections }: { sections?: ContentSection[] }) {
  if (!sections?.length) return null;
  return (
    <div className="space-y-12">
      {sections.map((section) => {
        const paragraphs = withoutPlaceholders(section.paragraphs);
        const bullets = withoutPlaceholders(section.bullets);
        return (
          <section key={section.id} id={section.id} className="scroll-mt-28">
            <h2 className="font-display text-2xl sm:text-3xl mb-5">{section.heading}</h2>
            {paragraphs.map((p) => (
              <p key={p} className="text-white/75 leading-relaxed text-base mb-4">{p}</p>
            ))}
            {bullets.length ? (
              <ul className="list-disc pl-5 space-y-2 text-white/75 text-base mb-4">
                {bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            ) : null}
            {section.steps?.length ? (
              <ol className="space-y-4 mb-4">
                {section.steps.map((step, i) => (
                  <li key={step.title} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <span className="font-accent text-2xl text-brand leading-none w-8 shrink-0">{i + 1}</span>
                    <div>
                      <h3 className="font-display text-base mb-1">{step.title}</h3>
                      <p className="text-white/65 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : null}
            {section.subsections?.map((sub) => (
              <div key={sub.heading} className="mb-5">
                <h3 className="font-display text-lg mb-2">{sub.heading}</h3>
                {withoutPlaceholders(sub.paragraphs).map((p) => (
                  <p key={p} className="text-white/70 leading-relaxed text-sm sm:text-base mb-2">{p}</p>
                ))}
                {withoutPlaceholders(sub.bullets).length ? (
                  <ul className="list-disc pl-5 space-y-1.5 text-white/70 text-sm">
                    {withoutPlaceholders(sub.bullets).map((b) => <li key={b}>{b}</li>)}
                  </ul>
                ) : null}
              </div>
            ))}
            {section.table ? (
              <ComparisonTable caption={section.table.caption} columns={section.table.columns} rows={section.table.rows} />
            ) : null}
          </section>
        );
      })}
    </div>
  );
}
