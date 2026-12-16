"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import type { Platform } from "@/types/public/platforms";
import { PLATFORMS } from "@/data/public/platforms";
import {
  platformChipWrapperVariants,
  platformChipIconVariants,
  platformChipTextVariants,
  platformChipTransition,
} from "@/styles/public/animations";

const PlatformChip = ({ platform }: { platform: Platform }) => {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = platform.icon;

  return (
    <motion.div
      layout
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      custom={platform.color}
      initial="initial"
      animate={isHovered ? "hovered" : "initial"}
      variants={platformChipWrapperVariants}
      transition={platformChipTransition}
      className="flex items-center justify-start gap-0 rounded-full bg-[#0c0d12] border border-white/10 px-4 h-14 min-w-14 cursor-pointer overflow-hidden transition-colors duration-300"
    >
      
      <motion.div
        layout
        custom={platform.color}
        variants={platformChipIconVariants}
        transition={platformChipTransition}
        className="text-2xl flex items-center shrink-0 justify-center w-6 h-6"
      >
        <Icon />
      </motion.div>

      <motion.div
        layout
        variants={platformChipTextVariants}
        transition={platformChipTransition}
        className="overflow-hidden whitespace-nowrap font-medium text-sm text-white flex items-center shrink-0"
      >
        <span className="pl-2 pr-2 font-body">{platform.name}</span>
      </motion.div>
    </motion.div>
  );
};

const PlatformSlider = () => {
  return (
    <section
      className="relative w-full overflow-hidden py-12 border-b border-white/5 px-4 md:px-8 lg:px-10"
      style={{ background: "var(--color-dark)" }}
      aria-label="Technology platforms we work with"
    >
      
      <div
        className="absolute left-0 top-0 bottom-0 w-24 md:w-32 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, var(--color-dark), transparent)",
        }}
      />
      
      <div
        className="absolute right-0 top-0 bottom-0 w-24 md:w-32 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(to left, var(--color-dark), transparent)",
        }}
      />

      <div className="flex w-full">
        <div className="flex w-max animate-infinite-scroll hover:paused">
          
          <div className="flex w-max gap-4 pr-4">
            {PLATFORMS.map((platform, index) => (
              <PlatformChip
                key={`${platform.name}-1-${index}`}
                platform={platform}
              />
            ))}
          </div>
          
          <div className="flex w-max gap-4 pr-4">
            {PLATFORMS.map((platform, index) => (
              <PlatformChip
                key={`${platform.name}-2-${index}`}
                platform={platform}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlatformSlider;
