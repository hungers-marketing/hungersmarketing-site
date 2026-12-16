import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Clock } from 'lucide-react';
import JsonLd from '@/components/seo/JsonLd';
import RelatedLinks from '@/components/common/RelatedLinks';
import SectionHeader from '@/components/ui/SectionHeader';
import BlogCard from '@/components/ui/BlogCard';
import CtaBanner from '@/components/public/sections/CtaBanner';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import FaqSection from '@/components/seo/FaqSection';
import TableOfContents from '@/components/seo/TableOfContents';
import { getBlogBySlug, getRelatedPosts } from '@/data/blog';
import { getPublishedServiceBySlug } from '@/data/services';
import { articleSchema } from '@/lib/schema';
import { formatDate } from '@/lib/utils';
import type { BlogPost } from '@/types';

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 80);
}

function formatInline(text: string): string {
  return text
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

/**
 * Minimal markdown renderer. The page already has its own H1, so a leading "# Title"
 * line is dropped and any other "# " heading becomes an H2 (one H1 per page).
 * H2/H3 get ids for the table of contents.
 */
function renderMarkdown(md: string, title: string) {
  const headings: { id: string; text: string; level: 2 | 3 }[] = [];
  const used = new Set<string>();
  const uniqueId = (text: string) => {
    let id = slugifyHeading(text) || 'section';
    let n = 2;
    while (used.has(id)) id = `${slugifyHeading(text)}-${n++}`;
    used.add(id);
    return id;
  };
  const lines = md.split('\n');
  const firstContent = lines.findIndex((l) => l.trim() !== '');
  if (firstContent >= 0 && lines[firstContent].startsWith('# ')) lines.splice(firstContent, 1);

  const html = lines
    .map((line) => {
      const imageMatch = line.match(/^!\[(.+?)\]\((.+?)\)$/);
      if (imageMatch) {
        const [, alt, src] = imageMatch;
        return `<figure class="blog-chart"><img src="${src}" alt="${alt}" width="1200" height="675" loading="lazy" decoding="async" style="width:100%;height:auto;" /><figcaption>${alt}</figcaption></figure>`;
      }
      const heading = line.match(/^(#{1,3}) (.+)$/);
      if (heading) {
        const level = heading[1].length === 3 ? 3 : 2;
        const text = heading[2].replace(/\*\*/g, '');
        if (text.trim() === title.trim()) return '';
        const id = uniqueId(text);
        headings.push({ id, text, level });
        return `<h${level} id="${id}">${formatInline(heading[2])}</h${level}>`;
      }
      if (line.startsWith('- ')) return `<li>${formatInline(line.slice(2))}</li>`;
      if (/^\d+\. /.test(line)) return `<li>${formatInline(line.replace(/^\d+\. /, ''))}</li>`;
      if (line.trim() === '') return '';
      return `<p>${formatInline(line)}</p>`;
    })
    .join('\n')
    .replace(/(<li>[^]*?<\/li>\s*)+/g, (m) => `<ul>${m}</ul>`);
  return { html, headings };
}

interface Props {
  slug?: string;
  post?: BlogPost;
}

export default function BlogDetailContent({ slug, post }: Props) {
  const p = post || (slug ? getBlogBySlug(slug) : null);
  if (!p) notFound();
  const related = getRelatedPosts(p.slug, 3);
  const { html, headings } = renderMarkdown(p.content, p.title);
  const wordCount = p.content.split(/\s+/).length;
  const updated = p.dateModified || p.publishedAt;
  const relatedServices = (p.relatedServices || [])
    .map((serviceSlug) => getPublishedServiceBySlug(serviceSlug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service))
    .map((service) => ({
      title: service.primaryKeyword
        ? service.primaryKeyword.replace(/^\w/, (c) => c.toUpperCase())
        : service.title,
      description: service.shortDesc,
      href: `/services/${service.slug}`,
    }));

  return (
    <>
      <JsonLd schema={articleSchema(p)} />
      <section className="bg-[#0A0A0A] relative overflow-hidden">
        <div className="blog-detail relative">
          <Breadcrumbs items={[{ name: 'Blog', path: '/blog' }, { name: p.title, path: `/blog/${p.slug}` }]} className="mb-6" />
          <span className="inline-block px-3 py-1 rounded-full bg-brand/15 text-brand text-[11px] uppercase tracking-widest font-bold mb-5">{p.category}</span>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl leading-[1.05]">{p.title}</h1>
          <p className="mt-5 text-white/65 text-base sm:text-lg">{p.excerpt}</p>
          <div className="mt-8 flex items-center gap-4 flex-wrap text-sm">
            <div className="flex items-center gap-2.5">
              <Image src={p.author.avatar} alt={p.author.name} width={36} height={36} className="w-9 h-9 rounded-full object-cover" />
              <div><Link href="/author/ali-raza" className="text-white font-semibold hover:text-brand">{p.author.name}</Link><div className="text-white/60 text-xs">{p.author.role}</div></div>
            </div>
            <div className="flex items-center gap-3 text-white/60 text-xs flex-wrap">
              <span>Published <time dateTime={p.publishedAt}>{formatDate(p.publishedAt)}</time></span>
              <span>Updated <time dateTime={updated}>{formatDate(updated)}</time></span>
              <span className="flex items-center gap-1"><Clock size={11} aria-hidden="true" /> {p.readTime} min read</span>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="blog-detail">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-12">
            <Image src={p.coverImage} alt={p.title} fill priority sizes="(max-width: 820px) 100vw, 820px" className="object-cover" />
          </div>
          {wordCount >= 1200 ? <TableOfContents headings={headings} /> : null}
          <article className="prose-blog max-w-none" dangerouslySetInnerHTML={{ __html: html }} />
          <div className="mt-10 flex flex-wrap gap-2">
            {p.tags.map((t) => (<span key={t} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/70">#{t}</span>))}
          </div>
        </div>
      </section>
      {p.faqs?.length ? <FaqSection items={p.faqs} title="Frequently asked questions" subtitle="" /> : null}
      <RelatedLinks eyebrow="Related service" title="Get help with this from our team" items={relatedServices} />

      <section className="py-12">
        <div className="container-max">
          <SectionHeader eyebrow="Related Reads" title="Keep" highlight="Reading" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {related.map((r, i) => (<BlogCard key={r.slug} post={r} index={i} />))}
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
