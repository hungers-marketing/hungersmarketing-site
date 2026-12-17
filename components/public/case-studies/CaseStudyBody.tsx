import { Check } from "lucide-react";
import type { BespokeCaseStudyDetails } from "@/types";
import CaseStudyRow, { Paragraphs, splitTitle } from "./CaseStudyRow";
import CaseStudySvgChart from "./CaseStudySvgChart";

type Bespoke = Partial<BespokeCaseStudyDetails>;

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
      {items.map((m) => (
        <li key={m} className="flex items-start gap-3 text-sm leading-relaxed text-white/75">
          <Check size={16} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
          <span>{m}</span>
        </li>
      ))}
    </ul>
  );
}

export default function CaseStudyBody({ bespoke, slug }: { bespoke: Bespoke; slug: string }) {
  const phases = bespoke.timelinePhases ?? [];
  const steps = bespoke.growthStorySteps ?? [];
  const modules = bespoke.executionModules ?? [];

  return (
    <section className="bg-[#0A0A0A]">
      <div className="container-max">
        {bespoke.stats && bespoke.stats.length > 0 && (
          <dl className="grid grid-cols-1 border-y border-white/10 sm:grid-cols-3">
            {bespoke.stats.map((s, i) => (
              <div key={s.label} className={`px-4 py-8 text-center ${i > 0 ? "border-t border-white/10 sm:border-l sm:border-t-0" : ""}`}>
                <dd className="font-display text-3xl text-white sm:text-4xl">{s.value}</dd>
                <dt className="mt-1 text-sm text-white/55">{s.label}</dt>
              </div>
            ))}
          </dl>
        )}

        {bespoke.challenge && (
          <CaseStudyRow title="The challenge">
            <Paragraphs text={bespoke.challenge} />
          </CaseStudyRow>
        )}

        {bespoke.strategy && (
          <CaseStudyRow title="Our approach">
            <Paragraphs text={bespoke.strategy} />
            {bespoke.narrativeTitle && (
              <div className="mt-8 border-l-2 border-brand pl-5">
                <h3 className="text-lg text-white">{bespoke.narrativeTitle}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{bespoke.narrativeBody}</p>
              </div>
            )}
          </CaseStudyRow>
        )}

        {bespoke.milestones && bespoke.milestones.length > 0 && (
          <CaseStudyRow title="What we delivered">
            <CheckList items={bespoke.milestones} />
          </CaseStudyRow>
        )}

        {phases.length > 0 ? (
          <CaseStudyRow title="How it was delivered" intro={bespoke.timeline}>
            <ol>
              {phases.map((p, i) => (
                <li key={p.phase} className="grid gap-1 border-b border-white/10 py-4 first:pt-0 last:border-0 sm:grid-cols-12 sm:gap-6">
                  <span className="text-xs font-semibold text-brand sm:col-span-2">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-sm text-white sm:col-span-4">{p.phase}</span>
                  <span className="text-sm leading-relaxed text-white/60 sm:col-span-6">{p.deliverable}</span>
                </li>
              ))}
            </ol>
          </CaseStudyRow>
        ) : (
          bespoke.chartValues && bespoke.chartValues.length > 0 && (
            <CaseStudyRow title={bespoke.chartTitle || "Results"}>
              <CaseStudySvgChart bespoke={bespoke} slug={slug} />
            </CaseStudyRow>
          )
        )}

        {steps.length > 0 && (
          <CaseStudyRow title={bespoke.growthStoryTitle || "The growth story"} intro={bespoke.growthStoryIntro}>
            <div className="grid gap-x-8 sm:grid-cols-2">
              {steps.map((s) => (
                <div key={s.title} className="border-t border-white/10 py-5">
                  <h3 className="text-base text-white">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{s.body}</p>
                </div>
              ))}
            </div>
          </CaseStudyRow>
        )}

        {modules.length > 0 && (
          <CaseStudyRow title="Execution breakdown" intro={bespoke.executionSubtitle}>
            <div className="grid gap-x-8 sm:grid-cols-2">
              {modules.map((m) => {
                const { title, body } = splitTitle(m);
                return (
                  <div key={m} className="border-t border-white/10 py-5">
                    {title && <h3 className="text-base text-white">{title}</h3>}
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{body}</p>
                  </div>
                );
              })}
            </div>
          </CaseStudyRow>
        )}
      </div>
    </section>
  );
}
