import type { ProfilePage, WithContext } from 'schema-dts';
import { SITE_NAME, SITE_URL } from '@/constants/seo';
import type { AuthorProfile } from '@/types/seo.types';

export function buildAuthorSchema(author: AuthorProfile): WithContext<ProfilePage> {
  const authorUrl = author.url.startsWith('http') ? author.url : `${SITE_URL}${author.url}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${authorUrl}/#profile`,
    url: authorUrl,
    name: `${author.name} Profile | ${SITE_NAME}`,
    mainEntity: {
      '@type': 'Person',
      '@id': `${authorUrl}/#person`,
      name: author.name,
      jobTitle: author.role,
      description: author.bio,
      image: author.image.startsWith('http') ? author.image : `${SITE_URL}${author.image}`,
      url: authorUrl,
      worksFor: {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
      },
      sameAs: author.socials
        ? Object.values(author.socials).filter((url): url is string => Boolean(url))
        : [],
    },
  };
}
