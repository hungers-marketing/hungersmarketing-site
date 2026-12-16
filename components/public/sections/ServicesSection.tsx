import SectionHeader from '@/components/ui/SectionHeader';
import ServiceCard from '@/components/ui/ServiceCard';
import { SERVICES } from '@/data/services';

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24">
      <div className="container-max">
        <SectionHeader
          eyebrow="Services"
          title="What we build and"
          highlight="manage"
          subtitle="Shopify development, design, paid acquisition, and conversion work delivered by one team."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.slice(0, 6).map((service, index) => (
            <ServiceCard key={service.slug} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
