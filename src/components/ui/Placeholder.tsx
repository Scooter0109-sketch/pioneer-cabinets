import { cn } from "@/lib/cn";

/** Clearly marks unverified content that must be replaced before launch. */
export function PlaceholderBadge({ children = "Placeholder", className }: { children?: string; className?: string }) {
  return (
    <span className={cn("placeholder-mark", className)} title="Replace with verified business content before launch">
      <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
        <circle cx="5" cy="5" r="4" fill="none" stroke="currentColor" strokeDasharray="2 1.5" />
      </svg>
      {children}
    </span>
  );
}

/** Renders a verified value, or a marked placeholder if it is missing. */
export function Fact({ value, placeholder, className }: { value: string | null | undefined; placeholder: string; className?: string }) {
  if (value) return <span className={className}>{value}</span>;
  return <PlaceholderBadge className={className}>{placeholder}</PlaceholderBadge>;
}
