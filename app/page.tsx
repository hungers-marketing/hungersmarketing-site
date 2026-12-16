import HeroSection from '@/components/public/sections/HeroSection';
import HomeDeferredSections from '@/components/public/sections/HomeDeferredSections';
import JsonLd from '@/components/seo/JsonLd';
import { HOME_FAQS } from '@/data/home';
import { PAGE_SEO } from '@/lib/seo';
import { buildFaqSchema } from '@/lib/seo/schema';

export const metadata = PAGE_SEO.home;

export default function HomePage() {
  return (
    <>
      <JsonLd schema={buildFaqSchema(HOME_FAQS)} />
      <HeroSection />
      <HomeDeferredSections />
    </>
  );
}
