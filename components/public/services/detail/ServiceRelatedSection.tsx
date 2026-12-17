import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface RelatedLinkItem {
  title: string;
  description: string;
  href: string;
}

interface ServiceRelatedSectionProps {
  posts: RelatedLinkItem[];
}

export default function ServiceRelatedSection({ posts }: ServiceRelatedSectionProps) {
  if (!posts.length) return null;
  return (
    <section className="page-section pb-24 lg:pb-12">
      <div className="container-max">
        {posts.length ? (
          <div>
            <p className="text-xs uppercase tracking-widest text-brand mb-3">Related reading</p>
            <h2 className="font-display text-2xl text-white sm:text-3xl mb-6">
              Practical guides from our team
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {posts.map((post) => (
                <Link
                  key={post.href}
                  href={post.href}
                  className="group rounded-xl border border-white/10 bg-[#121212] p-5 transition-colors hover:border-white/25 hover:bg-[#161616]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-base text-white">{post.title}</h3>
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-brand transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-white/60 line-clamp-3 sm:text-sm">
                    {post.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
