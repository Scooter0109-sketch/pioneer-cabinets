import { resolveVisitor } from "@/modules/visualizer/server/visitor";
import { getGenerationForVisitor, getQuota, publicGeneration } from "@/modules/visualizer/server/service";
import { json, jsonError } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return jsonError("NOT_FOUND", "Design not found.", 404);
  const { visitor } = await resolveVisitor(req, { create: false });
  if (!visitor) return jsonError("NOT_FOUND", "Design not found.", 404);
  const gen = await getGenerationForVisitor(id, visitor);
  if (!gen) return jsonError("NOT_FOUND", "Design not found.", 404);
  const done = gen.status === "completed" || gen.status === "failed";
  return json({ generation: publicGeneration(gen), quota: done ? await getQuota(visitor) : undefined });
}
