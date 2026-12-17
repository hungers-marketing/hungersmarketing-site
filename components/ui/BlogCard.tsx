"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeInUp, viewportOnce } from "@/styles/motion";
import { formatDate } from "@/lib/utils";
import type { BlogPost } from "@/types";

export default function BlogCard({
  post,
  index = 0,
}: {
  post: BlogPost;
  index?: number;
}) {
  return (
    <motion.article
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ delay: (index % 3) * 0.06 }}
      className="group h-full">
      <Link
        href={`/blog/${post.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121212] transition-colors hover:border-white/20">
        <div className="relative aspect-[16/10] overflow-hidden bg-[#0A0A0A]">
          <Image
            src={post.coverImage}
            alt={`${post.title} ecommerce marketing blog guide`}
            title={post.title}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
            {post.category}
          </p>
          <h3 className="mt-2 font-display text-lg leading-snug text-white transition-colors group-hover:text-brand">
            {post.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/55">
            {post.excerpt}
          </p>
          <p className="mt-auto pt-5 text-xs text-white/50">
            {formatDate(post.publishedAt)} · {post.readTime} min read
          </p>
        </div>
      </Link>
    </motion.article>
  );
}
