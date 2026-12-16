import type { BlogPosting, WithContext } from 'schema-dts';
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from '@/constants/seo';
import type { BlogPost } from '@/types';

export function buildBlogPostingSchema(post: BlogPost): WithContext<BlogPosting> {
  const postUrl = `${SITE_URL}/blog/${post.slug}`;
  const authorName =
    typeof post.author === 'string'
      ? post.author
      : (post.author as { name?: string } | undefined)?.name || 'Ali Raza';
  const authorSlug = authorName.toLowerCase().replace(/\s+/g, '-');
  const authorUrl = `${SITE_URL}/author/${authorSlug}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${postUrl}/#article`,
    isPartOf: {
      '@type': 'Blog',
      '@id': `${SITE_URL}/blog/#blog`,
      name: `${SITE_NAME} Blog`,
    },
    headline: post.title,
    description: post.excerpt,
    url: postUrl,
    mainEntityOfPage: postUrl,
    datePublished: post.publishedAt,
    dateModified: post.dateModified || post.publishedAt,
    inLanguage: 'en-GB',
    image: post.coverImage
      ? post.coverImage.startsWith('http')
        ? post.coverImage
        : `${SITE_URL}${post.coverImage}`
      : DEFAULT_OG_IMAGE,
    author: {
      '@type': 'Person',
      '@id': `${authorUrl}/#person`,
      name: authorName,
      url: authorUrl,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/brand/hungers-marketing-light-876w.png`,
      },
    },
  };
}
