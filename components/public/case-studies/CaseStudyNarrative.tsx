import React from "react";
import { CircleAlert as AlertCircle, CircleCheck as CheckCircle2, ShieldCheck, TrendingUp, Zap } from "lucide-react";
import type { BespokeCaseStudyDetails } from "@/types";

interface CaseStudyNarrativeProps {
  bespoke: Partial<BespokeCaseStudyDetails>;
}

export default function CaseStudyNarrative({ bespoke }: CaseStudyNarrativeProps) {
  const milestones: string[] = bespoke.milestones || [];

  return (
    <div className="lg:col-span-7 space-y-12">
      <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-6 sm:p-8">
        <h2 className="font-display text-2xl sm:text-3xl text-white mb-4 flex items-center gap-3">
          <AlertCircle className="text-brand shrink-0" size={24} /> The Challenge
        </h2>
        <p className="text-white/70 text-sm sm:text-base leading-relaxed">
          {bespoke.challenge}
        </p>
      </div>

      <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-6 sm:p-8">
        <h2 className="font-display text-2xl sm:text-3xl text-white mb-4 flex items-center gap-3">
          <CheckCircle2 className="text-[#00E1D9] shrink-0" size={24} /> Our Strategy & Execution
        </h2>
        <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-6">
          {bespoke.strategy}
        </p>

        <h3 className="font-display text-lg text-white mb-3">
          {bespoke.narrativeTitle}
        </h3>
        <p className="text-white/55 text-xs sm:text-sm leading-relaxed mb-6">
          {bespoke.narrativeBody}
        </p>

        <div className="space-y-3.5">
          <h4 className="text-white text-xs font-bold uppercase tracking-wider text-white/80">
            Key Accomplishments
          </h4>
          {milestones.map((m: string, idx: number) => (
            <div
              key={idx}
              className="flex gap-3 items-start text-xs sm:text-sm text-white/75">
              <ShieldCheck
                className="text-brand shrink-0 mt-0.5"
                size={16}
              />
              <span>{m}</span>
            </div>
          ))}
        </div>
      </div>

      {"growthStorySteps" in bespoke && Array.isArray(bespoke.growthStorySteps) && (
        <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-2xl sm:text-3xl text-white mb-3 flex items-center gap-3">
            <TrendingUp className="text-brand shrink-0" size={24} />{" "}
            {bespoke.growthStoryTitle}
          </h2>
          <p className="text-white/60 text-xs sm:text-sm leading-relaxed mb-6">
            {bespoke.growthStoryIntro}
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {bespoke.growthStorySteps.map((step: { title: string; body: string }) => (
              <div
                key={step.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="text-brand text-xs font-bold uppercase tracking-wider mb-2">
                  {step.title}
                </div>
                <p className="text-white/70 text-xs sm:text-sm leading-relaxed">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {"executionModules" in bespoke && Array.isArray(bespoke.executionModules) && (
        <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-5">
            <Zap className="text-brand shrink-0" size={24} />
            <div>
              <h2 className="font-display text-2xl sm:text-3xl text-white">
                Execution Breakdown
              </h2>
              <p className="text-white/60 text-xs sm:text-sm mt-1">
                {"executionSubtitle" in bespoke
                  ? bespoke.executionSubtitle
                  : "Every growth lever was built as part of one connected DTC operating system."}
              </p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {bespoke.executionModules.map((module: string, idx: number) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="text-brand text-xs font-bold uppercase tracking-wider mb-2">
                  Module {String(idx + 1).padStart(2, "0")}
                </div>
                <p className="text-white/70 text-xs sm:text-sm leading-relaxed">
                  {module}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
