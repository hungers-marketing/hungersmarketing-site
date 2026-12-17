import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import type { BlogPost } from '@/types';

export default function BlogFeaturedCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group grid overflow-hidden rounded-2xl border border-white/10 bg-[#121212] transition-colors hover:border-white/20 lg:grid-cols-12"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#0A0A0A] lg:col-span-7 lg:aspect-auto lg:min-h-[380px]">
        <Image
          src={post.coverImage}
          alt={`${post.title} ecommerce marketing blog guide`}
          fill
          unoptimized
          priority
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
          Latest · {post.category}
        </p>
        <h2 className="mt-3 font-display text-2xl leading-tight text-white transition-colors group-hover:text-brand sm:text-3xl">
          {post.title}
        </h2>
        <p className="mt-4 line-clamp-3 text-base leading-relaxed text-white/65">{post.excerpt}</p>
        <p className="mt-6 text-xs text-white/50">
          {formatDate(post.publishedAt)} · {post.readTime} min read
        </p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white">
          Read the article
          <ArrowRight size={16} className="text-brand transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
