"use client";

import React, { FormEvent, RefObject } from "react";
import { Link2, Mail, Rocket, Share2, User } from "lucide-react";
import type { LeadCaptureStatus } from "@/types";

interface LeadCaptureFormProps {
  status: LeadCaptureStatus;
  name: string;
  email: string;
  website: string;
  social: string;
  error: string;
  emailRef: RefObject<HTMLInputElement | null>;
  setName: (v: string) => void;
  setEmail: (v: string) => void;
  setWebsite: (v: string) => void;
  setSocial: (v: string) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

export function LeadCaptureForm({
  status,
  name,
  email,
  website,
  social,
  error,
  emailRef,
  setName,
  setEmail,
  setWebsite,
  setSocial,
  onSubmit,
}: LeadCaptureFormProps) {
  if (status === "success") {
    return (
      <div className="rounded-xl border border-brand/35 bg-brand/10 p-4 text-sm font-semibold leading-relaxed text-white">
        Thanks. Your email was submitted.
      </div>
    );
  }

  const loading = status === "loading";
  const inputClass =
    "h-11 w-full rounded-[10px] border border-white/15 bg-white/[0.06] px-3 pl-9 text-xs text-white transition placeholder:text-white/60 focus:border-brand focus:ring-4 focus:ring-brand/15 disabled:cursor-wait disabled:opacity-70";

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <input type="hidden" name="form_name" value="lead_capture_popup" />
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-white/85">Your Name</span>
        <span className="relative block">
          <User size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/55" aria-hidden="true" />
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            disabled={loading}
            placeholder="Enter your full name"
            className={inputClass}
          />
        </span>
      </label>

      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-white/85">Email Address</span>
        <span className="relative block">
          <Mail size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/55" aria-hidden="true" />
          <input
            ref={emailRef}
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            disabled={loading}
            placeholder="Enter your email address"
            aria-label="Email address"
            className={inputClass}
          />
        </span>
      </label>

      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-white/85">Website / Store Link</span>
        <span className="relative block">
          <Link2 size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/55" aria-hidden="true" />
          <input
            type="text"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
            disabled={loading}
            placeholder="Enter your website or store link"
            className={inputClass}
          />
        </span>
      </label>

      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-white/85">Social Media Link</span>
        <span className="relative block">
          <Share2 size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/55" aria-hidden="true" />
          <input
            type="text"
            value={social}
            onChange={(event) => setSocial(event.target.value)}
            disabled={loading}
            placeholder="Enter your social media link"
            className={inputClass}
          />
        </span>
      </label>

      {error ? <p className="text-xs font-semibold text-brand">{error}</p> : null}

      <button type="submit" disabled={loading} className="btn btn-primary h-11 w-full rounded-[10px] px-4 py-3 text-[13px] disabled:cursor-wait disabled:opacity-75">
        <Rocket size={15} aria-hidden="true" />
        {loading ? "Submitting..." : "Get My Free Audit"}
      </button>
      <p className="hidden text-center text-[11px] leading-relaxed text-white/60 md:block">
        No payment required. Our team will contact you with personalized suggestions.
      </p>
    </form>
  );
}
