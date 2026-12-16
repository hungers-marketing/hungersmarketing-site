'use client';

import { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { Code } from 'lucide-react';
import * as Icons from '@/constants/icons';
import { TECHNOLOGIES } from '@/data/public/technologies';
import SectionHeader from '@/components/ui/SectionHeader';
import { cn } from '@/lib/utils';
import { staggerFast, viewportOnce } from '@/styles/motion';

const techItemVariants: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease: 'easeOut' } },
};

export default function AboutTechnologiesSection() {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  return (
    <section className="py-12 overflow-hidden">
      <div className="container-max">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-start">
          <SectionHeader
            eyebrow="Expertise"
            title="Technologies"
            highlight="We Teach"
            align="left"
            className="mb-0"
          />
          <p className="max-w-md text-base leading-relaxed text-white/65 md:pt-14">
            Learn from industry experts mastering today&apos;s most in-demand technologies.
          </p>
        </div>

        <motion.div
          variants={staggerFast}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-10"
        >
          {TECHNOLOGIES.map((tech) => {
            const Icon = Icons[tech.iconName as keyof typeof Icons] ?? Code;
            const isHovered = hoveredTech === tech.name;

            return (
              <motion.div
                key={tech.name}
                variants={techItemVariants}
                onMouseEnter={() => setHoveredTech(tech.name)}
                onMouseLeave={() => setHoveredTech(null)}
                className={cn(
                  'group relative flex aspect-square cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border p-3 transition-colors duration-300',
                  isHovered
                    ? 'border-brand/50 bg-white/[0.07] shadow-lg shadow-brand/10'
                    : 'surface-card border-white/10 hover:border-brand/25'
                )}
              >
                <motion.div
                  animate={{ scale: isHovered ? 1.15 : 1, y: isHovered ? -6 : 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="flex items-center justify-center text-white/60 transition-colors"
                  style={{ color: isHovered ? tech.brandColor : undefined }}
                >
                  <Icon className="size-8 sm:size-9" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 3 : 6 }}
                  transition={{ duration: 0.2 }}
                  className="absolute bottom-2 flex max-w-[90%] flex-col items-center text-center"
                >
                  <span className="max-w-full truncate text-[10px] font-bold leading-tight text-white">
                    {tech.name}
                  </span>
                  <span className="max-w-full truncate text-[8px] leading-tight text-white/55">
                    {tech.type}
                  </span>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

