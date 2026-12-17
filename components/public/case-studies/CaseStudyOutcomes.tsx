import Image from "next/image";
import { Check } from "lucide-react";
import type { BespokeCaseStudyDetails } from "@/types";
import CaseStudyRow from "./CaseStudyRow";

export default function CaseStudyOutcomes({ bespoke }: { bespoke: Partial<BespokeCaseStudyDetails> }) {
  const metrics = bespoke.channelMetrics ?? [];
  const proofs = bespoke.proofBlocks ?? [];
  const outcomes = bespoke.clientOutcomes ?? [];
  const images = bespoke.caseImages ?? [];

  return (
    <section className="bg-[#0A0A0A] pb-12">
      <div className="container-max">
        {(metrics.length > 0 || proofs.length > 0) && (
          <CaseStudyRow title="Key numbers">
            <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
              {proofs.map((b) => (
                <div key={b.title} className="bg-[#121212] p-5">
                  <div className="font-display text-2xl text-brand">{b.metric}</div>
                  <div className="mt-2 text-sm text-white">{b.title}</div>
                  <p className="mt-1 text-xs leading-relaxed text-white/55">{b.definition}</p>
                </div>
              ))}
              {metrics.map((m) => (
                <div key={m.label} className="bg-[#121212] p-5">
                  <div className="font-display text-2xl text-brand">{m.value}</div>
                  <div className="mt-2 text-sm text-white">{m.label}</div>
                  <p className="mt-1 text-xs leading-relaxed text-white/55">{m.detail}</p>
                </div>
              ))}
            </div>
          </CaseStudyRow>
        )}

        {outcomes.length > 0 && (
          <CaseStudyRow title={bespoke.clientOutcomeTitle || "The outcome"} intro={bespoke.clientOutcomeIntro}>
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {outcomes.map((o) => (
                <li key={o} className="flex items-start gap-3 text-sm leading-relaxed text-white/75">
                  <Check size={16} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
            {bespoke.clientOutcomeQuote && (
              <blockquote className="mt-10 border-l-2 border-brand pl-5 text-lg leading-relaxed text-white/85">
                {bespoke.clientOutcomeQuote}
              </blockquote>
            )}
          </CaseStudyRow>
        )}

        {images.length > 0 && (
          <CaseStudyRow title="Screens">
            <div className="grid gap-4 sm:grid-cols-2">
              {images.map((img) => (
                <figure key={img.src}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#121212]">
                    <Image src={img.src} alt={img.alt} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover object-top" />
                  </div>
                  <figcaption className="mt-2 text-xs text-white/55">{img.label}</figcaption>
                </figure>
              ))}
            </div>
          </CaseStudyRow>
        )}
      </div>
    </section>
  );
}
