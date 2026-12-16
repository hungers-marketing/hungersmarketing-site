import { SlugPageParamsProps } from '@/types';
import { redirect } from 'next/navigation';

export default async function PortfolioDetailRedirectPage({ params }: SlugPageParamsProps) {
  const { slug } = await params;
  redirect(`/case-studies/${encodeURIComponent(slug)}`);
}
