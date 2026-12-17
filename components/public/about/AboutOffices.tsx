import { MapPin } from 'lucide-react';
import { SITE } from '@/constants/site';

const OFFICES = [
  {
    city: 'Wolverhampton, UK',
    label: 'Registered UK office',
    address: SITE.locationUK,
    text: 'Hungers Marketing Ltd, our UK company for UK, USA and UAE clients.',
  },
  {
    city: 'Lahore, Pakistan',
    label: 'Head office and delivery team',
    address: SITE.locationPK,
    text: 'Where our designers, developers and marketers build and run your projects.',
  },
];

export default function AboutOffices() {
  return (
    <section className="page-section">
      <div className="container-max">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-brand">Where we work</p>
          <h2 className="font-display text-3xl text-white md:text-4xl">Two offices, one team</h2>
          <p className="mt-4 text-base leading-relaxed text-white/70">
            Every project is delivered remotely, with working hours that overlap UK, UAE and US client hours.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {OFFICES.map((office) => (
            <div key={office.city} className="rounded-2xl border border-white/10 bg-[#121212] p-7 sm:p-8">
              <MapPin size={22} className="text-brand" aria-hidden="true" />
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-white/50">{office.label}</p>
              <h3 className="mt-1.5 text-2xl text-white">{office.city}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65">{office.text}</p>
              <address className="mt-5 border-t border-white/10 pt-5 text-sm not-italic text-white/50">
                {office.address}
              </address>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
