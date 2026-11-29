"use client";

import { useRef, useState, type ReactNode } from "react";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { DISCLOSURE, find } from "../config";
import type { PublicGeneration } from "./api";
import { downloadWithDisclosure } from "./image";

type Props = {
  originalUrl: string;
  designs: PublicGeneration[];
  active: PublicGeneration;
  onSelect: (id: string) => void;
};

function Img({ src, alt, demo }: { src: string; alt: string; demo?: boolean }) {
  return (
    <div className="absolute inset-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="h-full w-full object-contain" draggable={false} />
      {demo && (
        <span className="pointer-events-none absolute right-4 top-14 border border-ivory/70 bg-charcoal/65 px-3 py-1.5 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-ivory backdrop-blur-sm">
          Demo — not an AI rendering
        </span>
      )}
    </div>
  );
}

const label = (d: PublicGeneration) => {
  const door = find.door(d.selections.doorStyle)?.label;
  const finish = d.selections.finishMode === "two-tone" ? "Two-tone" : find.finish(d.selections.cabinetFinish)?.label;
  return `${door} · ${finish}`;
};

export function ResultStage({ originalUrl, designs, active, onSelect }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [compare, setCompare] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const other = compare ? designs.find((d) => d.id === compare) : null;

  const fullscreen = () => {
    const el = ref.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else el.requestFullscreen?.().catch(() => {});
  };

  const download = async () => {
    if (!active.resultUrl) return;
    setBusy(true);
    try {
      await downloadWithDisclosure(active.resultUrl, `pioneer-envision-${active.id.slice(0, 8)}.jpg`, active.demo);
      track("visualizer_download");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex h-full w-full flex-col">
      <div ref={ref} className="relative aspect-[4/3] bg-charcoal lg:aspect-auto lg:min-h-0 lg:flex-1">
        {other && active.resultUrl && other.resultUrl ? (
          <div className="grid h-full grid-cols-2 gap-px bg-ivory/10">
            {[active, other].map((d, i) => (
              <figure key={d.id} className="relative bg-charcoal">
                <Img src={d.resultUrl!} alt={`Design ${i + 1}: ${label(d)}`} demo={d.demo} />
                <figcaption className="absolute left-3 top-3 z-10 bg-charcoal/75 px-2.5 py-1 text-[0.62rem] uppercase tracking-[0.16em] text-ivory">
                  {i === 0 ? "A" : "B"} · {label(d)}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <BeforeAfterSlider
            className="h-full w-full"
            beforeLabel="Original"
            afterLabel="Envisioned"
            before={<Img src={originalUrl} alt="Your original kitchen" />}
            after={<Img src={active.resultUrl!} alt={`Your envisioned kitchen: ${label(active)}`} demo={active.demo} />}
          />
        )}

        <div className="absolute bottom-3 right-3 flex gap-1.5">
          <ToolButton onClick={fullscreen} label="Full screen">
            <path d="M1 6V1h5M14 1h5v5M19 14v5h-5M6 19H1v-5" />
          </ToolButton>
          <ToolButton onClick={download} label={busy ? "Preparing download" : "Download design"} disabled={busy}>
            <path d="M10 1v12M5 8l5 5 5-5M2 19h16" />
          </ToolButton>
        </div>
        <p className="pointer-events-none absolute bottom-3 left-3 hidden max-w-[60%] bg-charcoal/65 px-2.5 py-1.5 text-[0.6rem] leading-snug text-ivory/80 backdrop-blur-sm sm:block">
          {DISCLOSURE}
        </p>
      </div>
      <p className="bg-charcoal px-3 pt-2 text-[0.6rem] leading-snug text-ivory/60 sm:hidden">{DISCLOSURE}</p>

      {designs.length > 0 && (
        <div className="border-t border-ivory/10 bg-charcoal px-3 py-3 sm:px-5">
          <div className="flex items-center justify-between gap-3 pb-2">
            <p className="text-[0.62rem] uppercase tracking-[0.18em] text-ivory/50">Your designs ({designs.length})</p>
            {designs.length > 1 && (
              <button
                type="button"
                onClick={() => setCompare(compare ? null : (designs.find((d) => d.id !== active.id)?.id ?? null))}
                className="text-[0.62rem] font-medium uppercase tracking-[0.18em] text-sand hover:text-ivory"
              >
                {compare ? "Exit compare" : "Compare side by side"}
              </button>
            )}
          </div>
          <ul className="flex gap-2 overflow-x-auto pb-1">
            {designs.map((d, i) => {
              const isActive = d.id === active.id;
              const isCompare = d.id === compare;
              return (
                <li key={d.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => (compare && !isActive ? setCompare(d.id) : onSelect(d.id))}
                    aria-pressed={isActive}
                    aria-label={`Design ${designs.length - i}: ${label(d)}`}
                    className={cn("relative block h-14 w-20 overflow-hidden ring-1 transition-all", isActive ? "ring-sand" : isCompare ? "ring-ivory" : "ring-transparent opacity-70 hover:opacity-100")}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {d.resultUrl && <img src={d.resultUrl} alt="" className="h-full w-full object-cover" />}
                    <span className="absolute bottom-0.5 left-1 text-[0.55rem] font-medium text-ivory drop-shadow">{isCompare ? "B" : isActive && compare ? "A" : designs.length - i}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

function ToolButton({ onClick, label, disabled, children }: { onClick: () => void; label: string; disabled?: boolean; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="flex h-10 w-10 items-center justify-center bg-charcoal/70 text-ivory backdrop-blur-sm transition-colors hover:bg-ivory hover:text-charcoal disabled:opacity-50"
    >
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
        {children}
      </svg>
    </button>
  );
}
