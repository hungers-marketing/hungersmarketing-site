import SectionHeader from '@/components/ui/SectionHeader';
import ServiceCard from '@/components/ui/ServiceCard';
import { SERVICES } from '@/data/services';

export default function ServicesSection() {
  return (
    <section id="services" className="home-section">
      <div className="container-max">
        <SectionHeader
          eyebrow="Services"
          title="What we build and"
          highlight="manage"
          subtitle="Shopify development, marketplace management, design, performance marketing, web and app development delivered by one team."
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
