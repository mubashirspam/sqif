export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  title: string;
  description: string;
  points: string[];
  icon: string;
  image: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface ContactCard {
  title: string;
  value: string;
  href: string;
  icon: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface HowItWorksStep {
  step: number;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  featured: boolean;
  cta: string;
}

export interface TrustedCompany {
  name: string;
}
