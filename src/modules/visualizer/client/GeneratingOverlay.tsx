"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import type { GenerationStatus } from "./api";

/**
 * Progress reflects the real server-side job states:
 * queued → processing (AI model working) → finalizing (saving) → completed.
 * No fake percentages are shown.
 */
const stages: { key: GenerationStatus; title: string; detail: string }[] = [
  { key: "queued", title: "Analyzing your kitchen", detail: "Preparing your photo and selections" },
  { key: "processing", title: "Applying your selected cabinetry", detail: "Refining materials and lighting — this can take up to two minutes" },
  { key: "finalizing", title: "Bringing your vision to life", detail: "Saving your new design" },
];

export function GeneratingOverlay({ status, startedAt, imageUrl, demo }: { status: GenerationStatus; startedAt: number | null; imageUrl: string; demo: boolean }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const idx = Math.max(0, stages.findIndex((s) => s.key === status));
  const elapsed = startedAt ? Math.max(0, Math.round((now - startedAt) / 1000)) : 0;

  return (
    <motion.div className="absolute inset-0 z-10 flex items-center justify-center overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={imageUrl} alt="" className="absolute inset-0 h-full w-full scale-105 object-cover blur-md" aria-hidden />
      <div className="absolute inset-0 bg-charcoal/75" />
      <div className="absolute inset-x-0 top-0 h-px overflow-hidden bg-ivory/10">
        <span className="block h-full w-1/2 animate-indeterminate bg-sand" />
      </div>
      <div className="relative w-full max-w-md px-8" role="status" aria-live="polite">
        <p className="eyebrow text-sand">{demo ? "Demo mode" : "Generating your design"}</p>
        <ol className="mt-8 space-y-6">
          {stages.map((s, i) => {
            const state = i < idx ? "done" : i === idx ? "active" : "todo";
            return (
              <li key={s.key} className="flex gap-4">
                <span
                  className={cn(
                    "mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-500",
                    state === "done" && "border-sand bg-sand text-charcoal",
                    state === "active" && "border-sand",
                    state === "todo" && "border-ivory/25",
                  )}
                >
                  {state === "done" && (
                    <svg width="10" height="8" viewBox="0 0 10 8" aria-hidden><path d="M1 4l3 3 5-6" stroke="currentColor" strokeWidth="1.4" fill="none" /></svg>
                  )}
                  {state === "active" && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sand" />}
                </span>
                <div>
                  <p className={cn("font-serif text-[1.45rem] leading-tight transition-colors duration-500", state === "todo" ? "text-ivory/35" : "text-ivory")}>{s.title}</p>
                  {state === "active" && <p className="mt-1 text-sm text-ivory/55">{demo && s.key === "processing" ? "Demo mode: no AI rendering is performed" : s.detail}</p>}
                </div>
              </li>
            );
          })}
        </ol>
        <p className="mt-10 text-xs tabular-nums text-ivory/40">
          Elapsed {Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, "0")} · You can keep this page open while we work
        </p>
      </div>
    </motion.div>
  );
}
