import TestimonialCard from '@/components/ui/TestimonialCard';
import { TESTIMONIALS } from '@/data/testimonials';

/** Client reviews grid backed by data/testimonials.ts. */
export default function ReviewsList({ limit, heading = 'What clients say' }: { limit?: number; heading?: string }) {
  const reviews = typeof limit === 'number' ? TESTIMONIALS.slice(0, limit) : TESTIMONIALS;
  if (!reviews.length) return null;
  return (
    <section className="py-12">
      <div className="container-max">
        <h2 className="font-display text-3xl sm:text-4xl mb-8">{heading}</h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <TestimonialCard
              key={`${review.name}-${review.company ?? index}`}
              testimonial={review}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
