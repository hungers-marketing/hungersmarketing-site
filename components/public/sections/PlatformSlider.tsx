'use client';

import { TECH_STACK } from '@/constants/stats';

const PLATFORM_NAMES = Array.from(
  new Set([
    ...TECH_STACK,
    'Shopify Plus',
    'Next.js',
    'Meta CAPI',
    'Google Shopping',
    'PageFly',
  ])
);

export default function PlatformSlider() {
  return (
    <section
      className="border-b border-white/10 bg-[#0A0A0A] py-8 overflow-hidden"
      aria-label="Platforms and tools we work with"
    >
      <div className="container-max mb-4">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-white/60">
          Platforms and stack we work in
        </p>
      </div>
      <div className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 md:w-24"
          style={{ background: 'linear-gradient(to right, #0A0A0A, transparent)' }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 md:w-24"
          style={{ background: 'linear-gradient(to left, #0A0A0A, transparent)' }}
        />
        <div className="flex w-max animate-infinite-scroll hover:paused">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex w-max items-center gap-3 pr-3" aria-hidden={dup === 1}>
              {PLATFORM_NAMES.map((name) => (
                <span
                  key={`${dup}-${name}`}
                  className="rounded-lg border border-white/10 bg-[#121212] px-4 py-2 text-xs font-medium text-white/75 whitespace-nowrap"
                >
                  {name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
