"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, ArrowUpRight } from "lucide-react";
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
      className="group surface-card rounded-2xl overflow-hidden card-hover">
      <Link href={`/blog/${post.slug}`} className="block">
        <div className="relative h-44 overflow-hidden sm:h-48">
          <Image
            src={post.coverImage}
            alt={`${post.title} ecommerce marketing blog guide`}
            title={post.title}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold bg-black/60 text-brand border border-brand/30">
            {post.category}
          </span>
        </div>
        <div className="p-4 sm:p-5">
          <div className="mb-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-white/60">
            <span>{formatDate(post.publishedAt)}</span>
            <span className="flex items-center gap-1">
              <Clock size={11} /> {post.readTime} min read
            </span>
          </div>
          <h3 className="font-display text-lg text-white mb-2 leading-tight group-hover:text-brand transition-colors">
            {post.title}
          </h3>
          <p className="text-white/55 text-sm leading-relaxed line-clamp-2">
            {post.excerpt}
          </p>
          <div className="flex items-center gap-1.5 mt-4 text-brand text-xs font-semibold">
            Read more{" "}
            <ArrowUpRight
              size={12}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
