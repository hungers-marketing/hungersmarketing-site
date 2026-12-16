import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/seo/JsonLd';
import BlogCard from '@/components/ui/BlogCard';
import { BLOG_POSTS } from '@/data/blog';
import { absoluteUrl, createMetadata } from '@/lib/seo';
import { AUTHORS } from '@/data/authors';
import { withoutPlaceholders } from '@/lib/placeholders';
import Breadcrumbs from '@/components/seo/Breadcrumbs';

const author = AUTHORS['ali-raza'];
const bio = withoutPlaceholders([author.bio])[0]
  || 'Ali Raza founded Hungers Marketing and leads its Shopify development and ecommerce growth work for UK, US and UAE brands.';

export const metadata: Metadata = createMetadata({
  path: '/author/ali-raza',
  title: 'Ali Raza, Founder and Shopify Developer',
  description: 'Ali Raza is the founder of Hungers Marketing and a Shopify developer. Read his articles on Shopify development, CRO, SEO and DTC ecommerce growth.',
});

export default function AliRazaAuthorPage() {
  const posts = BLOG_POSTS;
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Ali Raza',
    jobTitle: 'Founder & Shopify Developer',
    description: bio,
    image: author.image,
    worksFor: { '@type': 'Organization', '@id': absoluteUrl('/#organization'), name: 'Hungers Marketing' },
    url: absoluteUrl('/author/ali-raza'),
    sameAs: ['https://www.linkedin.com/in/alirazaaofficial/'],
  };

  return (
    <>
      <JsonLd schema={personSchema} />
      <section className="py-12 bg-[#0A0A0A] relative overflow-hidden">
        <div className="container-max"><Breadcrumbs items={[{ name: 'Blog', path: '/blog' }, { name: 'Ali Raza', path: '/author/ali-raza' }]} className="mb-6" /></div>
        <div className="container-max grid gap-8 md:grid-cols-[180px_1fr] md:items-center">
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10">
            <Image src={author.image} alt="Ali Raza, founder of Hungers Marketing" fill sizes="180px" className="object-cover" />
          </div>
          <div>
            <Link href="/blog" className="text-xs font-bold uppercase tracking-widest text-brand">Blog Authors</Link>
            <h1 className="mt-3 font-display text-4xl sm:text-6xl leading-[0.95]">Ali Raza</h1>
            <p className="mt-4 max-w-2xl text-white/65 leading-relaxed">
              {bio}
            </p>
            <a href="https://www.linkedin.com/in/alirazaaofficial/" target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6">
              View LinkedIn
            </a>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container-max">
          <h2 className="font-display text-3xl mb-6">Articles written or reviewed by Ali Raza</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {posts.map((post, index) => <BlogCard key={post.slug} post={post} index={index} />)}
          </div>
        </div>
      </section>
    </>
  );
}
