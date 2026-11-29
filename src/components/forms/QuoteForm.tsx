"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { budgetOptions, contactOptions, LEAD_LIMITS, timelineOptions } from "@/content/leadOptions";
import { collections } from "@/content/collections";
import { Button } from "@/components/ui/Button";
import { track, trackLeadConversion } from "@/lib/analytics";
import { cn } from "@/lib/cn";

export type DesignContext = {
  generationId: string;
  resultUrl: string | null;
  sourceUrl: string | null;
  summary: string[];
  demo?: boolean;
};

type Props = {
  defaultType?: "quote" | "consultation";
  defaultStyle?: string;
  design?: DesignContext | null;
  compact?: boolean;
  sourcePage?: string;
  onSuccess?: () => void;
};

type Status = "idle" | "submitting" | "success" | "error";

const TURNSTILE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export function QuoteForm({ defaultType = "quote", defaultStyle, design, compact, sourcePage, onSuccess }: Props) {
  const uid = useId();
  const startedAt = useRef(Date.now());
  const [type, setType] = useState<"quote" | "consultation">(defaultType);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [photos, setPhotos] = useState<{ file: File; url: string }[]>([]);
  const [utm, setUtm] = useState("");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const data = Object.fromEntries([...p.entries()].filter(([k]) => k.startsWith("utm_") || k === "gclid"));
    if (Object.keys(data).length) setUtm(JSON.stringify(data));
  }, []);

  useEffect(() => () => photos.forEach((p) => URL.revokeObjectURL(p.url)), [photos]);

  const addPhotos = (files: FileList | null) => {
    if (!files) return;
    const next = [...photos];
    for (const f of Array.from(files)) {
      if (next.length >= LEAD_LIMITS.maxPhotos) break;
      if (f.size > LEAD_LIMITS.maxPhotoBytes) {
        setFieldErrors((e) => ({ ...e, photos: `${f.name} is larger than 10 MB.` }));
        continue;
      }
      next.push({ file: f, url: URL.createObjectURL(f) });
    }
    setPhotos(next);
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError(null);
    setFieldErrors({});
    const fd = new FormData(e.currentTarget);
    fd.set("type", type);
    fd.set("startedAt", String(startedAt.current));
    fd.set("sourcePage", sourcePage ?? window.location.pathname);
    if (utm) fd.set("utm", utm);
    if (design?.generationId) fd.set("generationId", design.generationId);
    fd.delete("photos");
    photos.forEach((p) => fd.append("photos", p.file));

    try {
      const res = await fetch("/api/leads", { method: "POST", body: fd });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fieldErrors?: Record<string, string> };
      if (!res.ok || !data.ok) {
        setFieldErrors(data.fieldErrors ?? {});
        setError(data.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
      track("generate_lead", { lead_type: type, from_visualizer: Boolean(design) });
      trackLeadConversion();
      onSuccess?.();
    } catch {
      setError("We couldn't reach the server. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="animate-fade-in py-6" role="status">
        <p className="eyebrow">Request received</p>
        <h3 className="mt-4 font-serif text-[2.2rem] leading-tight text-charcoal">Thank you — we&rsquo;ll be in touch soon.</h3>
        <p className="mt-4 max-w-md leading-relaxed text-stone">
          {type === "consultation"
            ? "We've received your consultation request and will contact you to confirm a time that works for you."
            : "We've received your quote request. A member of our team will review your project details and reach out personally."}
          {design && " Your Envision Your Kitchen design has been attached to your request."}
        </p>
        <div className="mt-8 flex flex-wrap gap-6 text-[0.72rem] font-medium uppercase tracking-[0.18em]">
          <Link href="/collections" className="link-underline pb-1">Browse collections</Link>
          <Link href="/gallery" className="link-underline pb-1">View the gallery</Link>
        </div>
      </div>
    );
  }

  const err = (name: string) => fieldErrors[name];
  const fid = (name: string) => `${uid}-${name}`;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8" aria-describedby={error ? `${uid}-error` : undefined}>
      {/* Request type */}
      <fieldset>
        <legend className="field-label">I&rsquo;d like to</legend>
        <div className="mt-2 grid grid-cols-2 border border-line">
          {(["quote", "consultation"] as const).map((t) => (
            <label key={t} className={cn("cursor-pointer px-4 py-3.5 text-center text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-colors", type === t ? "bg-charcoal text-ivory" : "text-stone hover:text-charcoal")}>
              <input type="radio" name="typeChoice" value={t} checked={type === t} onChange={() => setType(t)} className="sr-only" />
              {t === "quote" ? "Request a quote" : "Book a consultation"}
            </label>
          ))}
        </div>
      </fieldset>

      {design && (
        <div className="flex gap-4 border border-line bg-cream/60 p-4">
          {design.resultUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={design.resultUrl} alt="Your generated kitchen design" className="h-20 w-28 shrink-0 object-cover" />
          )}
          <div className="min-w-0 text-sm">
            <p className="font-medium text-charcoal">Your Envision design will be attached</p>
            <p className="mt-1 line-clamp-3 text-stone">{design.summary.slice(0, 3).join(" · ")}</p>
            {design.demo && <p className="mt-1 text-xs text-brand-deep">Demo-mode design (not an AI rendering)</p>}
          </div>
        </div>
      )}

      <div className={cn("grid gap-x-8 gap-y-7", !compact && "sm:grid-cols-2")}>
        <Field id={fid("fullName")} label="Full name" error={err("fullName")}>
          <input id={fid("fullName")} name="fullName" autoComplete="name" required className="field" aria-invalid={!!err("fullName")} />
        </Field>
        <Field id={fid("email")} label="Email address" error={err("email")}>
          <input id={fid("email")} name="email" type="email" autoComplete="email" required className="field" aria-invalid={!!err("email")} />
        </Field>
        <Field id={fid("phone")} label="Phone number" error={err("phone")}>
          <input id={fid("phone")} name="phone" type="tel" autoComplete="tel" inputMode="tel" required className="field" aria-invalid={!!err("phone")} />
        </Field>
        <Field id={fid("zip")} label="ZIP code" error={err("zip")}>
          <input id={fid("zip")} name="zip" autoComplete="postal-code" inputMode="numeric" maxLength={10} required className="field" aria-invalid={!!err("zip")} />
        </Field>
        <Field id={fid("budget")} label="Estimated budget" error={err("budget")}>
          <select id={fid("budget")} name="budget" defaultValue="" className="field appearance-none">
            <option value="">Select a range</option>
            {budgetOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
        </Field>
        <Field id={fid("timeline")} label="Desired timeline" error={err("timeline")}>
          <select id={fid("timeline")} name="timeline" defaultValue="" className="field appearance-none">
            <option value="">Select a timeline</option>
            {timelineOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
        </Field>
        <Field id={fid("style")} label="Style of interest (optional)">
          <select id={fid("style")} name="style" defaultValue={collections.find((c) => c.slug === defaultStyle)?.name ?? ""} className="field appearance-none">
            <option value="">Not sure yet</option>
            {collections.map((c) => <option key={c.slug}>{c.name}</option>)}
          </select>
        </Field>
        <Field id={fid("preferredContact")} label="Preferred contact (optional)">
          <select id={fid("preferredContact")} name="preferredContact" defaultValue="" className="field appearance-none">
            <option value="">No preference</option>
            {contactOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
        </Field>
      </div>

      <Field id={fid("details")} label="Tell us about your project (optional)" error={err("details")}>
        <textarea
          id={fid("details")}
          name="details"
          rows={4}
          maxLength={LEAD_LIMITS.maxDetails}
          placeholder="Kitchen size, layout changes, styles you love, questions…"
          className="field resize-y"
        />
      </Field>

      {!design && (
        <div>
          <span className="field-label">Kitchen photos (optional)</span>
          <div className="mt-3 flex flex-wrap gap-3">
            {photos.map((p, i) => (
              <div key={p.url} className="group relative h-20 w-24 overflow-hidden bg-cream">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.url} alt={`Selected photo ${i + 1}`} className="h-full w-full object-cover" />
                <button type="button" onClick={() => setPhotos(photos.filter((_, j) => j !== i))} className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-charcoal/80 text-ivory" aria-label={`Remove photo ${i + 1}`}>
                  <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden><path d="M1 1l6 6M7 1L1 7" stroke="currentColor" strokeWidth="1.2" /></svg>
                </button>
              </div>
            ))}
            {photos.length < LEAD_LIMITS.maxPhotos && (
              <label className="flex h-20 w-24 cursor-pointer flex-col items-center justify-center gap-1 border border-dashed border-stone/40 text-stone transition-colors hover:border-charcoal hover:text-charcoal">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden><path d="M9 3v12M3 9h12" stroke="currentColor" strokeWidth="1.2" /></svg>
                <span className="text-[0.62rem] uppercase tracking-[0.14em]">Add</span>
                <input type="file" name="photos" accept="image/jpeg,image/png,image/webp,image/heic,image/heif" multiple className="sr-only" onChange={(e) => addPhotos(e.target.files)} />
              </label>
            )}
          </div>
          <p className="mt-2 text-xs text-stone">Up to {LEAD_LIMITS.maxPhotos} photos, 10 MB each.{err("photos") && <span className="ml-2 text-red-700">{err("photos")}</span>}</p>
        </div>
      )}

      {/* Honeypot (hidden from people, visible to bots) */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="flex items-start gap-3 text-sm leading-relaxed text-stone">
        <input type="checkbox" name="consent" value="on" required className="mt-1 h-4 w-4 shrink-0 accent-[#1f1d1a]" aria-invalid={!!err("consent")} />
        <span>
          I agree to be contacted by Pioneer Cabinets & Flooring about my project by phone, email or text. See our{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-charcoal">Privacy Policy</Link>.
          {err("consent") && <span className="mt-1 block text-red-700">{err("consent")}</span>}
        </span>
      </label>

      {TURNSTILE_KEY && (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
          <div className="cf-turnstile" data-sitekey={TURNSTILE_KEY} data-theme="light" />
        </>
      )}

      {error && (
        <p id={`${uid}-error`} role="alert" className="border-l-2 border-red-700 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </p>
      )}

      <Button type="submit" arrow disabled={status === "submitting"} className={cn(compact ? "w-full" : "w-full sm:w-auto")}>
        {status === "submitting" ? "Sending…" : type === "consultation" ? "Request Consultation" : "Request My Free Quote"}
      </Button>
    </form>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">{label}</label>
      {children}
      {error && <p className="mt-1.5 text-xs text-red-700">{error}</p>}
    </div>
  );
}
