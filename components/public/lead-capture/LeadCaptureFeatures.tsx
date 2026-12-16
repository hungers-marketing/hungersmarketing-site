"use client";

import React from "react";
import { Check } from "lucide-react";

export const auditItems = [
  "Website / Store Review",
  "Social Media Account Analysis",
  "Branding & Content Suggestions",
  "Conversion Improvement Ideas",
  "Free Growth Recommendations",
];

export function LeadCaptureFeatures() {
  return (
    <div className="min-w-0">
      <div className="mb-3 hidden w-fit items-center rounded-full border border-brand/35 bg-brand/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand md:inline-flex">
        Free Audit
      </div>
      <h2
        id="lead-capture-title"
        className="pr-8 font-display text-[26px] leading-[1.04] tracking-normal text-white sm:text-[30px] md:pr-0 md:text-[34px]"
      >
        Get a <span className="text-brand">Free</span> Brand Audit for Your Business
      </h2>
      <p className="mt-3 hidden text-[13px] leading-relaxed text-white/70 md:block">
        We&apos;ll review your website, store, and social media accounts and send you practical suggestions to improve your brand, traffic, and conversions.
      </p>

      <ul className="mt-5 hidden space-y-2.5 md:block">
        {auditItems.map((item) => (
          <li key={item} className="flex items-center gap-2.5 text-xs font-medium text-white/85">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand text-white">
              <Check size={11} strokeWidth={3} aria-hidden="true" />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
