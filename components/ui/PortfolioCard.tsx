"use client";

import Image from "next/image";
import Link from "next/link";
import type { PortfolioItem } from "@/types";

export default function PortfolioCard({
  item,
}: {
  item: PortfolioItem;
  index?: number;
}) {
  return (
    <Link
      href={`/case-studies/${item.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121212] transition-colors hover:border-white/20"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0A0A]">
        {item.video ? (
          <video
            src={item.video}
            poster={item.image}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
            disablePictureInPicture
            aria-label={`${item.title} case study video preview`}
          />
        ) : (
          <Image
            src={item.image}
            alt={`${item.title} case study`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
          {item.category}
        </p>
        <h3 className="mt-2 font-display text-xl text-white transition-colors group-hover:text-brand">
          {item.title}
        </h3>
        {item.metricIsResult && (
          <p className="mt-2 font-display text-2xl text-white">{item.metric}</p>
        )}
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/60">{item.result}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {item.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-white/60"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
