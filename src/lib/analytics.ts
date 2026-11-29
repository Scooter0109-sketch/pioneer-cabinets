"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

type EventName =
  | "generate_lead"
  | "visualizer_upload"
  | "visualizer_generate"
  | "visualizer_complete"
  | "visualizer_email_unlock"
  | "visualizer_download"
  | "cta_click";

/** Sends a GA4 event (no-op when analytics is not configured). */
export function track(event: EventName, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", event, params);
}

/** Fires the Google Ads lead conversion, if configured. */
export function trackLeadConversion(value?: number) {
  const id = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
  const label = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL;
  if (!id || !label || typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "conversion", { send_to: `${id}/${label}`, value, currency: "USD" });
}
