export const budgetOptions = [
  "Under $10,000",
  "$10,000 – $20,000",
  "$20,000 – $35,000",
  "$35,000 – $50,000",
  "$50,000+",
  "Not sure yet",
] as const;

export const timelineOptions = ["As soon as possible", "1 – 3 months", "3 – 6 months", "6+ months", "Just exploring"] as const;

export const contactOptions = ["Phone", "Email", "Text message"] as const;

export const LEAD_LIMITS = {
  maxPhotos: 5,
  maxPhotoBytes: 10 * 1024 * 1024,
  maxDetails: 2000,
};
