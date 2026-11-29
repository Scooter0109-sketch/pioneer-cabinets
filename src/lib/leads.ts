import "server-only";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { budgetOptions, contactOptions, timelineOptions, LEAD_LIMITS } from "@/content/leadOptions";
import { getSupabase } from "./supabase";
import { env } from "./env";
import { sendEmail } from "./email";
import { escapeHtml } from "./security";

export const leadSchema = z.object({
  type: z.enum(["quote", "consultation"]).default("quote"),
  fullName: z.string().trim().min(2, "Please enter your full name").max(120),
  email: z.string().trim().toLowerCase().email("Please enter a valid email address").max(200),
  phone: z
    .string()
    .trim()
    .max(40)
    .refine((v) => v.replace(/\D/g, "").length >= 10, "Please enter a valid phone number"),
  zip: z.string().trim().regex(/^\d{5}(-\d{4})?$/, "Please enter a valid 5-digit ZIP code"),
  budget: z.enum(budgetOptions).optional().or(z.literal("").transform(() => undefined)),
  timeline: z.enum(timelineOptions).optional().or(z.literal("").transform(() => undefined)),
  preferredContact: z.enum(contactOptions).optional().or(z.literal("").transform(() => undefined)),
  style: z.string().trim().max(60).optional(),
  details: z.string().trim().max(LEAD_LIMITS.maxDetails).optional(),
  consent: z.literal("on", { errorMap: () => ({ message: "Please agree so we can contact you about your project" }) }),
  sourcePage: z.string().max(300).optional(),
  utm: z.string().max(1000).optional(),
  generationId: z.string().uuid().optional().or(z.literal("").transform(() => undefined)),
});

export type LeadInput = z.infer<typeof leadSchema>;

export type StoredLead = LeadInput & {
  id: string;
  createdAt: string;
  photoPaths: string[];
  visualizer?: { generationId: string; sourcePath: string; resultPath: string | null; selections: unknown } | null;
  ipHash: string;
  userAgent: string;
};

const g = globalThis as unknown as { __pcLeads?: StoredLead[] };
export const memoryLeads = (g.__pcLeads ??= []);

export async function uploadLeadPhoto(leadId: string, index: number, data: Uint8Array, mime: string, ext: string) {
  const sb = getSupabase();
  const path = `${leadId}/photo-${index + 1}.${ext}`;
  if (!sb) return path; // dev mode: not persisted
  const { error } = await sb.storage.from("lead-uploads").upload(path, data, { contentType: mime, upsert: false });
  if (error) throw new Error(`Photo upload failed: ${error.message}`);
  return path;
}

export async function saveLead(lead: StoredLead) {
  const sb = getSupabase();
  if (!sb) {
    if (env.isProd) throw new Error("Lead storage is not configured (Supabase).");
    memoryLeads.unshift(lead);
    console.info("[leads] Dev mode — lead kept in memory:", { id: lead.id, name: lead.fullName, email: lead.email });
    return;
  }
  const { error } = await sb.from("leads").insert({
    id: lead.id,
    type: lead.type,
    full_name: lead.fullName,
    email: lead.email,
    phone: lead.phone,
    zip: lead.zip,
    budget: lead.budget ?? null,
    timeline: lead.timeline ?? null,
    preferred_contact: lead.preferredContact ?? null,
    details: [lead.style ? `Preferred style: ${lead.style}` : "", lead.details ?? ""].filter(Boolean).join("\n\n") || null,
    photo_paths: lead.photoPaths,
    visualizer_generation_id: lead.visualizer?.generationId ?? null,
    visualizer_source_path: lead.visualizer?.sourcePath ?? null,
    visualizer_result_path: lead.visualizer?.resultPath ?? null,
    visualizer_selections: lead.visualizer?.selections ?? null,
    source_page: lead.sourcePage ?? null,
    utm: lead.utm ? safeJson(lead.utm) : null,
    consent: true,
    ip_hash: lead.ipHash,
    user_agent: lead.userAgent.slice(0, 300),
  });
  if (error) throw new Error(`Lead insert failed: ${error.message}`);
}

function safeJson(s: string) {
  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}

async function signedUrl(bucket: string, path: string | null | undefined) {
  const sb = getSupabase();
  if (!sb || !path) return null;
  const { data } = await sb.storage.from(bucket).createSignedUrl(path, 60 * 60 * 24 * 7);
  return data?.signedUrl ?? null;
}

export async function notifyOwner(lead: StoredLead, selectionSummary?: string[]) {
  const photoLinks = await Promise.all(lead.photoPaths.map((p) => signedUrl("lead-uploads", p)));
  const original = await signedUrl("visualizer", lead.visualizer?.sourcePath);
  const generated = await signedUrl("visualizer", lead.visualizer?.resultPath);
  const row = (k: string, v?: string | null) =>
    v ? `<tr><td style="padding:6px 16px 6px 0;color:#777066;vertical-align:top">${k}</td><td style="padding:6px 0;color:#1f1d1a">${escapeHtml(v)}</td></tr>` : "";
  const link = (label: string, href: string | null) => (href ? `<li><a href="${href}">${label}</a></li>` : "");
  const html = `
  <div style="font-family:Helvetica,Arial,sans-serif;font-size:14px;line-height:1.5;max-width:620px">
    <h2 style="font-family:Georgia,serif;font-weight:normal;font-size:24px;margin:0 0 4px">New ${lead.type === "consultation" ? "consultation request" : "quote request"}</h2>
    <p style="color:#777066;margin:0 0 20px">Submitted ${new Date(lead.createdAt).toLocaleString("en-US", { timeZone: "America/New_York" })}</p>
    <table style="border-collapse:collapse">
      ${row("Name", lead.fullName)}${row("Email", lead.email)}${row("Phone", lead.phone)}${row("ZIP", lead.zip)}
      ${row("Budget", lead.budget)}${row("Timeline", lead.timeline)}${row("Preferred contact", lead.preferredContact)}
      ${row("Style interest", lead.style)}${row("Details", lead.details)}${row("Source page", lead.sourcePage)}
    </table>
    ${
      lead.visualizer
        ? `<h3 style="font-family:Georgia,serif;font-weight:normal;margin:24px 0 8px">Envision Your Kitchen design attached</h3>
           ${selectionSummary?.length ? `<p style="margin:0 0 8px">${selectionSummary.map(escapeHtml).join("<br/>")}</p>` : ""}
           <ul>${link("Original kitchen photo", original)}${link("AI-generated design (conceptual)", generated)}</ul>`
        : ""
    }
    ${photoLinks.some(Boolean) ? `<h3 style="font-family:Georgia,serif;font-weight:normal;margin:24px 0 8px">Uploaded photos</h3><ul>${photoLinks.map((u, i) => link(`Photo ${i + 1}`, u)).join("")}</ul>` : ""}
    <p style="color:#777066;font-size:12px;margin-top:24px">Image links expire in 7 days. All leads are stored in Supabase → leads.</p>
  </div>`;
  return sendEmail({
    to: env.leadTo,
    subject: `New ${lead.type} request — ${lead.fullName} (${lead.zip})`,
    html,
    replyTo: lead.email,
  });
}

export const newLeadId = () => randomUUID();
