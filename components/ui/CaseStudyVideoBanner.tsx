"use client";
import { CaseStudyVideoBannerProps } from "@/types";

import Image from "next/image";
import { Play, X } from "lucide-react";
import { useState } from "react";

export default function CaseStudyVideoBanner({
  title,
  image,
  video,
  alt,
  caption,
  heading,
}: CaseStudyVideoBannerProps) {
  const [open, setOpen] = useState(false);

  if (!video) {
    return (
      <div className="relative h-80 w-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 group">
        <Image
          src={image}
          alt={alt}
          title={`${title} E-commerce Results`}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6">
          <div className="mb-1.5 text-[10px] font-bold uppercase tracking-widest text-white/60">
            {caption}
          </div>
          <h4 className="font-display text-lg leading-tight text-white">
            {heading}
          </h4>
        </div>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative h-80 w-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 text-left"
        aria-label={`Play ${title} case study video`}>
        <video
          src={video}
          poster={image}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="h-full w-full object-cover transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-white shadow-lg shadow-brand/30 transition-transform duration-300">
            <Play size={26} fill="currentColor" />
          </span>
        </div>
        <div className="absolute bottom-6 left-6 right-6">
          <div className="mb-1.5 text-[10px] font-bold uppercase tracking-widest text-white/60">
            {caption}
          </div>
          <h4 className="font-display text-lg leading-tight text-white">
            {heading}
          </h4>
        </div>
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} video`}>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20"
            aria-label="Close video">
            <X size={20} />
          </button>
          <video
            src={video}
            poster={image}
            controls
            autoPlay
            playsInline
            className="max-h-[86vh] w-full max-w-5xl rounded-2xl border border-white/10 bg-black shadow-2xl"
          />
        </div>
      ) : null}
    </>
  );
}
