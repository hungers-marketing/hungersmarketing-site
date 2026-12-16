import type { Metadata } from 'next';
import { SERVICES, getServiceBySlug } from '@/data/services';
import { SERVICE_SEO } from '@/lib/seo';
import ServiceDetailContent from '@/components/public/services/ServiceDetailContent';

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getServiceBySlug(slug);
  if (!s) return {};
  return SERVICE_SEO[s.slug] || {};
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ServiceDetailContent slug={slug} />;
}
