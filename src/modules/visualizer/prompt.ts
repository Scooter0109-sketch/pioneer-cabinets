import { find, type Selections } from "./config";

/**
 * Builds the image-edit instruction. The structure is deliberate:
 * 1) strict preservation rules, 2) an explicit, limited change list,
 * 3) realism guidance, 4) customer notes constrained by the rules.
 */
export function buildPrompt(s: Selections, opts: { variation?: number } = {}): string {
  const door = find.door(s.doorStyle);
  const changes: string[] = [];

  if (s.finishMode === "two-tone") {
    changes.push(
      `Replace all cabinet doors and drawer fronts with ${door?.prompt}.`,
      `Upper (wall) cabinets: ${find.finish(s.upperFinish)?.prompt}. Lower (base) cabinets: ${find.finish(s.lowerFinish)?.prompt}.`,
    );
  } else {
    changes.push(`Replace all cabinet doors and drawer fronts with ${door?.prompt}, in a ${find.finish(s.cabinetFinish)?.prompt}.`);
  }

  if (s.island === "match") changes.push("If a kitchen island or peninsula is visible, give it the same door style and the same finish as the base cabinets.");
  else if (s.island !== "none") changes.push(`If a kitchen island or peninsula is visible, give it the same door style in a ${find.finish(s.island)?.prompt}. Do not add an island if none exists.`);

  const counter = find.countertop(s.countertop);
  if (counter?.prompt) changes.push(`Replace the countertop surfaces with ${counter.prompt}, keeping the exact same countertop shape, edges and thickness.`);

  if (s.hardwareStyle === "none") changes.push("Remove visible cabinet hardware for a handleless look.");
  else if (s.hardwareStyle !== "keep") {
    changes.push(`Cabinet hardware: ${find.hardwareStyle(s.hardwareStyle)?.prompt} in ${find.hardwareFinish(s.hardwareFinish)?.prompt}, placed consistently.`);
  }

  const splash = find.backsplash(s.backsplash);
  if (splash?.prompt) changes.push(`Backsplash (only the wall area between countertop and upper cabinets): ${splash.prompt}.`);

  const notes = s.notes.replace(/[\r\n]+/g, " ").replace(/["<>]/g, "").trim();

  return [
    "Photorealistic kitchen renovation edit of the provided photograph. This must look like a real photo of the same room after new cabinetry was installed.",
    "",
    "PRESERVE EXACTLY (do not alter): the camera position, angle, lens and perspective; the room layout and dimensions; the position, size and count of every cabinet box; walls, ceiling, flooring, windows, doors, trim and openings; all appliances (range, hood, refrigerator, dishwasher, microwave), sink and faucet; light fixtures; and anything outside the kitchen. Do not add, remove, move or resize cabinets, appliances, windows, doors or architectural features. Do not invent new rooms, islands, shelves or decor.",
    "",
    "CHANGE ONLY THESE FINISHES:",
    ...changes.map((c) => `- ${c}`),
    "",
    "REALISM: accurate materials and textures (wood grain, paint sheen, stone veining), consistent shadows, reflections and natural lighting that match the original photo's light direction and color temperature. Clean, straight cabinet lines and realistic door gaps. Everything not listed above stays identical to the original image.",
    notes ? `\nCUSTOMER NOTES (apply only where consistent with the rules above, never to change layout or structure): ${notes}` : "",
    opts.variation ? `\nVARIATION ${opts.variation}: produce a fresh, equally faithful interpretation of these same selections (subtle differences in sheen, grain and styling only).` : "",
  ]
    .filter((line) => line !== undefined)
    .join("\n")
    .trim();
}
