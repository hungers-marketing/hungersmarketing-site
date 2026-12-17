import type { NavLink } from '@/types';

export const SITE = {
  name: 'Hungers Marketing',
  tagline: 'E-commerce Growth & Shopify Agency UK & Global',
  shortDesc: 'Shopify Partner agency for Shopify development and performance marketing, serving UK, USA and UAE brands from Wolverhampton and Lahore.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.hungersmarketing.com',
  email: process.env.NEXT_PUBLIC_SITE_EMAIL || 'support@hungersmarketing.com',
  phonePK: '+92 307 4697414',
  phoneUK: '+44 7453 595964',
  locationPK: 'Tariq Medical Complex, Johar Town, Lahore, Pakistan',
  locationUK: 'Office 886, 85 Dunstall Hill, Wolverhampton, United Kingdom, WV6 0SR',
  social: {
    instagram: 'https://www.instagram.com/hungers_marketing/',
    linkedin: 'https://www.linkedin.com/company/hungers-marketing',
    facebook: 'https://www.facebook.com/HungersMarketing',
    tiktok: 'https://www.tiktok.com/@hungersmarketing',
    youtube: 'https://www.youtube.com/@HungersMarketing',
    reddit: 'https://www.reddit.com/user/hungers-marketing/',
    x: 'https://x.com/aliraza1539',
  },
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Product', href: 'https://hungersgrowth.com', external: true },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const FOOTER_COMPANY: NavLink[] = [
  { label: 'About', href: '/about' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
  { label: 'Get a Quote', href: '/get-a-quote' },
];

export const FOOTER_LEGAL: NavLink[] = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Data Deletion', href: '/data-deletion' },
];
