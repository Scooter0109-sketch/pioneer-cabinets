/**
 * ⚠️ PLACEHOLDER TESTIMONIALS — NOT REAL REVIEWS
 * Replace with authentic customer reviews (with the customer's permission)
 * and set `placeholder: false`. Never publish invented reviews.
 */
export type Testimonial = {
  quote: string;
  name: string;
  detail: string;
  placeholder: boolean;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Placeholder review. Replace this text with an authentic customer review describing their experience with design, quality and service.",
    name: "Customer Name",
    detail: "City · Project type",
    placeholder: true,
  },
  {
    quote:
      "Placeholder review. A second authentic review goes here — ideally one that mentions the consultation and how the finished kitchen turned out.",
    name: "Customer Name",
    detail: "City · Project type",
    placeholder: true,
  },
  {
    quote:
      "Placeholder review. Use a third genuine review here, for example from a Google Business Profile review the customer agreed to share.",
    name: "Customer Name",
    detail: "City · Project type",
    placeholder: true,
  },
];
