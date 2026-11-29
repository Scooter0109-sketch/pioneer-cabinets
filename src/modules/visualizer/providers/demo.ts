import type { EditRequest, EditResult, ImageEditProvider } from "./types";

/**
 * DEMONSTRATION provider — used when no API key is configured.
 * It performs NO AI rendering: it returns the original photo unchanged so
 * the full workflow (upload → generate → compare → quote) can be tested.
 * The UI labels every demo result clearly as "Demo — not an AI rendering".
 */
export class DemoProvider implements ImageEditProvider {
  readonly id = "demo";
  readonly model = "none";
  readonly isDemo = true;
  async edit(req: EditRequest): Promise<EditResult> {
    await new Promise((r) => setTimeout(r, 2500)); // simulate network latency only
    return { image: req.image, mime: req.mime, usage: null };
  }
}
