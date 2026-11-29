import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  className,
  light,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
  light?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <Reveal className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      {eyebrow && (
        <p className={cn("eyebrow mb-6 flex items-center gap-4", align === "center" && "justify-center", light && "text-sand")}>
          <span className={cn("h-px w-8", light ? "bg-sand/60" : "bg-brand/60")} aria-hidden />
          {eyebrow}
        </p>
      )}
      <Tag className={cn("text-headline text-balance", light && "text-ivory")}>{title}</Tag>
      {intro && (
        <p className={cn("mt-6 max-w-xl text-[1.05rem] leading-relaxed text-stone", align === "center" && "mx-auto", light && "text-ivory/70")}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}
