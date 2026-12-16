"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServiceIcon } from "@/components/shared/icons/ServiceIcon";
import type { ServiceMeta } from "@/types";

export default function ServiceCard({
  service,
}: {
  service: ServiceMeta;
  index?: number;
}) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#121212] p-6 transition-colors duration-200 hover:border-white/25 hover:bg-[#161616]"
    >
      <div>
        <ServiceIcon name={service.icon} size={20} strokeWidth={1.75} className="mb-4 text-brand" aria-hidden="true" />
        <h3 className="font-display text-lg font-semibold leading-snug text-white sm:text-xl">
          {service.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-white/70">
          {service.shortDesc}
        </p>
      </div>
      <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand">
        Learn more
        <ArrowUpRight
          size={15}
          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
