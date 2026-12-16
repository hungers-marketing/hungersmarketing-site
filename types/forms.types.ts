export type ContactValues = {
  fullName: string;
  email: string;
  phone?: string;
  phoneCountry?: string;
  service: string;
  source?: string;
  message: string;
  hp?: string;
};

export type QuoteValues = {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  phoneCountry?: string;
  website?: string;
  services: string[];
  budget: string;
  timeline: string;
  description: string;
  hp?: string;
};

export type NewsletterValues = {
  email: string;
  hp?: string;
};
