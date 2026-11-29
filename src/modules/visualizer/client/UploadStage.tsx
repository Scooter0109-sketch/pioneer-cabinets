"use client";

import Link from "next/link";
import { useRef, useState, type DragEvent } from "react";
import { cn } from "@/lib/cn";

type Props = {
  uploading: boolean;
  maxUploadMb: number;
  onFile: (file: File, consent: boolean) => void;
  onExample: () => void;
  onConsentMissing: () => void;
};

export function UploadStage({ uploading, maxUploadMb, onFile, onExample, onConsentMissing }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  const [consent, setConsent] = useState(false);

  const handle = (file?: File | null) => {
    if (!file) return;
    if (!consent) return onConsentMissing();
    onFile(file, consent);
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDrag(false);
    handle(e.dataTransfer.files?.[0]);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDrag(true);
      }}
      onDragLeave={() => setDrag(false)}
      onDrop={onDrop}
      className={cn(
        "relative flex h-full w-full flex-col items-center justify-center px-6 py-12 text-center transition-colors duration-500",
        drag ? "bg-walnut/40" : "bg-transparent",
      )}
    >
      <div className={cn("pointer-events-none absolute inset-4 border border-dashed transition-colors duration-500 sm:inset-8", drag ? "border-sand" : "border-ivory/20")} aria-hidden />

      {uploading ? (
        <div className="flex flex-col items-center gap-5 text-ivory" role="status">
          <span className="h-10 w-10 animate-spin rounded-full border border-ivory/20 border-t-sand" aria-hidden />
          <p className="font-serif text-2xl">Uploading your photo…</p>
        </div>
      ) : (
        <div className="relative max-w-md">
          <svg width="56" height="56" viewBox="0 0 56 56" fill="none" className="mx-auto text-sand" aria-hidden>
            <rect x="6" y="12" width="44" height="32" stroke="currentColor" strokeWidth="1" />
            <path d="M6 36l12-10 9 7 8-6 15 12" stroke="currentColor" strokeWidth="1" />
            <circle cx="38" cy="21" r="3" stroke="currentColor" strokeWidth="1" />
          </svg>
          <h2 className="mt-7 font-serif text-[2rem] leading-tight text-ivory sm:text-[2.6rem]">Start with a photo of your kitchen</h2>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-ivory/60">
            Drag and drop an image here, or choose one from your device. JPG, PNG or WebP up to {maxUploadMb} MB.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => (consent ? fileRef.current?.click() : onConsentMissing())}
              className="w-full bg-ivory px-7 py-[0.95rem] text-[0.72rem] font-medium uppercase tracking-[0.2em] text-charcoal transition-colors duration-500 hover:bg-sand sm:w-auto"
            >
              Choose a photo
            </button>
            <button
              type="button"
              onClick={() => (consent ? cameraRef.current?.click() : onConsentMissing())}
              className="w-full border border-ivory/50 px-7 py-[0.95rem] text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ivory transition-colors duration-500 hover:bg-ivory hover:text-charcoal sm:hidden"
            >
              Take a photo
            </button>
          </div>
          <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif" className="sr-only" onChange={(e) => handle(e.target.files?.[0])} />
          <input ref={cameraRef} type="file" accept="image/*" capture="environment" className="sr-only" onChange={(e) => handle(e.target.files?.[0])} />

          <label className="mx-auto mt-7 flex max-w-sm cursor-pointer items-start gap-3 text-left text-xs leading-relaxed text-ivory/60">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#d8c8ae]" />
            <span>
              I have the right to use this photo and agree it will be processed by an AI image service to create my visualization, as described in the{" "}
              <Link href="/privacy" className="underline underline-offset-2 hover:text-ivory">Privacy Policy</Link>.
            </span>
          </label>

          <div className="mt-8 flex items-center justify-center gap-4 text-ivory/40" aria-hidden>
            <span className="h-px w-10 bg-current" />
            <span className="text-[0.65rem] uppercase tracking-[0.2em]">or</span>
            <span className="h-px w-10 bg-current" />
          </div>
          <button type="button" onClick={onExample} className="mt-6 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-sand link-underline pb-1">
            Try our example kitchen
          </button>
        </div>
      )}
    </div>
  );
}
