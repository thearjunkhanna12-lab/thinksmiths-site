import type { Testimonial } from "./types";

/**
 * Deliberately EMPTY: only real quotes, collected with consent, go here. For
 * students under 18 get guardian or school consent. Sections that show quotes
 * stay hidden until this has entries.
 */
export const testimonials: Testimonial[] = [];

export const featuredTestimonials = testimonials.filter((t) => t.featured);

export function testimonialsFor(audience: Testimonial["audience"]) {
  return testimonials.filter((t) => t.audience === audience);
}
