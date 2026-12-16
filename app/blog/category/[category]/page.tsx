import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogCard from '@/components/ui/BlogCard';
import { BLOG_CATEGORIES, BLOG_POSTS } from '@/data/blog';
import { createMetadata } from '@/lib/seo';

const categories = BLOG_CATEGORIES.filter((category) => category !== 'All');

function toSlug(category: string) {
  return category.toLowerCase().replace(/\s+/g, '-');
}

function fromSlug(slug: string) {
  return categories.find((category) => toSlug(category) === slug);
}

export function generateStaticParams() {
  return categories.map((category) => ({ category: toSlug(category) }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const label = fromSlug(category);
  if (!label) return {};

  return createMetadata({
    path: `/blog/category/${category}`,
    title: `${label} Articles for Ecommerce`,
    // Thin listing pages: kept crawlable for links but out of the index and sitemap.
    noindex: true,
    description: `Every ${label} article on the Hungers Marketing blog: practical guides for Shopify and ecommerce teams in the UK, US and UAE, reviewed by our team.`,
  });
}

export default async function BlogCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const label = fromSlug(category);
  if (!label) return notFound();

  const posts = BLOG_POSTS.filter((post) => post.category === label);

  return (
    <>
      <section className="bg-[#0A0A0A] relative overflow-hidden">
        <div className="blog-page relative text-center">
          <div className="inline-block px-3 py-1 rounded-full surface-card text-[11px] uppercase tracking-widest mb-5">Blog Category</div>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[0.95] max-w-4xl mx-auto">{label} Articles</h1>
          <p className="mt-7 text-white/65 text-base sm:text-lg max-w-2xl mx-auto">
            Practical {label.toLowerCase()} guides for ecommerce and Shopify teams growing in the UK and global markets.
          </p>
        </div>
      </section>

      <section>
        <div className="blog-page grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {posts.map((post, index) => <BlogCard key={post.slug} post={post} index={index} />)}
        </div>
      </section>
    </>
  );
}
