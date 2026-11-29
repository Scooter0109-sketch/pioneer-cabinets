/**
 * Envision Your Kitchen — option catalog (client + server safe).
 *
 * This module is self-contained so it can be reused on other cabinetry or
 * home-improvement sites: edit the catalogs below to match the products a
 * business actually offers. Each option carries a `prompt` phrase that is
 * sent to the image model and a visual descriptor for the UI.
 */
import { z } from "zod";

export type DoorStyle = { id: string; label: string; description: string; art: "shaker" | "slab" | "raised" | "wood" | "fluted"; prompt: string };
export type FinishOption = { id: string; label: string; hex: string; group: "paint" | "wood"; prompt: string };
export type SurfaceOption = { id: string; label: string; swatch: string; prompt: string | null };

export const doorStyles: DoorStyle[] = [
  { id: "shaker", label: "Shaker", description: "Recessed flat panel, square frame", art: "shaker", prompt: "classic five-piece Shaker doors with a recessed flat center panel and square-edged rails and stiles; matching five-piece or slab drawer fronts" },
  { id: "slim-shaker", label: "Slim Shaker", description: "Narrow-rail modern shaker", art: "shaker", prompt: "slim-rail Shaker doors with very narrow (about 1 inch) square frames around a recessed flat panel; slim matching drawer fronts" },
  { id: "slab", label: "Flat Slab", description: "Seamless modern panel", art: "slab", prompt: "flat slab full-overlay doors and drawer fronts with no frame or profile and tight even gaps, a clean modern European look" },
  { id: "raised-panel", label: "Raised Panel", description: "Traditional beveled center", art: "raised", prompt: "traditional raised-panel doors with a beveled raised center panel and a subtle decorative edge profile on the frame" },
  { id: "inset", label: "Beaded Inset", description: "Furniture-grade inset look", art: "shaker", prompt: "inset-style doors sitting flush within a face frame with a fine bead detail around each opening, recessed flat panels" },
  { id: "fluted", label: "Fluted", description: "Vertical reeded texture", art: "fluted", prompt: "contemporary fluted (vertically reeded) door fronts with fine evenly spaced vertical grooves" },
];

export const finishes: FinishOption[] = [
  { id: "warm-white", label: "Warm White", hex: "#F1ECE2", group: "paint", prompt: "warm soft white painted finish with a satin sheen" },
  { id: "bright-white", label: "Bright White", hex: "#F8F8F5", group: "paint", prompt: "crisp bright white painted finish with a satin sheen" },
  { id: "alabaster", label: "Alabaster", hex: "#E9E1D2", group: "paint", prompt: "creamy alabaster off-white painted finish" },
  { id: "greige", label: "Greige", hex: "#BDB3A3", group: "paint", prompt: "warm greige (gray-beige) painted finish" },
  { id: "mushroom", label: "Mushroom", hex: "#A79C8E", group: "paint", prompt: "muted mushroom taupe painted finish" },
  { id: "sage", label: "Sage", hex: "#9CA38D", group: "paint", prompt: "soft muted sage green painted finish" },
  { id: "forest", label: "Forest", hex: "#3C4A3E", group: "paint", prompt: "deep forest green painted finish" },
  { id: "navy", label: "Deep Navy", hex: "#2E3A4E", group: "paint", prompt: "deep navy blue painted finish" },
  { id: "charcoal", label: "Charcoal", hex: "#34322F", group: "paint", prompt: "matte charcoal gray painted finish" },
  { id: "black", label: "Ink Black", hex: "#1E1E1D", group: "paint", prompt: "matte soft black painted finish" },
  { id: "white-oak", label: "White Oak", hex: "#C9A574", group: "wood", prompt: "natural white oak wood with a clear matte finish and visible straight grain" },
  { id: "rift-oak", label: "Rift Oak", hex: "#B9925F", group: "wood", prompt: "rift-sawn white oak with tight linear grain and a light natural stain" },
  { id: "walnut", label: "Walnut", hex: "#6B4A33", group: "wood", prompt: "rich natural walnut wood with a clear satin finish" },
  { id: "maple", label: "Natural Maple", hex: "#DDBE8F", group: "wood", prompt: "pale natural maple wood with subtle grain and a clear finish" },
  { id: "cherry", label: "Cherry", hex: "#8A4E33", group: "wood", prompt: "warm reddish-brown cherry wood stain" },
  { id: "hickory", label: "Rustic Hickory", hex: "#A57C52", group: "wood", prompt: "rustic hickory wood with pronounced natural color variation and knots" },
  { id: "espresso", label: "Espresso", hex: "#3E2C22", group: "wood", prompt: "dark espresso stained wood" },
];

