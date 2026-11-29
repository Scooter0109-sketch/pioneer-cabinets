import Link from "next/link";
import { cn } from "@/lib/cn";

/**
 * Pioneer Cabinets & Flooring wordmark, redrawn from the official logo:
 * collegiate slab "PIONEER" with a boxed maroon "E", over
 * "CABINETS & FLOORING". Swap for the designer's original SVG when available.
 */
function Wordmark({ light, size = "md" }: { light?: boolean; size?: "md" | "lg" }) {
  const ink = light ? "text-ivory" : "text-charcoal";
  const lg = size === "lg";
  return (
    <span className="flex flex-col items-center leading-none">
      <span className={cn("flex items-center font-logo tracking-[0.02em]", ink, lg ? "text-[3.4rem]" : "text-[1.55rem] sm:text-[1.7rem]")}>
        PION
        <span
          className={cn(
            "mx-[0.04em] inline-flex items-center justify-center border-current bg-brand leading-none text-ivory",
            lg ? "border-[3px] px-[0.08em] pt-[0.06em]" : "border-2 px-[0.08em] pt-[0.06em]",
          )}
          style={{ boxShadow: `inset 0 0 0 ${lg ? 2 : 1.5}px ${light ? "#1f1d1a" : "#f8f5ef"}` }}
          aria-hidden
        >
          E
        </span>
        ER
      </span>
      <span className={cn("h-px w-full bg-brand", lg ? "my-2" : "my-[3px]")} aria-hidden />
      <span className={cn("font-logo-sub font-semibold uppercase", ink, lg ? "text-[1.05rem] tracking-[0.32em]" : "text-[0.5rem] tracking-[0.3em] sm:text-[0.54rem]")}>
        Cabinets <span className="text-brand">&amp;</span> Flooring
      </span>
    </span>
  );
}

/** Compact horizontal logo for the header. */
export function Logo({ light, className }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="Pioneer Cabinets & Flooring — home" className={cn("inline-flex items-center", className)}>
      <Wordmark light={light} />
    </Link>
  );
}

/** Full logo with the Ohio outline, for the footer and About page. */
export function LogoFull({ light, className, tagline = true }: { light?: boolean; className?: string; tagline?: boolean }) {
  const stroke = light ? "#f8f5ef" : "#3a3835";
  return (
    <div className={cn("relative mx-auto w-full max-w-[360px]", className)} role="img" aria-label="Pioneer Cabinets & Flooring — Built on Craftsmanship">
      <svg viewBox="0 0 360 290" className="absolute inset-0 h-full w-full" fill="none" stroke={stroke} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {/* Ohio outline — top (Lake Erie shoreline) */}
        <path d="M44 64 V24 H150 l10 9 h18 c12 0 14 12 24 16 c8 3 12-8 22-9 c9-1 11 6 20 3 c9-3 9-13 18-16 c7-3 8-11 14-15 L322 6 V64" />
        {/* Ohio outline — bottom (Ohio River) */}
        <path transform="translate(0 34)" d="M36 176 v18 c10 6 20-4 30 6 c10 11 16 22 30 22 c12 0 16 10 28 8 c12-2 14-14 26-10 c10 4 6 18 16 24 c10 6 22 2 26-8 c5-12 0-22 12-28 c11-5 20 4 30-4 c10-8 10-20 22-24 c10-3 14-10 16-20 c4-10 14-12 22-10 c10 2 16-8 18-20 l2-10" />
      </svg>
      <div className="relative flex aspect-[360/290] flex-col items-center justify-center pb-[16%] pt-[2%]">
        <Wordmark light={light} size="lg" />
        {tagline && (
          <span className={cn("mt-3 font-logo-sub text-[0.72rem] font-semibold uppercase tracking-[0.3em]", light ? "text-ivory/70" : "text-stone")}>
            — Built on Craftsmanship —
          </span>
        )}
      </div>
    </div>
  );
}
