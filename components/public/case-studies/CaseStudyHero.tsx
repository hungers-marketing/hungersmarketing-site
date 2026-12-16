import React from "react";
import Link from "next/link";
import { ArrowLeft, User, Tag, Calendar, Zap } from "lucide-react";
import type { PortfolioItem, BespokeCaseStudyDetails } from "@/types";

interface CaseStudyHeroProps {
  item: PortfolioItem;
  bespoke: Partial<BespokeCaseStudyDetails>;
  heroTitle: string;
  coreService: string;
  timeline: string;
  focus: string;
}

export default function CaseStudyHero({
  item,
  bespoke,
  heroTitle,
  coreService,
  timeline,
  focus,
}: CaseStudyHeroProps) {
  const stats: Array<{ label: string; value: string }> = bespoke.stats || [];

  return (
    <section className="py-12 bg-[#0A0A0A] relative overflow-hidden border-b border-white/10">
      <div className="container-max relative">
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-2 text-white/60 hover:text-brand text-xs font-semibold uppercase tracking-wider mb-6 transition-colors group">
          <ArrowLeft
            size={14}
            className="group-hover:-translate-x-1 transition-transform"
          />{" "}
          Back to Case Studies
        </Link>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-white/80 mb-5">
              <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
              {item.category}
            </div>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[0.95] text-white">
              {heroTitle}
            </h1>
            <p className="mt-6 text-white/70 text-base sm:text-lg max-w-xl leading-relaxed">
              {item.description}
            </p>

            <div className="grid grid-cols-3 gap-4 mt-8 sm:mt-12">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-white/[0.03] border border-white/5 rounded-2xl p-4 sm:p-5">
                  <div className="font-accent text-2xl sm:text-4xl text-brand leading-none mb-1.5">
                    {stat.value}
                  </div>
                  <div className="text-white/60 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8">
            <h3 className="font-display text-lg text-white mb-5 pb-3 border-b border-white/10">
              Project Details
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/60 flex items-center gap-2">
                  <User size={14} /> Client
                </span>
                <span className="text-white font-medium">{item.client}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/60 flex items-center gap-2">
                  <Tag size={14} /> Core Service
                </span>
                <span className="text-white font-medium">{coreService}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/60 flex items-center gap-2">
                  <Calendar size={14} /> Timeline
                </span>
                <span className="text-white font-medium">{timeline}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/60 flex items-center gap-2">
                  <Zap size={14} /> Core Focus
                </span>
                <span className="text-white font-medium">{focus}</span>
              </div>
            </div>
            <div className="mt-6 pt-5 border-t border-white/10">
              <div className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-3">
                Tech & Tools Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md bg-white/5 border border-white/5 text-[10px] text-white/70 font-semibold uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
