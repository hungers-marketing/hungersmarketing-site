import type { ReactNode } from "react";

/** One section of a case study: heading on the left, content on the right. */
export default function CaseStudyRow({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <div className="grid gap-6 border-t border-white/10 py-12 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <h2 className="font-display text-2xl text-white sm:text-3xl">{title}</h2>
        {intro && <p className="mt-3 text-sm leading-relaxed text-white/55">{intro}</p>}
      </div>
      <div className="lg:col-span-8">{children}</div>
    </div>
  );
}

export function Paragraphs({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <div className="space-y-4 text-base leading-relaxed text-white/70">
      {text.split(/\n\n+/).map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

/** Splits "Title: body" into its two parts when the title is short. */
export function splitTitle(text: string): { title?: string; body: string } {
  const i = text.indexOf(": ");
  if (i > 0 && i < 60) return { title: text.slice(0, i), body: text.slice(i + 2) };
  return { body: text };
}
