import Breadcrumbs from '@/components/seo/Breadcrumbs';
import AnswerBlock from '@/components/seo/AnswerBlock';
import FaqSection from '@/components/seo/FaqSection';
import PageMetaBar from '@/components/public/landing/PageMetaBar';
import { ABOUT_FAQS, ABOUT_UPDATED } from '@/data/public/about-facts';
import CtaBanner from '@/components/public/sections/CtaBanner';
import PlatformSlider from '@/components/public/sections/PlatformSlider';
import AboutNumbers from './AboutNumbers';
import AboutStory from './AboutStory';
import AboutPrinciples from './AboutPrinciples';
import AboutOffices from './AboutOffices';
import AboutTeam from './AboutTeam';
import AboutProduct from './AboutProduct';

export default function AboutPageContent() {
  return (
    <>
      <section className="py-12 bg-[#0A0A0A] relative overflow-hidden">
        <div className="container-max relative">
          <Breadcrumbs items={[{ name: 'About', path: '/about' }]} className="mb-6" />
          <div className="text-center">
            <div className="inline-block px-3 py-1 rounded-full surface-card text-[11px] uppercase tracking-widest mb-5">About Us</div>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl max-w-4xl mx-auto">About Hungers Marketing, <span className="text-brand">a Shopify agency</span></h1>
            <p className="mt-7 text-white/65 text-base sm:text-lg max-w-2xl mx-auto">A small, senior team building and growing Shopify stores for UK, USA and UAE brands.</p>
            <div className="flex justify-center"><PageMetaBar updatedAt={ABOUT_UPDATED} /></div>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="container-max max-w-4xl">
          <AnswerBlock label="Who we are" summary="Hungers Marketing is a Shopify development and performance marketing agency for ecommerce brands in the UK, USA and UAE. We have a UK office in Wolverhampton and a head office in Lahore, Pakistan, and deliver every project remotely: store design and development, migrations, SEO, support retainers and Meta and Google ads." />
        </div>
      </section>

      <AboutNumbers />
      <AboutStory />
      <AboutPrinciples />
      <AboutOffices />
      <AboutTeam />
      <AboutProduct />
      <PlatformSlider />

      <FaqSection items={ABOUT_FAQS} title="About Hungers Marketing: FAQs" subtitle="Who we are, where we work and how we deliver." />
      <CtaBanner />
    </>
  );
}
