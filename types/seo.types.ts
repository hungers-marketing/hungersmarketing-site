import type { WithContext, Thing } from 'schema-dts';

export type JsonLdGraphItem = Thing | WithContext<Thing>;

export interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
  keywords?: string[];
  author?: string;
}

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

export interface FaqItemEntry {
  question: string;
  answer: string;
}

export interface AuthorProfile {
  name: string;
  role: string;
  bio: string;
  image: string;
  url: string;
  socials?: {
    linkedin?: string;
    twitter?: string;
  };
}
