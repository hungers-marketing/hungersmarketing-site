import React from 'react';

interface JsonLdProps {
  schema: unknown;
}

export default function JsonLd({ schema }: JsonLdProps) {
  if (!schema) return null;

  const schemaData = Array.isArray(schema)
    ? {
        '@context': 'https://schema.org',
        '@graph': schema.map((item) => {
          if (item && typeof item === 'object' && '@context' in item) {
            const copy = { ...(item as Record<string, unknown>) };
            delete copy['@context'];
            return copy;
          }
          return item;
        }),
      }
    : schema;

  // Escaping '<' prevents XSS script injection in server-rendered JSON-LD
  const jsonString = JSON.stringify(schemaData).replace(/</g, '\\u003c');

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonString }}
    />
  );
}
