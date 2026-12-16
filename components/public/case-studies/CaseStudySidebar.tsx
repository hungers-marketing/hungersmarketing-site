import React from "react";
import Image from "next/image";
import { CircleCheck as CheckCircle2, ChartBar as BarChart3 } from "lucide-react";
import CaseStudyVideoBanner from "@/components/ui/CaseStudyVideoBanner";
import CaseStudySvgChart from "./CaseStudySvgChart";
import type { PortfolioItem, BespokeCaseStudyDetails } from "@/types";

interface CaseStudySidebarProps {
  item: PortfolioItem;
  bespoke: Partial<BespokeCaseStudyDetails>;
  imageAlt: string;
  imageCaption: string;
  imageHeading: string;
  valueTitle: string;
  valueBody: string;
}

export default function CaseStudySidebar({
  item,
  bespoke,
  imageAlt,
  imageCaption,
  imageHeading,
  valueTitle,
  valueBody,
}: CaseStudySidebarProps) {
  return (
    <div className="lg:col-span-5 space-y-8">
      <div>
        <h3 className="font-display text-lg text-white mb-3">
          {"timelinePhases" in bespoke
            ? "Build Timeline"
            : "Metric Performance Graph"}
        </h3>
        <CaseStudySvgChart bespoke={bespoke} slug={item.slug} />
      </div>

      {"proofBlocks" in bespoke && Array.isArray(bespoke.proofBlocks) && (
        <div className="grid gap-3">
          {bespoke.proofBlocks.map((block: { title: string; metric: string; definition: string }) => (
            <div
              key={block.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <div className="flex items-start justify-between gap-4 mb-3">
                <h4 className="font-display text-lg text-white leading-tight">
                  {block.title}
                </h4>
                <span className="shrink-0 rounded-full bg-brand/10 border border-brand/20 px-3 py-1 text-brand text-xs font-bold">
                  {block.metric}
                </span>
              </div>
              <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                {block.definition}
              </p>
            </div>
          ))}
        </div>
      )}

      {"channelMetrics" in bespoke && Array.isArray(bespoke.channelMetrics) && (
        <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-5">
          <h3 className="font-display text-lg text-white mb-4">
            Channel Metrics
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {bespoke.channelMetrics.map((metric: { label: string; value: string; detail: string }) => (
              <div
                key={metric.label}
                className="rounded-2xl bg-black/30 border border-white/5 p-4">
                <div className="font-accent text-2xl text-[#00E1D9] leading-none mb-2">
                  {metric.value}
                </div>
                <div className="text-white text-[11px] font-bold uppercase tracking-wider leading-tight">
                  {metric.label}
                </div>
                <p className="text-white/60 text-[11px] mt-1.5 leading-snug">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {"clientOutcomes" in bespoke && Array.isArray(bespoke.clientOutcomes) && (
        <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-5">
          <h3 className="font-display text-lg text-white mb-2">
            {bespoke.clientOutcomeTitle}
          </h3>
          <p className="text-white/60 text-xs sm:text-sm leading-relaxed mb-5">
            {bespoke.clientOutcomeIntro}
          </p>
          <div className="space-y-3">
            {bespoke.clientOutcomes.map((outcome: string) => (
              <div
                key={outcome}
                className="flex gap-3 items-start rounded-2xl border border-white/5 bg-black/30 p-4">
                <CheckCircle2
                  className="text-[#00E1D9] shrink-0 mt-0.5"
                  size={16}
                />
                <p className="text-white/70 text-xs sm:text-sm leading-relaxed">
                  {outcome}
                </p>
              </div>
            ))}
          </div>
          {bespoke.clientOutcomeQuote && (
            <div className="mt-5 rounded-2xl border border-brand/20 bg-brand/5 p-5">
              <p className="text-white/80 text-sm leading-relaxed italic">
                {bespoke.clientOutcomeQuote}
              </p>
            </div>
          )}
        </div>
      )}

      <CaseStudyVideoBanner
        title={item.title}
        image={item.image}
        video={item.video}
        alt={imageAlt}
        caption={imageCaption}
        heading={imageHeading}
      />

      {"caseImages" in bespoke && Array.isArray(bespoke.caseImages) && (
        <div className="grid sm:grid-cols-2 gap-3">
          {bespoke.caseImages.map((caseImage: { src: string; alt: string; label: string }) => (
            <div
              key={caseImage.src}
              className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 aspect-[4/3] group">
              <Image
                src={caseImage.src}
                alt={caseImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="object-cover transition-transform duration-700"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4">
                <div className="text-[10px] text-white/70 font-bold uppercase tracking-widest">
                  {caseImage.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="rounded-2xl p-5 border border-brand/20 bg-brand/5 flex gap-4 items-center">
        <BarChart3 className="text-brand shrink-0" size={28} />
        <div>
          <div className="text-white text-sm font-bold">
            {valueTitle}
          </div>
          <p className="text-white/60 text-[11px] mt-0.5">
            {valueBody}
          </p>
        </div>
      </div>
    </div>
  );
}