export const countertops: SurfaceOption[] = [
  { id: "keep", label: "Keep existing", swatch: "linear-gradient(135deg,#d9d4cc 0 50%,#c9c3b9 50% 100%)", prompt: null },
  { id: "white-quartz", label: "White Quartz", swatch: "linear-gradient(135deg,#f4f2ee,#e9e6e0)", prompt: "solid warm white quartz countertops with a subtle polished sheen" },
  { id: "calacatta", label: "Calacatta-Look", swatch: "linear-gradient(120deg,#f6f4f0 0 40%,#c9c2b6 42%,#f6f4f0 45% 70%,#b8b0a3 72%,#f6f4f0 75%)", prompt: "white marble-look quartz countertops with soft gray and gold Calacatta-style veining" },
  { id: "soapstone", label: "Honed Soapstone", swatch: "linear-gradient(135deg,#4a4a48,#3a3b3a)", prompt: "honed dark charcoal soapstone countertops with faint natural veining" },
  { id: "butcher-block", label: "Butcher Block", swatch: "repeating-linear-gradient(90deg,#c08a55 0 10px,#b37d4a 10px 20px)", prompt: "warm oiled wood butcher block countertops" },
  { id: "concrete", label: "Concrete-Look", swatch: "linear-gradient(135deg,#b5b1aa,#a19d96)", prompt: "matte light gray concrete-look countertops" },
  { id: "black-granite", label: "Black Granite", swatch: "radial-gradient(circle at 30% 30%,#3a3a3a 0 1px,transparent 2px) 0 0/6px 6px,#1f1f1f", prompt: "polished absolute black granite countertops" },
];

export const hardwareStyles: SurfaceOption[] = [
  { id: "keep", label: "Keep existing", swatch: "", prompt: null },
  { id: "bar", label: "Bar Pulls", swatch: "", prompt: "slim modern bar pulls" },
  { id: "cup", label: "Cup Pulls", swatch: "", prompt: "classic cup (bin) pulls on drawers and round knobs on doors" },
  { id: "knob", label: "Knobs", swatch: "", prompt: "simple round knobs" },
  { id: "edge", label: "Edge Pulls", swatch: "", prompt: "minimal tab edge pulls mounted on the top edge of doors and drawers" },
  { id: "none", label: "Handleless", swatch: "", prompt: "no visible hardware (push-to-open, handleless look)" },
];

export const hardwareFinishes: SurfaceOption[] = [
  { id: "brass", label: "Brushed Brass", swatch: "linear-gradient(135deg,#d8b56d,#a8823e)", prompt: "brushed brass" },
  { id: "black", label: "Matte Black", swatch: "linear-gradient(135deg,#3a3a3a,#111)", prompt: "matte black" },
  { id: "nickel", label: "Polished Nickel", swatch: "linear-gradient(135deg,#eceae4,#a9a8a3)", prompt: "polished nickel" },
  { id: "bronze", label: "Oil-Rubbed Bronze", swatch: "linear-gradient(135deg,#6b4e37,#2f2219)", prompt: "oil-rubbed bronze" },
  { id: "stainless", label: "Stainless", swatch: "linear-gradient(135deg,#d7d8d8,#8f9192)", prompt: "brushed stainless steel" },
];

export const backsplashes: SurfaceOption[] = [
  { id: "keep", label: "Keep existing", swatch: "linear-gradient(135deg,#d9d4cc 0 50%,#c9c3b9 50% 100%)", prompt: null },
  { id: "white-subway", label: "White Subway", swatch: "repeating-linear-gradient(0deg,#f3f1ec 0 9px,#d8d3ca 9px 10px)", prompt: "classic white 3x6 subway tile backsplash in a running bond pattern with light gray grout" },
  { id: "zellige", label: "Zellige", swatch: "repeating-linear-gradient(90deg,#efe9df 0 11px,#e2d9cb 11px 12px)", prompt: "handmade glossy off-white zellige square tile backsplash with natural variation" },
  { id: "vertical-stack", label: "Vertical Stack", swatch: "repeating-linear-gradient(90deg,#ebe7e0 0 6px,#cfc9bf 6px 7px)", prompt: "matte off-white elongated tile backsplash laid in a vertical stacked pattern" },
  { id: "herringbone", label: "Herringbone", swatch: "repeating-linear-gradient(45deg,#ece8e1 0 6px,#d3cdc3 6px 7px),repeating-linear-gradient(-45deg,#ece8e1 0 6px,#d3cdc3 6px 7px)", prompt: "white marble herringbone tile backsplash" },
  { id: "slab", label: "Full-Height Slab", swatch: "linear-gradient(120deg,#f5f3ef 0 45%,#cbc4b8 47%,#f5f3ef 50%)", prompt: "full-height slab backsplash matching the countertop material" },
];

