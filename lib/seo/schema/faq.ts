import type { FAQPage, WithContext } from 'schema-dts';
import type { FaqItemEntry } from '@/types/seo.types';

export function buildFaqSchema(items: FaqItemEntry[]): WithContext<FAQPage> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
