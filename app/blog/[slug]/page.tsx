import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BLOG_POSTS, getBlogBySlug } from '@/data/blog';
import { BLOG_SEO } from '@/lib/seo';
import BlogDetailContent from '@/components/public/blog/BlogDetailContent';
import type { SlugPageParamsProps } from '@/types';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: SlugPageParamsProps): Promise<Metadata> {
  const { slug } = await params;
  return BLOG_SEO[slug] || {};
}

export default async function BlogDetailPage({ params }: SlugPageParamsProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    notFound();
  }
  return <BlogDetailContent post={post} />;
}
