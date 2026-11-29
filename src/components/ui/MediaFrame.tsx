import Image from "next/image";
import { KitchenScene, type DoorArtVariant, type ScenePalette } from "@/components/art/CabinetArt";
import { cn } from "@/lib/cn";

type Props = {
  src?: string | null;
  alt: string;
  variant: DoorArtVariant;
  palette: ScenePalette;
  className?: string;
  sizes?: string;
  priority?: boolean;
  label?: string | false;
  island?: boolean;
  position?: string;
};

/**
 * Shows real photography when `src` is provided; otherwise an architectural
 * illustration with a discreet "photography placeholder" label.
 */
export function MediaFrame({ src, alt, variant, palette, className, sizes = "100vw", priority, label = "Photography placeholder", island, position }: Props) {
  return (
    <div className={cn("relative overflow-hidden bg-cream", className)}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" style={position ? { objectPosition: position } : undefined} />
      ) : (
        <>
          <KitchenScene variant={variant} palette={palette} title={alt} island={island} className="absolute inset-0 h-full w-full" />
          {label && (
            <span className="absolute bottom-3 left-3 bg-ivory/85 px-2 py-1 text-[0.6rem] font-medium uppercase tracking-[0.16em] text-stone backdrop-blur-sm">
              {label}
            </span>
          )}
        </>
      )}
    </div>
  );
}
