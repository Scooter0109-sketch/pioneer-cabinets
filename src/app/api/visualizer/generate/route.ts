import { after } from "next/server";
import { z } from "zod";
import { resolveVisitor } from "@/modules/visualizer/server/visitor";
import { publicGeneration, runGeneration, startGeneration, VisualizerError } from "@/modules/visualizer/server/service";
import { rateLimit } from "@/lib/rateLimit";
import { json, jsonError, sameOrigin } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
// Image generation can take 30–120s. The work runs in `after()` within this budget.
export const maxDuration = 300;

const bodySchema = z.object({
  sourceId: z.string().uuid(),
  selections: z.unknown(),
  variation: z.number().int().min(1).max(50).optional(),
});

export async function POST(req: Request) {
  if (!sameOrigin(req)) return jsonError("FORBIDDEN", "Invalid request origin.", 403);
  try {
    const { visitor, ipHash } = await resolveVisitor(req);
    const rl = rateLimit(`gen:${ipHash}`, 6, 10 * 60 * 1000);
    if (!rl.ok) return jsonError("RATE_LIMITED", "Please wait a moment before generating another design.", 429, { retryAfter: rl.retryAfter });

    const body = bodySchema.safeParse(await req.json().catch(() => null));
    if (!body.success) return jsonError("BAD_REQUEST", "Invalid request.");

    const gen = await startGeneration(visitor!, ipHash, body.data);
    after(() => runGeneration(gen.id));
    return json({ generation: publicGeneration(gen) }, 202);
  } catch (err) {
    if (err instanceof VisualizerError) return jsonError(err.code, err.message, err.status);
    console.error("[visualizer/generate]", err);
    return jsonError("SERVER_ERROR", "We couldn't start your design. Please try again.", 500);
  }
}
