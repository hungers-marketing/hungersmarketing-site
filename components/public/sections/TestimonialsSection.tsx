'use client';

import { useState } from 'react';
import TestimonialCard from '@/components/ui/TestimonialCard';
import SectionHeader from '@/components/ui/SectionHeader';
import { TESTIMONIALS } from '@/data/testimonials';

export default function TestimonialsSection() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? TESTIMONIALS : TESTIMONIALS.slice(0, 6);

  return (
    <section className="border-t border-white/10 py-16 md:py-24">
      <div className="container-max">
        <SectionHeader
          eyebrow="Client reviews"
          title="What ecommerce teams"
          highlight="say"
          subtitle="Feedback from founders and marketing leads across the UK, US and UAE."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((testimonial, index) => (
            <TestimonialCard
              key={`${testimonial.name}-${testimonial.company ?? index}`}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>

        {TESTIMONIALS.length > 6 ? (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="btn btn-ghost"
            >
              {showAll ? 'Show fewer reviews' : `Show all ${TESTIMONIALS.length} reviews`}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
