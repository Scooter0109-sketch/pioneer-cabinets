"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { cn } from "@/lib/cn";
import { DISCLOSURE, summarizeSelections } from "../config";
import { EmailGate } from "./EmailGate";
import { GeneratingOverlay } from "./GeneratingOverlay";
import { OptionsPanel } from "./OptionsPanel";
import { ResultStage } from "./ResultStage";
import { UploadStage } from "./UploadStage";
import { useVisualizer } from "./useVisualizer";

const steps = [
  { key: "upload", label: "Upload" },
  { key: "customize", label: "Customize" },
  { key: "generate", label: "Generate" },
  { key: "results", label: "Explore" },
  { key: "quote", label: "Bring to life" },
] as const;

export function Visualizer() {
  const v = useVisualizer();
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteSent, setQuoteSent] = useState(false);
  const generating = Boolean(v.pending);
  const quota = v.session?.quota;
  const demo = v.session?.demo ?? false;

  const stepIndex = quoteOpen ? 4 : generating ? 2 : v.step === "results" ? 3 : v.step === "customize" ? 1 : 0;

  const generateLabel = () => {
    if (generating) return "Generating…";
    if (!quota) return "Generate my kitchen";
    if (quota.remaining > 0) return v.designs.length ? "Generate with these changes" : "Generate my kitchen";
    return quota.canUnlock ? "Unlock more designs" : "Design limit reached";
  };

  const quotaText = () => {
    if (!quota) return "";
    if (quota.remaining > 0) return `${quota.remaining} design${quota.remaining === 1 ? "" : "s"} remaining`;
    if (quota.canUnlock) return `Enter your email to unlock ${quota.emailGenerations} more`;
    return "Request a quote to explore more designs with our team";
  };

  if (v.sessionError) {
    return (
      <div className="container-x py-24 text-center">
        <p className="font-serif text-3xl">The visualizer is temporarily unavailable.</p>
        <p className="mt-3 text-stone">{v.sessionError}</p>
      </div>
    );
  }

  if (v.session && !v.session.enabled) {
    return (
      <div className="container-x py-24 text-center">
        <p className="font-serif text-3xl">Envision Your Kitchen is paused for maintenance.</p>
        <p className="mt-3 text-stone">Please check back soon, or request a free quote and design consultation.</p>
      </div>
    );
  }

  return (
    <div className="border-y border-line">
      {/* Stepper */}
      <div className="border-b border-line bg-ivory">
        <div className="flex items-center justify-between gap-6 overflow-x-auto px-5 py-4 sm:px-8 lg:px-10">
          <ol className="flex items-center gap-2 sm:gap-6" aria-label="Visualizer progress">
            {steps.map((s, i) => (
              <li key={s.key} className="flex items-center gap-2 sm:gap-6" aria-current={i === stepIndex ? "step" : undefined}>
                <span className={cn("flex items-center gap-2 whitespace-nowrap text-[0.65rem] font-medium uppercase tracking-[0.18em] transition-colors", i <= stepIndex ? "text-charcoal" : "text-stone/50")}>
                  <span className={cn("flex h-6 w-6 items-center justify-center rounded-full border text-[0.6rem] transition-colors", i < stepIndex ? "border-charcoal bg-charcoal text-ivory" : i === stepIndex ? "border-charcoal" : "border-line")}>
                    {i + 1}
                  </span>
                  <span className={cn(i === stepIndex ? "inline" : "hidden md:inline")}>{s.label}</span>
                </span>
                {i < steps.length - 1 && <span className="h-px w-4 bg-line sm:w-8" aria-hidden />}
              </li>
            ))}
          </ol>
          {demo && (
            <span className="shrink-0 border border-brand/50 bg-brand/10 px-2.5 py-1 text-[0.6rem] font-medium uppercase tracking-[0.16em] text-brand-deep" title="Live AI generation is not connected yet">
              Demo mode
            </span>
          )}
        </div>
        {demo && (
          <p className="border-t border-line bg-cream/70 px-5 py-2.5 text-xs leading-relaxed text-stone sm:px-8 lg:px-10">
            <strong className="font-medium text-charcoal">Demo mode:</strong> live AI generation isn&rsquo;t connected yet, so results show your original photo marked
            &ldquo;Demo&rdquo; — no AI rendering is performed. The full workflow, limits and quote hand-off work as they will in production.
          </p>
        )}
      </div>

      <div className="grid lg:h-[min(860px,calc(100svh-150px))] lg:grid-cols-[minmax(0,1fr)_420px]">
        {/* Stage */}
        <div
          className={cn(
            "relative bg-charcoal lg:aspect-auto lg:h-full lg:min-h-0",
            v.step === "upload" || !v.source ? "min-h-[560px]" : v.step === "results" && v.active ? "" : "aspect-[4/3]",
          )}
        >
          {v.step === "upload" || !v.source ? (
            <UploadStage
              uploading={v.uploading}
              maxUploadMb={v.session?.maxUploadMb ?? 10}
              onFile={(file, consent) => v.upload(file, { consent })}
              onExample={v.loadExample}
              onConsentMissing={() => v.setError({ code: "CONSENT_REQUIRED", message: "Please check the photo consent box to continue." })}
            />
          ) : v.step === "results" && v.active ? (
            <ResultStage originalUrl={v.source.localUrl} designs={v.designs} active={v.active} onSelect={v.setActiveId} />
          ) : (
            <div className="relative flex h-full w-full items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={v.source.localUrl} alt="Your kitchen photo" className="h-full w-full object-contain" />
              <span className="absolute left-4 top-4 bg-charcoal/75 px-2.5 py-1 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-ivory">
                {v.source.example ? "Example kitchen" : "Your kitchen"}
              </span>
            </div>
          )}
          <AnimatePresence>
            {v.pending && v.source && <GeneratingOverlay status={v.pending.status} startedAt={v.startedAt} imageUrl={v.source.localUrl} demo={demo} />}
          </AnimatePresence>
        </div>

        {/* Sidebar */}
        <aside className="flex min-h-0 flex-col border-line bg-ivory lg:border-l">
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-7 sm:px-8">
            <AnimatePresence mode="wait">
              {quoteOpen && v.active ? (
                <motion.div key="quote" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
                  <button type="button" onClick={() => setQuoteOpen(false)} className="mb-6 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-stone hover:text-charcoal">
                    ← Back to my design
                  </button>
                  {!quoteSent && (
                    <>
                      <h2 className="font-serif text-[2rem] leading-tight">Request a quote for this design</h2>
                      <p className="mb-8 mt-3 text-sm leading-relaxed text-stone">Your original photo, generated design and selections will be attached automatically.</p>
                    </>
                  )}
                  <QuoteForm
                    compact
                    sourcePage="/visualizer"
                    onSuccess={() => setQuoteSent(true)}
                    design={{ generationId: v.active.id, resultUrl: v.active.resultUrl, sourceUrl: v.source?.serverUrl ?? null, summary: summarizeSelections(v.active.selections), demo: v.active.demo }}
                  />
                </motion.div>
              ) : v.step === "upload" || !v.source ? (
                <motion.div key="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <p className="eyebrow">How it works</p>
                  <h2 className="mt-4 font-serif text-[2rem] leading-tight">See new cabinetry in your own space</h2>
                  <ol className="mt-8 space-y-6">
                    {[
                      ["Upload a photo", "Stand back so the whole kitchen is in frame, in good natural light."],
                      ["Choose your finishes", "Door style, color, wood, counters, hardware, backsplash and island."],
                      ["Generate & compare", "Slide between before and after, try variations, compare designs."],
                      ["Bring it to life", "Send your favorite design with a free quote request."],
                    ].map(([t, d], i) => (
                      <li key={t} className="flex gap-4">
                        <span className="font-serif text-xl text-brand">0{i + 1}</span>
                        <div>
                          <p className="font-medium text-charcoal">{t}</p>
                          <p className="mt-0.5 text-sm leading-relaxed text-stone">{d}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-10 bg-cream p-5 text-xs leading-relaxed text-stone">
                    <p className="font-medium text-charcoal">Photo tips</p>
                    <ul className="mt-2 list-disc space-y-1 pl-4">
                      <li>Shoot straight on or from a corner at counter height</li>
                      <li>Turn on the lights and open the blinds</li>
                      <li>Avoid people, pets and personal documents in frame</li>
                    </ul>
                  </div>
                  {quota && <p className="mt-6 text-xs text-stone">Your first design is free — no account required.</p>}
                </motion.div>
              ) : v.step === "results" && v.active ? (
                <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <p className="eyebrow">Your design</p>
                  <h2 className="mt-4 font-serif text-[2rem] leading-tight">{v.active.demo ? "Demo result ready" : "Here's your envisioned kitchen"}</h2>
                  <ul className="mt-6 divide-y divide-line border-y border-line text-sm">
                    {summarizeSelections(v.active.selections).map((line) => {
                      const [k, ...rest] = line.split(": ");
                      return (
                        <li key={line} className="flex justify-between gap-4 py-2.5">
                          <span className="text-stone">{k}</span>
                          <span className="text-right text-charcoal">{rest.join(": ")}</span>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-8 bg-charcoal p-6 text-ivory">
                    <p className="font-serif text-[1.7rem] leading-snug">Love your new kitchen? Let&rsquo;s make it a reality.</p>
                    <p className="mt-2 text-sm text-ivory/60">Request a free quote — we&rsquo;ll attach this design for our team.</p>
                    <button
                      type="button"
                      onClick={() => {
                        setQuoteSent(false);
                        setQuoteOpen(true);
                      }}
                      className="mt-5 w-full bg-ivory px-6 py-[0.95rem] text-[0.72rem] font-medium uppercase tracking-[0.2em] text-charcoal transition-colors hover:bg-sand"
                    >
                      Request a quote with this design
                    </button>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-2">
                    <SecondaryButton onClick={() => v.generate({ variation: true })} disabled={generating}>New variation</SecondaryButton>
                    <SecondaryButton onClick={() => v.setStep("customize")} disabled={generating}>Edit selections</SecondaryButton>
                  </div>
                  <button type="button" onClick={v.reset} className="mt-4 w-full py-2 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-stone hover:text-charcoal">
                    Start over with a new photo
                  </button>
                  <p className="mt-6 text-[0.7rem] leading-relaxed text-stone">{DISCLOSURE}</p>
                </motion.div>
              ) : (
                <motion.div key="options" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <div className="flex items-baseline justify-between">
                    <p className="eyebrow">Customize</p>
                    <button type="button" onClick={v.reset} className="text-[0.62rem] font-medium uppercase tracking-[0.16em] text-stone hover:text-charcoal">Change photo</button>
                  </div>
                  <h2 className="mb-2 mt-4 font-serif text-[2rem] leading-tight">Design your cabinetry</h2>
                  <OptionsPanel selections={v.selections} onChange={v.setSelections} disabled={generating} />
                  {v.designs.length > 0 && (
                    <button type="button" onClick={() => v.setStep("results")} className="mt-4 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-stone hover:text-charcoal">
                      ← Back to my designs
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Errors + primary action */}
          {(v.error || (v.step === "customize" && v.source && !quoteOpen)) && (
            <div className="sticky bottom-0 border-t border-line bg-ivory/95 px-5 py-4 backdrop-blur sm:px-8">
              {v.error && (
                <div role="alert" className="mb-3 flex items-start justify-between gap-3 border-l-2 border-red-700 bg-red-50 px-3 py-2.5 text-sm text-red-800">
                  <span>{v.error.message}</span>
                  <span className="flex shrink-0 gap-3">
                    {v.error.code === "FAILED" && (
                      <button type="button" onClick={() => v.generate()} className="font-medium underline underline-offset-2">Retry</button>
                    )}
                    <button type="button" onClick={() => v.setError(null)} aria-label="Dismiss" className="text-red-800/70">✕</button>
                  </span>
                </div>
              )}
              {v.step === "customize" && v.source && !quoteOpen && (
                <>
                  <button
                    type="button"
                    onClick={() => v.generate()}
                    disabled={generating || (quota ? quota.remaining <= 0 && !quota.canUnlock : false)}
                    className="group flex w-full items-center justify-center gap-3 bg-charcoal px-6 py-4 text-[0.74rem] font-medium uppercase tracking-[0.2em] text-ivory transition-colors duration-500 hover:bg-brand-deep disabled:opacity-50"
                  >
                    {generateLabel()}
                    <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
                      <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
                    </svg>
                  </button>
                  <p className="mt-2 text-center text-[0.68rem] text-stone">{quotaText()}</p>
                </>
              )}
            </div>
          )}
        </aside>
      </div>

      <AnimatePresence>
        {v.gateOpen && quota && (
          <EmailGate
            quota={quota}
            onClose={() => v.setGateOpen(false)}
            onSubmit={async (email) => {
              const q = await v.unlock(email);
              if (q.remaining > 0) setTimeout(() => v.generate(), 50);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function SecondaryButton({ onClick, disabled, children }: { onClick: () => void; disabled?: boolean; children: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="border border-charcoal/70 px-4 py-3 text-[0.66rem] font-medium uppercase tracking-[0.16em] text-charcoal transition-colors hover:bg-charcoal hover:text-ivory disabled:opacity-50"
    >
      {children}
    </button>
  );
}
