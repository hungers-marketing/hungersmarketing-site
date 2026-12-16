import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import PortfolioCard from '@/components/ui/PortfolioCard';
import { getFeaturedPortfolio } from '@/data/portfolio';

export default function PortfolioPreviewSection() {
  const featured = getFeaturedPortfolio(3);

  return (
    <section className="border-t border-white/10 py-16 md:py-24">
      <div className="container-max">
        <SectionHeader
          eyebrow="Selected work"
          title="Recent Shopify and"
          highlight="growth projects"
          subtitle="Custom storefronts, paid media systems, and full-stack builds for ecommerce brands across the UK, US and UAE."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((item, index) => (
            <PortfolioCard key={item.id} item={item} index={index} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/case-studies" className="btn btn-ghost">
            View all case studies <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
