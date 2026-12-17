import React from 'react';
import {
  SiShopify,
  FaAmazon,
  SiTiktok,
  SiFigma,
  SiCanva,
  SiMeta,
  SiGoogleads,
  SiGoogleanalytics,
  SiGoogletagmanager,
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiWordpress,
  SiWoocommerce,
  SiVercel,
  SiNodedotjs,
  SiStripe,
  SiFirebase,
  type IconProps,
} from '@/components/shared/icons/BrandIcons';

const TOOL_ICON_MAP: Record<string, React.ComponentType<IconProps>> = {
  Shopify: SiShopify,
  'Shopify Plus': SiShopify,
  Amazon: FaAmazon,
  'TikTok Shop': SiTiktok,
  'TikTok Ads': SiTiktok,
  Figma: SiFigma,
  Canva: SiCanva,
  'Meta Ads': SiMeta,
  'Google Ads': SiGoogleads,
  GA4: SiGoogleanalytics,
  GTM: SiGoogletagmanager,
  'Next.js': SiNextdotjs,
  React: SiReact,
  'React Native': SiReact,
  TypeScript: SiTypescript,
  WordPress: SiWordpress,
  WooCommerce: SiWoocommerce,
  Vercel: SiVercel,
  'Node.js': SiNodedotjs,
  Stripe: SiStripe,
  Firebase: SiFirebase,
};

interface ServiceToolStripProps {
  tools: string[];
  label?: string;
}

export default function ServiceToolStrip({
  tools,
  label = 'Platforms and tools we work with',
}: ServiceToolStripProps) {
  if (!tools.length) return null;

  return (
    <section className="page-section" aria-label={label}>
      <div className="container-max">
        <div className="rounded-2xl border border-white/10 bg-[#121212] px-5 py-5 sm:px-7">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-xs uppercase tracking-widest text-white/55 shrink-0">
              {label}
            </p>
            <ul className="flex flex-wrap items-center gap-2.5">
              {tools.map((tool) => {
                const Icon = TOOL_ICON_MAP[tool];
                return (
                  <li
                    key={tool}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#161616] px-3.5 py-2 text-xs text-white/80 sm:text-sm"
                  >
                    {Icon ? (
                      <Icon size={15} className="text-white/75 shrink-0" aria-hidden="true" />
                    ) : null}
                    <span>{tool}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
