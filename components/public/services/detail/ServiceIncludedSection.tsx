import Link from 'next/link';
import Image from 'next/image';
import type { ServiceImage } from '@/data/services/images';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { BLOG_POSTS } from '@/data/blog';
import type { ServiceIncludedItem } from '@/types';

interface ServiceIncludedSectionProps {
  shortTitle: string;
  items: ServiceIncludedItem[];
  images?: [ServiceImage, ServiceImage];
}

export default function ServiceIncludedSection({
  shortTitle,
  items,
  images,
}: ServiceIncludedSectionProps) {
  return (
    <section id="included" className="page-section scroll-mt-32">
      <div className="container-max">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-widest text-brand mb-3">What&apos;s included</p>
          <h2 className="font-display text-3xl text-white sm:text-4xl">
            Core deliverables in {shortTitle}
          </h2>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.flatMap((item, idx) => {
            const linkedPost = item.blogSlug
              ? BLOG_POSTS.find((post) => post.slug === item.blogSlug)
              : undefined;
            const isFeatured = idx === 0 || idx === 3;
            const photo = (img: ServiceImage, wide: boolean) => (
              <div
                key={img.src}
                className={`relative min-h-[240px] overflow-hidden rounded-2xl border border-white/10 bg-[#121212] ${
                  wide ? 'md:col-span-2 aspect-[16/9] md:aspect-auto' : 'aspect-square md:aspect-auto'
                }`}
              >
                <Image src={img.src} alt={img.alt} fill sizes={wide ? '(max-width: 1024px) 100vw, 66vw' : '(max-width: 768px) 100vw, 33vw'} className="object-cover" />
              </div>
            );
            const card = (
              <div
                key={item.title}
                className={`flex flex-col justify-between rounded-2xl border border-white/10 p-6 ${
                  isFeatured ? 'bg-[#161616]' : 'bg-[#121212]'
                }`}
              >
                <div>
                  <div className="mb-3 flex items-center gap-2 text-brand">
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span className="text-xs text-white/50">0{idx + 1}</span>
                  </div>
                  <h3 className="font-display text-lg text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                    {item.outcome}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-white/55 sm:text-sm">
                    {item.detail}
                  </p>
                </div>

                {linkedPost ? (
                  <div className="mt-5 pt-3 border-t border-white/10">
                    <Link
                      href={`/blog/${linkedPost.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs text-brand hover:text-brand-hover hover:underline sm:text-sm"
                    >
                      <span>Read guide: {linkedPost.title}</span>
                      <ArrowUpRight size={14} className="shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                ) : null}
              </div>
            );
            if (images && idx === 1) return [card, photo(images[0], false)];
            if (images && idx === 2) return [photo(images[1], true), card];
            return [card];
          })}
        </div>
      </div>
    </section>
  );
}
