import "server-only";

/** Server-side configuration helpers. Never import from client components. */
export const env = {
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  supabaseServiceKey: process.env.SUPABASE_SERVICE_ROLE_KEY || "",
  openaiKey: process.env.OPENAI_API_KEY || "",
  openaiModel: process.env.OPENAI_IMAGE_MODEL || "gpt-image-1.5",
  openaiQuality: (process.env.OPENAI_IMAGE_QUALITY || "high") as "low" | "medium" | "high",
  openaiInputFidelity: process.env.OPENAI_INPUT_FIDELITY ?? "high",
  resendKey: process.env.RESEND_API_KEY || "",
  leadTo: process.env.LEAD_NOTIFICATION_EMAIL || "",
  leadFrom: process.env.LEAD_FROM_EMAIL || "Pioneer Cabinets & Flooring Website <onboarding@resend.dev>",
  turnstileSecret: process.env.TURNSTILE_SECRET_KEY || "",
  adminPassword: process.env.ADMIN_PASSWORD || "",
  adminSecret: process.env.ADMIN_SESSION_SECRET || "",
  ipSalt: process.env.IP_HASH_SALT || "pioneer-dev-salt",
  cronSecret: process.env.CRON_SECRET || "",
  isProd: process.env.NODE_ENV === "production",
};

export const hasSupabase = () => Boolean(env.supabaseUrl && env.supabaseServiceKey);
