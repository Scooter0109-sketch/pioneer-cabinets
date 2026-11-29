/**
 * Envision Your Kitchen — public module surface.
 * Client code: import from "@/modules/visualizer/client/Visualizer".
 * Server code: import from "@/modules/visualizer/server/*" inside route handlers.
 */
export * from "./config";
export { buildPrompt } from "./prompt";
export type { ImageEditProvider, EditRequest, EditResult } from "./providers/types";
