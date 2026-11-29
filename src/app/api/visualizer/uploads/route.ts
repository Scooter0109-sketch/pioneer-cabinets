import { resolveVisitor } from "@/modules/visualizer/server/visitor";
import { createSource, VisualizerError } from "@/modules/visualizer/server/service";
import { rateLimit } from "@/lib/rateLimit";
import { json, jsonError, sameOrigin } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return jsonError("FORBIDDEN", "Invalid request origin.", 403);
  try {
    const { visitor, ipHash } = await resolveVisitor(req);
    const rl = rateLimit(`upload:${ipHash}`, 20, 60 * 60 * 1000);
    if (!rl.ok) return jsonError("RATE_LIMITED", "Too many uploads. Please try again later.", 429, { retryAfter: rl.retryAfter });

    const form = await req.formData().catch(() => null);
    const file = form?.get("file");
    if (!(file instanceof File)) return jsonError("NO_FILE", "Please choose a photo to upload.");
    const source = await createSource(visitor!, file, {
      consent: form?.get("consent") === "true",
      isExample: form?.get("example") === "true",
    });
    return json({ sourceId: source.id, previewUrl: `/api/visualizer/image/source/${source.id}`, width: source.width, height: source.height }, 201);
  } catch (err) {
    if (err instanceof VisualizerError) return jsonError(err.code, err.message, err.status);
    console.error("[visualizer/uploads]", err);
    return jsonError("SERVER_ERROR", "We couldn't save your photo. Please try again.", 500);
  }
}
