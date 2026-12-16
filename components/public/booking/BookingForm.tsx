"use client";

import { CalendarCheck, ExternalLink, Video } from "lucide-react";
import Link from "next/link";
import { SITE } from "@/constants/site";

export default function BookingForm() {
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL?.trim() || "";

  return (
    <div className="form-panel rounded-3xl border p-5 sm:p-7">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand/15 text-brand">
            <Video size={20} />
          </div>
          <div>
            <h2 className="font-display text-2xl text-white">
              Schedule Your Call
            </h2>
            <p className="text-xs text-white/60">
              Pick a date and time that works for your team.
            </p>
          </div>
        </div>

        {bookingUrl ? (
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm inline-flex items-center gap-2"
          >
            Open Scheduler <ExternalLink size={14} />
          </a>
        ) : null}
      </div>

      {bookingUrl ? (
        <div className="space-y-4">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white">
            <iframe
              src={bookingUrl}
              title="Book a Free Strategy Call with Hungers Marketing"
              className="h-[680px] w-full border-0"
              loading="lazy"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs text-white/65">
            <span>Scheduler not loading inside this frame?</span>
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline"
            >
              Open scheduling page in a new tab <ExternalLink size={13} />
            </a>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-white/15 bg-white/[0.05] p-6 text-center sm:p-10">
          <CalendarCheck className="mx-auto mb-4 text-brand" size={32} />
          <h3 className="font-display text-xl text-white">
            Direct Call Scheduling
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-white/65">
            Online calendar embedding is not configured yet. Reach out directly and we will send a calendar invite within 24 hours.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${SITE.email}?subject=${encodeURIComponent("Strategy Call Request")}`}
              className="btn btn-primary inline-flex items-center gap-2"
            >
              Email {SITE.email} <ExternalLink size={14} />
            </a>
            <Link href="/contact" className="btn btn-ghost">
              Use Contact Form
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
