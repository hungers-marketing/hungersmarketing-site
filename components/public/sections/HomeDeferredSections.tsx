'use client';

import dynamic from 'next/dynamic';
import { HOME_FAQS } from '@/data/home';

const PlatformSlider = dynamic(() => import('@/components/public/sections/PlatformSlider'));
const HungersGrowthPortalSection = dynamic(() => import('@/components/public/sections/HungersGrowthPortalSection'));
const ServicesSection = dynamic(() => import('@/components/public/sections/ServicesSection'));
const PortfolioPreviewSection = dynamic(() => import('@/components/public/sections/PortfolioPreviewSection'));
const WhyHungersSection = dynamic(() => import('@/components/public/sections/WhyHungersSection'));
const ProcessSection = dynamic(() => import('@/components/public/sections/ProcessSection'));
const TestimonialsSection = dynamic(() => import('@/components/public/sections/TestimonialsSection'));
const FaqSection = dynamic(() => import('@/components/public/sections/FaqSection'));
const CtaBanner = dynamic(() => import('@/components/public/sections/CtaBanner'));

export default function HomeDeferredSections() {
  return (
    <>
      <PlatformSlider />
      <HungersGrowthPortalSection />
      <ServicesSection />
      <PortfolioPreviewSection />
      <WhyHungersSection />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection items={HOME_FAQS} />
      <CtaBanner />
    </>
  );
}
