import { ClipboardCheck, KeyRound, LineChart, MessageSquareText } from 'lucide-react';

const PRINCIPLES = [
  {
    icon: ClipboardCheck,
    title: 'Scope in writing',
    text: 'Every project starts with an agreed scope, timeline and price, so you know exactly what you are paying for.',
  },
  {
    icon: MessageSquareText,
    title: 'Weekly updates',
    text: 'A named lead and a written update every week. Work is reviewed on staging before anything goes live.',
  },
  {
    icon: LineChart,
    title: 'Measured on your sales',
    text: 'We judge our work by your store revenue and conversion data, not vanity metrics.',
  },
  {
    icon: KeyRound,
    title: 'You own everything',
    text: 'Stores, ad accounts, analytics and code sit in your accounts and belong to you on final payment.',
  },
];

export default function AboutPrinciples() {
  return (
    <section className="page-section">
      <div className="container-max">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-brand">How we work</p>
          <h2 className="font-display text-3xl text-white md:text-4xl">
            Clear scope, clear numbers, nothing hidden
          </h2>
        </div>
        <div className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="border-t border-white/10 py-6">
              <Icon size={22} className="mb-4 text-brand" aria-hidden="true" />
              <h3 className="text-lg text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
