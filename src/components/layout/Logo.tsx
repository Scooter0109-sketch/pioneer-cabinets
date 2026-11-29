import Link from "next/link";
import { cn } from "@/lib/cn";

/** Typographic wordmark. Replace with the official Pioneer Cabinets logo (SVG) when available. */
export function Logo({ light, className }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="Pioneer Cabinets — home" className={cn("group inline-flex items-center gap-3", className)}>
      <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden className="shrink-0">
        <rect x="0.75" y="0.75" width="28.5" height="28.5" fill="none" stroke="currentColor" strokeWidth="1" className={light ? "text-ivory/70" : "text-charcoal/70"} />
        <rect x="5.5" y="5.5" width="8.5" height="19" fill="none" stroke="currentColor" strokeWidth="1" className={light ? "text-ivory" : "text-charcoal"} />
        <rect x="16" y="5.5" width="8.5" height="19" fill="currentColor" className="text-oak transition-colors duration-500 group-hover:text-oak-deep" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={cn("font-serif text-[1.45rem] tracking-[0.04em]", light ? "text-ivory" : "text-charcoal")}>Pioneer</span>
        <span className={cn("mt-1 text-[0.52rem] font-medium uppercase tracking-[0.42em]", light ? "text-ivory/70" : "text-stone")}>Cabinets</span>
      </span>
    </Link>
  );
}
