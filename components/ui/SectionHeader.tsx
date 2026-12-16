"use client";
import { SectionHeaderProps } from "@/types";

import { motion } from "framer-motion";
import { fadeInUp, viewportOnce } from "@/styles/motion";
import { cn } from "@/lib/utils";

export default function SectionHeader({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = "center",
  className,
  breakAfterTitle = false,
}: SectionHeaderProps) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={cn(
        "mb-9 sm:mb-12 lg:mb-16",
        align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-3xl",
        className,
      )}>
      {eyebrow && (
        <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-white/5 border border-white/10">
          <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
          <span className="text-[11px] uppercase tracking-widest text-white/70 font-medium">
            {eyebrow}
          </span>
        </div>
      )}
      <h2 className="font-display text-3xl leading-[1.08] sm:text-4xl lg:text-5xl xl:text-6xl">
        {title}
        {highlight && breakAfterTitle ? <br /> : " "}
        {highlight && <span className="text-brand">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm leading-relaxed text-white/65 sm:mt-5 sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
