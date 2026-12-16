"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#121212] transition-colors duration-200 hover:border-white/25 hover:bg-[#161616]"
    >
      <div className="relative h-52 w-full overflow-hidden border-b border-white/10 bg-[#0A0A0A] sm:h-56">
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
            alt={`${item.title} Shopify case study`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        )}
        <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-[#0A0A0A]/85 px-2.5 py-1 text-[11px] font-medium text-white/85">
          {item.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
            <h3 className="font-display text-lg font-semibold text-white transition-colors group-hover:text-brand">
              {item.title}
            </h3>
            <span className="font-accent text-base font-bold text-brand shrink-0">
              {item.metric}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-white/65">{item.result}</p>
        </div>
        <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand">
          View case study
          <ArrowUpRight
            size={13}
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}
