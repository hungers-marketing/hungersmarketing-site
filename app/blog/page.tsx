import type { Metadata } from 'next';
import { PAGE_SEO } from '@/lib/seo';
import BlogListContent from '@/components/public/blog/BlogListContent';

export const metadata: Metadata = PAGE_SEO.blog || {
  title: 'Blog & Insights | Hungers Marketing',
  description: 'Playbooks, frameworks, and behind-the-scenes notes for e-commerce growth.',
};

export default function BlogPage() {
  return <BlogListContent />;
}