export const islandOptions = [{ id: "match", label: "Match cabinets" }, { id: "none", label: "No island in photo" }];

const ids = <T extends { id: string }>(list: T[]) => list.map((x) => x.id) as [string, ...string[]];

export const selectionsSchema = z
  .object({
    doorStyle: z.enum(ids(doorStyles)),
    finishMode: z.enum(["single", "two-tone"]),
    cabinetFinish: z.enum(ids(finishes)),
    upperFinish: z.enum(ids(finishes)).optional(),
    lowerFinish: z.enum(ids(finishes)).optional(),
    island: z.union([z.enum(["match", "none"]), z.enum(ids(finishes))]),
    countertop: z.enum(ids(countertops)),
    hardwareStyle: z.enum(ids(hardwareStyles)),
    hardwareFinish: z.enum(ids(hardwareFinishes)),
    backsplash: z.enum(ids(backsplashes)),
    notes: z.string().trim().max(300).default(""),
  })
  .refine((s) => s.finishMode === "single" || (s.upperFinish && s.lowerFinish), {
    message: "Choose both an upper and a lower cabinet finish for two-tone cabinetry",
  });

export type Selections = z.infer<typeof selectionsSchema>;

export const defaultSelections: Selections = {
  doorStyle: "shaker",
  finishMode: "single",
  cabinetFinish: "warm-white",
  upperFinish: "warm-white",
  lowerFinish: "navy",
  island: "white-oak",
  countertop: "white-quartz",
  hardwareStyle: "bar",
  hardwareFinish: "brass",
  backsplash: "keep",
  notes: "",
};

/** Map website collection slugs → sensible starting selections (for /visualizer?style=…). */
export const presetsByCollection: Record<string, Partial<Selections>> = {
  shaker: { doorStyle: "shaker", cabinetFinish: "warm-white", island: "white-oak" },
  modern: { doorStyle: "slab", cabinetFinish: "charcoal", island: "rift-oak", hardwareStyle: "edge", hardwareFinish: "black" },
  traditional: { doorStyle: "raised-panel", cabinetFinish: "alabaster", island: "cherry", hardwareStyle: "cup", hardwareFinish: "bronze", countertop: "calacatta" },
  "natural-wood": { doorStyle: "slim-shaker", cabinetFinish: "white-oak", island: "match", hardwareFinish: "black" },
  contemporary: { doorStyle: "fluted", finishMode: "two-tone", upperFinish: "maple", lowerFinish: "forest", cabinetFinish: "forest", island: "forest", hardwareFinish: "brass" },
};

export const find = {
  door: (id: string) => doorStyles.find((d) => d.id === id),
  finish: (id: string | undefined) => finishes.find((f) => f.id === id),
  countertop: (id: string) => countertops.find((c) => c.id === id),
  hardwareStyle: (id: string) => hardwareStyles.find((h) => h.id === id),
  hardwareFinish: (id: string) => hardwareFinishes.find((h) => h.id === id),
  backsplash: (id: string) => backsplashes.find((b) => b.id === id),
};

/** Human-readable summary, used in the UI, lead records and owner emails. */
export function summarizeSelections(s: Selections): string[] {
  const out: string[] = [];
  out.push(`Door style: ${find.door(s.doorStyle)?.label}`);
  if (s.finishMode === "two-tone") {
    out.push(`Upper cabinets: ${find.finish(s.upperFinish)?.label}`, `Lower cabinets: ${find.finish(s.lowerFinish)?.label}`);
  } else {
    out.push(`Cabinet finish: ${find.finish(s.cabinetFinish)?.label}`);
  }
  if (s.island !== "none") out.push(`Island: ${s.island === "match" ? "Matches cabinets" : find.finish(s.island)?.label}`);
  out.push(`Countertops: ${find.countertop(s.countertop)?.label}`);
  out.push(
    s.hardwareStyle === "keep"
      ? "Hardware: Keep existing"
      : s.hardwareStyle === "none"
        ? "Hardware: Handleless"
        : `Hardware: ${find.hardwareStyle(s.hardwareStyle)?.label} — ${find.hardwareFinish(s.hardwareFinish)?.label}`,
  );
  out.push(`Backsplash: ${find.backsplash(s.backsplash)?.label}`);
  if (s.notes) out.push(`Notes: ${s.notes}`);
  return out;
}

export const DISCLOSURE =
  "AI concept visualization. Not an exact representation of products, colors, dimensions, pricing or installation feasibility.";
