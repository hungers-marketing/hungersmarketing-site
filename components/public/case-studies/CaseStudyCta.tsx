import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface CaseStudyCtaProps {
  ctaLabel: string;
  ctaHeading: string;
  ctaSubheading: string;
  storeLink?: string;
}

export default function CaseStudyCta({
  ctaLabel,
  ctaHeading,
  ctaSubheading,
  storeLink,
}: CaseStudyCtaProps) {
  return (
    <section className="py-12 border-t border-white/10 bg-[#0A0A0A]">
      <div className="container-max text-center">
        <div className="inline-block px-3 py-1 rounded-full surface-card text-[10px] uppercase tracking-widest mb-5 font-semibold text-white/70">
          {ctaLabel}
        </div>
        <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl text-white max-w-2xl mx-auto leading-[0.95] mb-6">
          {ctaHeading}
        </h2>
        <p className="text-white/60 text-sm sm:text-base max-w-xl mx-auto mb-8">
          {ctaSubheading}
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/get-a-quote" className="btn btn-primary">
            Book a Strategy Call <ArrowUpRight size={14} />
          </Link>
          <Link href="/contact" className="btn btn-dark">
            Message Our Team
          </Link>
          {storeLink && (
            <a
              href={storeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost">
              Visit Store <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
