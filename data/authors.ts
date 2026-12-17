import { aboutTeam } from '@/data/public/about';
import { placeholderSafe } from '@/lib/placeholders';

// {{OWNER_TO_SUPPLY: Ali Raza years of Shopify experience, notable project types, certifications with proof}}

export interface Author {
  slug: string;
  name: string;
  role: string;
  image: string;
  url: string;
  bio: string;
  sameAs: string[];
}

const ali = aboutTeam.find((m) => m.name === 'Ali Raza');

/** Real team members only (data/public/about.ts). Blog bylines must use these. */
export const AUTHORS: Record<string, Author> = {
  'ali-raza': {
    slug: 'ali-raza',
    name: 'Ali Raza',
    role: 'Founder & Shopify Developer, Hungers Marketing',
    image: ali?.img || '/brand/hungers-mark.svg',
    url: '/author/ali-raza',
    bio: placeholderSafe('Ali Raza founded Hungers Marketing and leads its Shopify development and ecommerce growth work for UK, USA and UAE brands.'),
    sameAs: [ali?.linkedin || 'https://www.linkedin.com/in/alirazaaofficial/'],
  },
};

export const DEFAULT_REVIEWER = AUTHORS['ali-raza'];
