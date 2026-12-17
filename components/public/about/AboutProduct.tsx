import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

export default function AboutProduct() {
  return (
    <section className="page-section">
      <div className="container-max">
        <div className="grid items-center gap-10 rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-brand">Our product</p>
            <h2 className="font-display text-3xl text-white md:text-4xl">We also build software: HungersGrowth</h2>
            <p className="mt-4 text-base leading-relaxed text-white/70">
              HungersGrowth is the business management platform we built in-house. We use it to run client projects, reports and communication, and other agencies and businesses can use it too.
            </p>
            <a href="https://hungersgrowth.com" target="_blank" rel="noopener" className="btn btn-primary mt-7">
              Explore HungersGrowth <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10">
              <Image
                src="/images/home/hungersgrowth-portal.webp"
                alt="HungersGrowth client portal with project progress, tasks and messages"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
