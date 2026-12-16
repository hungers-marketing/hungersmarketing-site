import type { ContentSection } from '@/types';

/**
 * Owner placeholders.
 *
 * Any fact we cannot verify from the repo is written into data files as
 * `{{OWNER_TO_SUPPLY: what is needed}}`. Helpers below drop those strings so a
 * placeholder never reaches a live page (HTML or RSC payload), while
 * `grep -r "OWNER_TO_SUPPLY"` over the source still lists everything the owner must provide.
 */
const PLACEHOLDER = /\{\{\s*OWNER_TO_SUPPLY\s*:[^}]*\}\}/;

export function isOwnerPlaceholder(value: string | undefined | null): boolean {
  return !value || PLACEHOLDER.test(value);
}

/** Returns only the strings that contain no owner placeholder. */
export function withoutPlaceholders<T extends string>(values: readonly T[] | undefined): T[] {
  return (values || []).filter((value) => !isOwnerPlaceholder(value));
}

/** Removes placeholder paragraphs/bullets from content sections. */
export function stripSectionPlaceholders(sections: ContentSection[] | undefined): ContentSection[] | undefined {
  return sections?.map((section) => ({
    ...section,
    paragraphs: section.paragraphs && withoutPlaceholders(section.paragraphs),
    bullets: section.bullets && withoutPlaceholders(section.bullets),
    subsections: section.subsections?.map((sub) => ({
      ...sub,
      paragraphs: sub.paragraphs && withoutPlaceholders(sub.paragraphs),
      bullets: sub.bullets && withoutPlaceholders(sub.bullets),
    })),
  })).filter((section) =>
    Boolean(section.paragraphs?.length || section.bullets?.length || section.steps?.length || section.table || section.subsections?.length),
  );
}

/** Strips placeholder text from any string field (used for intros and bios). */
export function placeholderSafe(value: string): string {
  return value.replace(new RegExp(PLACEHOLDER.source, 'g'), '').trim();
}
