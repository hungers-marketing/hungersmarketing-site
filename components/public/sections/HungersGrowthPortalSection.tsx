import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ChartColumn, ListChecks, MessageSquare, Users } from 'lucide-react';

/**
 * Real screenshot of the HungersGrowth client portal (16:10 works best).
 * Set to null to show the branded frame until a screenshot is added.
 */
const PORTAL_SCREENSHOT: string | null = '/images/home/hungersgrowth-portal.webp';

const POINTS = [
  { icon: Users, title: 'Dedicated team', text: 'An account team assigned to your brand.' },
  { icon: ListChecks, title: 'Live progress', text: 'Tasks and project stages, updated by the team.' },
  { icon: ChartColumn, title: 'One place for everything', text: 'Reports, files and invoices together.' },
  { icon: MessageSquare, title: 'Direct messages', text: 'Talk to your team, no lost email threads.' },
];

function PortalVisual() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#121212]">
      <div className="flex items-center gap-2 border-b border-white/10 bg-[#161616] px-3.5 py-2">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
        </span>
        <span className="truncate text-[11px] text-white/60">app.hungersgrowth.com</span>
      </div>
      <div className="relative aspect-[16/10] w-full bg-[#0A0A0A]">
        {PORTAL_SCREENSHOT ? (
          <Image
            src={PORTAL_SCREENSHOT}
            alt="HungersGrowth client portal showing project tasks, reports and messages"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-top"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-4">
            <Image src="/brand/hungers-mark.svg" alt="" width={64} height={64} />
            <span className="text-sm tracking-[0.2em] text-white/70">HUNGERSGROWTH</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function HungersGrowthPortalSection() {
  return (
    <section className="home-section">
      <div className="container-max grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <PortalVisual />
        </div>

        <div className="lg:col-span-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-brand">
            Built in-house · HungersGrowth
          </p>
          <h2 className="font-display text-3xl text-white md:text-4xl lg:text-5xl">
            Your project, run from our own platform
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-white/70">
            We built HungersGrowth, our business management platform, to run client work properly. Every client gets a portal with their dedicated team, so you always know what is being done, what is next and how your store is performing.
          </p>

          <dl className="mt-8 grid gap-x-8 sm:grid-cols-2">
            {POINTS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="border-t border-white/10 py-4">
                <Icon size={20} className="mb-2.5 text-brand" aria-hidden="true" />
                <dt className="text-sm font-medium text-white">{title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-white/60">{text}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="https://hungersgrowth.com"
              target="_blank"
              rel="noopener"
              className="btn btn-primary"
            >
              Explore HungersGrowth <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <Link href="/book-a-call" className="btn btn-ghost">
              Book a call <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
