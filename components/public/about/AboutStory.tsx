import Image from 'next/image';
import { SERVICES_OVERVIEW_IMAGES } from '@/data/services/images';

const TIMELINE = [
  {
    when: '2022',
    title: 'Started as a Shopify studio',
    text: 'Ali Raza starts Hungers Marketing in Lahore, building custom Shopify stores for ecommerce brands.',
  },
  {
    when: 'Next',
    title: 'Store and ads under one roof',
    text: 'Clients asked us to grow the stores we built, so design, Meta and Google ads, SEO and email joined the team.',
  },
  {
    when: '2026',
    title: 'UK company in Wolverhampton',
    text: 'Hungers Marketing Ltd is registered in the UK, giving UK, USA and UAE clients a local company to work with.',
  },
  {
    when: 'Today',
    title: 'Our own platform, HungersGrowth',
    text: 'We built HungersGrowth, our business management platform, to run client projects, reporting and communication.',
  },
];

export default function AboutStory() {
  const img = SERVICES_OVERVIEW_IMAGES.team;
  return (
    <section className="page-section">
      <div className="container-max grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-brand">Our story</p>
          <h2 className="font-display text-3xl text-white md:text-4xl">
            Built to connect Shopify and paid media
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70">
            Most ecommerce brands are not held back by their product, but by a store and marketing that do not work together. We started Hungers Marketing to fix that.
          </p>
          <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
            <Image src={img.src} alt={img.alt} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
          </div>
        </div>

        <ol className="relative lg:col-span-7 lg:pt-2">
          {TIMELINE.map((step, i) => (
            <li key={step.title} className="relative flex gap-6 pb-10 last:pb-0">
              {i < TIMELINE.length - 1 && (
                <span className="absolute left-[7px] top-5 h-full w-px bg-white/10" aria-hidden="true" />
              )}
              <span className="relative mt-1.5 h-[15px] w-[15px] shrink-0 rounded-full border-2 border-brand bg-[#0A0A0A]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">{step.when}</p>
                <h3 className="mt-1.5 text-xl text-white">{step.title}</h3>
                <p className="mt-2 max-w-[55ch] text-sm leading-relaxed text-white/65 sm:text-base">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
