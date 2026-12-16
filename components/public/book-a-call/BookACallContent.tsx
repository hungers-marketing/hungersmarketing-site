import { ArrowRight, CalendarCheck, ShieldCheck, Video } from 'lucide-react';
import BookingForm from '@/components/public/booking/BookingForm';

const trust = [
  'Shopify and ecommerce specialists',
  'Meta, Google, SEO, and CRO strategy',
  'Google Meet link sent automatically',
];

export default function BookACallContent() {
  return (
    <section className="relative overflow-hidden bg-[#0A0A0A] py-16 md:py-24">
      <div className="container-max relative grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="mb-6 inline-flex items-center rounded-full surface-card px-3 py-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-white/85">
              Free Growth Audit
            </span>
          </div>

          <h1 className="font-display text-4xl leading-[0.98] text-white sm:text-5xl lg:text-6xl">
            Book a Free <span className="text-brand">Strategy Call</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
            Let&apos;s discuss your Shopify store, marketing strategy, website
            development, or business growth goals.
          </p>

          <div className="mt-8 space-y-4">
            {trust.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/[0.075] p-4">
                <ShieldCheck className="text-brand" size={19} />
                <span className="text-sm font-semibold text-white/80">
                  {item}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-white/20 bg-white/[0.075] p-4">
              <CalendarCheck className="mb-3 text-brand" size={22} />
              <div className="font-accent text-3xl text-white">30m</div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-white/60">
                Most booked
              </div>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/[0.075] p-4">
              <Video className="mb-3 text-brand" size={22} />
              <div className="font-accent text-3xl text-white">Meet</div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-white/60">
                Auto link
              </div>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/[0.075] p-4">
              <ArrowRight className="mb-3 text-brand" size={22} />
              <div className="font-accent text-3xl text-white">Free</div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-white/60">
                No obligation
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <BookingForm />
        </div>
      </div>
    </section>
  );
}
