import type { StatItem, ProcessStep } from '@/types';

export const EXPERIENCE = '5+ years experience' as const;
export const FOUNDED_YEAR = 2022 as const;

export const SITE_STATS = {
  brands: { value: '300', suffix: '+', display: '300+', label: 'Brands worked with', shortLabel: 'Brands', numeric: 300, decimals: 0 },
  adSpend: { value: '5', prefix: '$', suffix: 'M+', display: '$5M+', label: 'Ad spend managed', shortLabel: 'Ad spend', numeric: 5, decimals: 0 },
  retention: { value: '98', suffix: '%', display: '98%', label: 'Client retention', shortLabel: 'Retention', numeric: 98, decimals: 0 },
  roas: { value: '3.2', suffix: 'x', display: '3.2x', label: 'Average ROAS', shortLabel: 'Avg ROAS', numeric: 3.2, decimals: 1 },
} as const;

export const STATS: StatItem[] = [
  { value: SITE_STATS.brands.value, suffix: SITE_STATS.brands.suffix, label: SITE_STATS.brands.label, numeric: SITE_STATS.brands.numeric, decimals: SITE_STATS.brands.decimals },
  { value: SITE_STATS.adSpend.value, prefix: SITE_STATS.adSpend.prefix, suffix: SITE_STATS.adSpend.suffix, label: SITE_STATS.adSpend.label, numeric: SITE_STATS.adSpend.numeric, decimals: SITE_STATS.adSpend.decimals },
  { value: SITE_STATS.retention.value, suffix: SITE_STATS.retention.suffix, label: SITE_STATS.retention.label, numeric: SITE_STATS.retention.numeric, decimals: SITE_STATS.retention.decimals },
  { value: SITE_STATS.roas.value, suffix: SITE_STATS.roas.suffix, label: SITE_STATS.roas.label, numeric: SITE_STATS.roas.numeric, decimals: SITE_STATS.roas.decimals },
];

export const PROCESS: ProcessStep[] = [
  { step: '01', title: 'Discovery', desc: 'We audit your store, tracking, and funnel to find the highest-impact fixes.', icon: 'Compass' },
  { step: '02', title: 'Strategy', desc: 'A written roadmap with scope, channels, KPIs, and delivery milestones.', icon: 'Map' },
  { step: '03', title: 'Build and launch', desc: 'We build Shopify templates, launch campaigns, and ship tested creatives.', icon: 'Rocket' },
  { step: '04', title: 'Optimise', desc: 'Weekly monitoring, A/B testing, and steady iteration on what converts.', icon: 'TrendingUp' },
  { step: '05', title: 'Report', desc: 'Clear dashboards and weekly written updates tied directly to revenue.', icon: 'BarChart3' },
];

export const TECH_STACK = [
  'Shopify', 'Meta Ads', 'Google Ads', 'Klaviyo', 'TikTok Ads',
  'GA4', 'HubSpot', 'Figma', 'Canva', 'WordPress',
];
