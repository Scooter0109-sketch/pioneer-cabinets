"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import type { Quota } from "./api";

export function EmailGate({ quota, onSubmit, onClose }: { quota: Quota; onSubmit: (email: string) => Promise<unknown>; onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Please enter a valid email address.");
    if (!consent) return setError("Please agree to continue.");
    setBusy(true);
    setError(null);
    try {
      await onSubmit(email);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <motion.div className="fixed inset-0 z-[70] flex items-end justify-center bg-charcoal/70 p-0 backdrop-blur-sm sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="gate-title"
        className="w-full max-w-lg bg-ivory p-8 sm:p-10"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <p className="eyebrow">Unlock more designs</p>
        <h2 id="gate-title" className="mt-4 font-serif text-[2.2rem] leading-tight">Keep exploring your kitchen</h2>
        <p className="mt-4 leading-relaxed text-stone">
          Enter your email to unlock {quota.emailGenerations} more design{quota.emailGenerations === 1 ? "" : "s"} — try new colors, door styles and variations.
        </p>
        <form onSubmit={submit} className="mt-8 space-y-6" noValidate>
          <div>
            <label htmlFor="gate-email" className="field-label">Email address</label>
            <input id="gate-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="field" autoFocus />
          </div>
          <label className="flex items-start gap-3 text-sm leading-relaxed text-stone">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#1f1d1a]" />
            <span>
              Pioneer Cabinets & Flooring may contact me about my kitchen project. See our <Link href="/privacy" className="underline underline-offset-2">Privacy Policy</Link>.
            </span>
          </label>
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button type="button" onClick={onClose} className="px-6 py-3 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-stone hover:text-charcoal">Not now</button>
            <button type="submit" disabled={busy} className="bg-charcoal px-7 py-[0.95rem] text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-brand-deep disabled:opacity-50">
              {busy ? "Unlocking…" : "Unlock & generate"}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
