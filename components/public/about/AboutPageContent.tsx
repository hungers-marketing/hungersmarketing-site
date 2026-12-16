import Image from 'next/image';
import { Target, Eye, Heart } from 'lucide-react';
import { Linkedin } from '@/components/shared/icons/BrandIcons';
import SectionHeader from '@/components/ui/SectionHeader';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import AnswerBlock from '@/components/seo/AnswerBlock';
import FaqSection from '@/components/seo/FaqSection';
import PageMetaBar from '@/components/public/landing/PageMetaBar';
import { ABOUT_FACTS, ABOUT_FAQS, ABOUT_UPDATED } from '@/data/public/about-facts';
import CtaBanner from '@/components/public/sections/CtaBanner';
import AboutTechnologiesSection from '@/components/public/sections/AboutTechnologiesSection';
import { aboutValues, aboutTeam } from '@/data/public/about';

export default function AboutPageContent() {
  return (
    <>
      <section className="py-12 bg-[#0A0A0A] relative overflow-hidden">
        <div className="container-max relative">
          <Breadcrumbs items={[{ name: 'About', path: '/about' }]} className="mb-6" />
          <div className="text-center">
            <div className="inline-block px-3 py-1 rounded-full surface-card text-[11px] uppercase tracking-widest mb-5">About Us</div>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[0.95] max-w-4xl mx-auto">About Hungers Marketing, <span className="text-brand">a Shopify agency</span></h1>
            <p className="mt-7 text-white/65 text-base sm:text-lg max-w-2xl mx-auto">A small, senior team building and growing Shopify stores for UK, US and UAE brands.</p>
            <div className="flex justify-center"><PageMetaBar updatedAt={ABOUT_UPDATED} /></div>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="container-max max-w-4xl">
          <AnswerBlock label="Who we are" summary="Hungers Marketing is a Shopify development and performance marketing agency for ecommerce brands in the UK, US and UAE. We have a UK office in Wolverhampton and a head office in Lahore, Pakistan, and deliver every project remotely: store design and development, migrations, SEO, support retainers and Meta and Google ads." />
        </div>
      </section>

      <section className="py-12">
        <div className="container-max grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader eyebrow="Our Story" title="Built to connect Shopify" highlight="and paid media" align="left" />
            <div className="space-y-4 text-white/70 leading-relaxed">
              <p>Hungers Marketing was founded by Ali Raza, a Shopify developer, on a simple belief: most ecommerce brands are not held back by their product but by a store and marketing that do not work together.</p>
              <p>We began as a Shopify development studio in Lahore and added design, paid media and SEO as clients asked us to grow the stores we built. Today the core team covers Shopify development, UI/UX and graphic design, performance marketing and engineering, and we work with brands in the UK, US and UAE through a registered UK office in Wolverhampton.</p>
              <p>Our approach is plain: agree the scope in writing, show work every week, measure results against your own sales data, and hand over everything we build.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="surface-card p-7 rounded-2xl">
              <Target className="text-brand mb-3" size={24} />
              <h3 className="font-display text-lg mb-2">Mission</h3>
              <p className="text-white/60 text-sm">Build Shopify stores and growth systems that ecommerce teams can run, measure and own.</p>
            </div>
            <div className="surface-card p-7 rounded-2xl">
              <Eye className="text-brand mb-3" size={24} />
              <h3 className="font-display text-lg mb-2">Vision</h3>
              <p className="text-white/60 text-sm">To be the most trusted growth partner for D2C brands worldwide.</p>
            </div>
            <div className="surface-card p-7 rounded-2xl col-span-2">
              <Heart className="text-brand mb-3" size={24} />
              <h3 className="font-display text-lg mb-2">What we believe</h3>
              <p className="text-white/60 text-sm">Good ecommerce growth comes from clean builds and clear numbers.</p>
            </div>
          </div>
        </div>
      </section>

      <AboutTechnologiesSection />

      <section className="py-12">
        <div className="container-max">
          <SectionHeader eyebrow="Values" title="What We" highlight="Stand For" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {aboutValues.map((v) => (
              <div key={v.title} className="surface-card p-7 rounded-2xl card-hover">
                <v.icon size={26} className="text-brand mb-4" />
                <h3 className="font-display text-xl mb-2">{v.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container-max">
          <SectionHeader eyebrow="Team" title="Meet the" highlight="Hungry Ones" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {aboutTeam.map((m) => (
              <div key={m.name} className="group surface-card rounded-2xl overflow-hidden card-hover">
                <div className="relative aspect-square overflow-hidden">
                  <Image src={m.img} alt={`${m.name} at Hungers Marketing ecommerce agency team`} fill sizes="(max-width: 768px) 50vw, 25vw" unoptimized className="object-cover transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg mb-1">{m.name}</h3>
                  <div className="flex items-center justify-between">
                    <p className="text-brand text-xs uppercase tracking-widest font-semibold">{m.role}</p>
                    {m.linkedin ? (
                      <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} LinkedIn`} className="text-white/60 hover:text-white"><Linkedin size={14} /></a>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container-max max-w-4xl">
          <h2 className="font-display text-3xl mb-6">Hungers Marketing at a glance</h2>
          <dl className="grid gap-4 sm:grid-cols-2">
            {ABOUT_FACTS.map((f) => (
              <div key={f.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <dt className="text-[11px] font-bold uppercase tracking-widest text-brand">{f.label}</dt>
                <dd className="mt-2 text-sm text-white/80 leading-relaxed">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <FaqSection items={ABOUT_FAQS} title="About Hungers Marketing: FAQs" subtitle="Who we are, where we work and how we deliver." />
      <CtaBanner />
    </>
  );
}
