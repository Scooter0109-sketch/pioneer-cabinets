import type { Project } from "@/content/gallery";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { cn } from "@/lib/cn";

export function ProjectCard({ project, className, onOpen }: { project: Project; className?: string; onOpen?: () => void }) {
  const aspect = project.aspect === "tall" ? "aspect-[4/5]" : project.aspect === "wide" ? "aspect-[3/2]" : "aspect-square";
  const Inner = (
    <>
      <div className={cn("relative overflow-hidden", aspect)}>
        <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
          <MediaFrame
            src={project.image}
            alt={`${project.style} kitchen cabinets — ${project.title}`}
            variant={project.art}
            palette={project.palette}
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
            label={project.placeholder ? "Sample illustration" : false}
            className="h-full w-full"
          />
        </div>
        {project.hasBeforeAfter && (
          <span className="absolute right-3 top-3 bg-charcoal/75 px-2 py-1 text-[0.58rem] font-medium uppercase tracking-[0.16em] text-ivory backdrop-blur-sm">
            Before / After
          </span>
        )}
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow text-stone">{project.style}</p>
          <h3 className="mt-2 font-serif text-[1.5rem] leading-tight text-charcoal">{project.title}</h3>
          <p className="mt-1 text-sm text-stone">{project.location ?? "Location placeholder"}</p>
        </div>
        <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden className="mt-3 shrink-0 -translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
          <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </div>
    </>
  );
  if (onOpen) {
    return (
      <button type="button" onClick={onOpen} className={cn("group block w-full text-left", className)} aria-label={`Open ${project.title}`}>
        {Inner}
      </button>
    );
  }
  return <div className={cn("group", className)}>{Inner}</div>;
}
