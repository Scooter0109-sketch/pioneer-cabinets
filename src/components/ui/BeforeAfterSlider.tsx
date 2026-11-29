"use client";

import { useCallback, useRef, useState, type ReactNode, type KeyboardEvent, type PointerEvent } from "react";
import { cn } from "@/lib/cn";

type Props = {
  before: ReactNode;
  after: ReactNode;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
  initial?: number;
};

/** Accessible before/after comparison (pointer, touch and keyboard). */
export function BeforeAfterSlider({ before, after, beforeLabel = "Before", afterLabel = "After", className, initial = 50 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(initial);
  const [dragging, setDragging] = useState(false);

  const update = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, pct)));
  }, []);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    setDragging(true);
    update(e.clientX);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging) update(e.clientX);
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - step));
    else if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + step));
    else if (e.key === "Home") setPos(0);
    else if (e.key === "End") setPos(100);
    else return;
    e.preventDefault();
  };

  return (
    <div
      ref={ref}
      className={cn("relative select-none overflow-hidden touch-pan-y", dragging ? "cursor-grabbing" : "cursor-ew-resize", className)}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
    >
      <div className="absolute inset-0">{after}</div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {before}
      </div>

      <span className="pointer-events-none absolute left-4 top-4 bg-charcoal/75 px-2.5 py-1 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-ivory backdrop-blur-sm">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute right-4 top-4 bg-ivory/85 px-2.5 py-1 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-charcoal backdrop-blur-sm">
        {afterLabel}
      </span>

      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -translate-x-1/2 border-l border-ivory/90 shadow-[0_0_12px_rgba(0,0,0,0.25)]" />
      </div>
      <div
        role="slider"
        tabIndex={0}
        aria-label="Comparison slider: drag to compare before and after"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        aria-valuetext={`${Math.round(pos)}% ${beforeLabel.toLowerCase()} visible`}
        onKeyDown={onKey}
        className="absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/80 bg-charcoal/55 text-ivory backdrop-blur-md transition-transform duration-300 hover:scale-105"
        style={{ left: `${pos}%` }}
      >
        <svg width="20" height="12" viewBox="0 0 20 12" fill="none" aria-hidden>
          <path d="M6 1L1 6l5 5M14 1l5 5-5 5" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      </div>
    </div>
  );
}
