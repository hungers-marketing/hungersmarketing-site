import { TestimonialItem } from './index';

export type JsonLdProps = {
  schema: unknown;
};

export type CaseStudyVideoBannerProps = {
  title?: string;
  category?: string;
  videoSrc?: string;
  posterSrc?: string;
  metrics?: { label: string; value: string }[];
  image?: string;
  video?: string;
  alt?: string;
  caption?: string;
  heading?: string;
};

export type PhoneCountryInputProps = {
  countryCode?: string;
  phoneNumber?: string;
  phone?: string;
  onCountryCodeChange?: (code: string) => void;
  onPhoneNumberChange?: (phone: string) => void;
  onCountryChange?: (value: string) => void;
  onPhoneChange?: (value: string) => void;
  phonePlaceholder?: string;
  error?: string;
  required?: boolean;
  className?: string;
};

export interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
  highlight?: string;
  subtitle?: string;
  breakAfterTitle?: boolean;
}

export interface StatCounterProps {
  end: number;
  suffix?: string;
  duration?: number;
  prefix?: string;
  decimals?: number;
}

export type TestimonialCardProps = {
  t?: TestimonialItem;
  testimonial?: TestimonialItem;
  className?: string;
  index?: number;
};

export type RelatedLink = {
  title: string;
  href: string;
  description: string;
};

export type RelatedLinksProps = {
  eyebrow?: string;
  title?: string;
  links?: RelatedLink[];
  items?: RelatedLink[];
};

export type LeadCaptureStatus = 'idle' | 'loading' | 'success' | 'error';
