import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "solid" | "outline" | "ghost" | "light" | "outline-light";

const base =
  "group relative inline-flex items-center justify-center gap-3 whitespace-nowrap text-[0.72rem] font-medium uppercase tracking-[0.2em] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  solid: "bg-charcoal text-ivory hover:bg-brand-deep",
  outline: "border border-charcoal/80 text-charcoal hover:bg-charcoal hover:text-ivory",
  ghost: "text-charcoal",
  light: "bg-ivory text-charcoal hover:bg-brand hover:text-ivory",
  "outline-light": "border border-ivory/70 text-ivory hover:bg-ivory hover:text-charcoal",
};

type Size = "md" | "sm";
const pad = (variant: Variant, size: Size) =>
  variant === "ghost" ? "py-2" : size === "sm" ? "px-6 py-3" : "px-7 py-[0.95rem] sm:px-8";

function Arrow() {
  return (
    <svg
      width="18"
      height="10"
      viewBox="0 0 18 10"
      fill="none"
      aria-hidden
      className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
    >
      <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

type Common = { variant?: Variant; size?: Size; arrow?: boolean; className?: string; children: ReactNode };

export function ButtonLink({
  href,
  variant = "solid",
  size = "md",
  arrow,
  className,
  children,
  ...rest
}: Common & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  return (
    <Link href={href} className={cn(base, pad(variant, size), variants[variant], className)} {...rest}>
      <span className={variant === "ghost" ? "link-underline pb-1" : undefined}>{children}</span>
      {arrow && <Arrow />}
    </Link>
  );
}

export function Button({
  variant = "solid",
  size = "md",
  arrow,
  className,
  children,
  ...rest
}: Common & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button className={cn(base, pad(variant, size), variants[variant], className)} {...rest}>
      <span>{children}</span>
      {arrow && <Arrow />}
    </button>
  );
}
