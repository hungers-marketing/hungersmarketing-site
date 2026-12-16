import Link from 'next/link';
import JsonLd from '@/components/seo/JsonLd';
import ServiceCard from '@/components/ui/ServiceCard';
import CtaBanner from '@/components/public/sections/CtaBanner';
import ProcessSection from '@/components/public/sections/ProcessSection';
import { PUBLISHED_SERVICES } from '@/data/services';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import LastUpdated from '@/components/seo/LastUpdated';
import { faqSchema } from '@/lib/schema';
import { servicesFaqs } from '@/data/public/services';

export default function ServicesListContent() {
  return (
    <>
      <JsonLd schema={faqSchema(servicesFaqs)} />
      <section className="py-12 bg-[#0A0A0A] relative overflow-hidden">
        <div className="container-max relative text-center">
          <Breadcrumbs items={[{ name: 'Services', path: '/services' }]} className="mb-6 justify-center" />
          <div className="inline-block px-3 py-1 rounded-full surface-card text-[11px] uppercase tracking-widest mb-5">Services</div>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[0.95] max-w-4xl mx-auto">Shopify and Ecommerce Services for UK, US and UAE Brands</h1>
          <p className="mt-7 text-white/65 text-base sm:text-lg max-w-2xl mx-auto">Hungers Marketing is a Shopify agency offering store development, design, migration, SEO, audits, support retainers and paid media. Choose one service or combine them, and every page explains what is included, how we work and what affects the cost.</p>
        </div>
      </section>

      <section className="py-12">
        <div className="container-max">
          <div className="mx-auto mb-12 max-w-4xl space-y-5 text-white/70 leading-relaxed">
            <p>Hungers Marketing provides ecommerce marketing services UK brands can use to connect Shopify storefronts, paid media, creative, conversion optimisation, and analytics into one growth system. Instead of treating design, development, and ads as separate tasks, we look at the full path from ad click to repeat order.</p>
            <p>Our services are built for D2C and ecommerce teams that need practical execution: Shopify builds that load quickly, Meta and Google campaigns measured against revenue, design systems that support conversion, and content or creative workflows that can keep pace with testing.</p>
            <p>Not sure which service you need? Start with a <Link href="/services/shopify-audit" className="text-brand hover:underline">free Shopify store audit</Link> and we will tell you which work is worth doing first.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PUBLISHED_SERVICES.map((s, i) => (<ServiceCard key={s.slug} service={s} index={i} />))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container-max max-w-4xl">
          <h2 className="font-display text-3xl mb-6">Ecommerce Marketing Services FAQs</h2>
          <div className="space-y-4">
            {servicesFaqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="font-display text-lg">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container-max"><LastUpdated date="2026-11-05" /></div>
      <ProcessSection />
      <CtaBanner />
    </>
  );
}
