import NewsletterForm from '@/components/ui/NewsletterForm';

export default function BlogNewsletterStrip() {
  return (
    <div className="mt-16 grid items-center gap-6 rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-10 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">Newsletter</p>
        <h2 className="mt-2 font-display text-2xl text-white sm:text-3xl">Get new playbooks by email</h2>
        <p className="mt-2 text-sm leading-relaxed text-white/60">
          Shopify, ads and growth guides from our team, when a new one is published. No spam, unsubscribe any time.
        </p>
      </div>
      <div className="lg:col-span-5">
        <NewsletterForm />
      </div>
    </div>
  );
}
