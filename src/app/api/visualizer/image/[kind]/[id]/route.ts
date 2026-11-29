import { resolveVisitor } from "@/modules/visualizer/server/visitor";
import { repo } from "@/modules/visualizer/server/repository";
import { getFile } from "@/modules/visualizer/server/storage";
import { jsonError } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Streams a private visualizer image to the visitor who owns it. */
export async function GET(req: Request, { params }: { params: Promise<{ kind: string; id: string }> }) {
  const { kind, id } = await params;
  if (!["source", "result"].includes(kind) || !/^[0-9a-f-]{36}$/i.test(id)) return jsonError("NOT_FOUND", "Not found.", 404);
  const { visitor } = await resolveVisitor(req, { create: false });
  if (!visitor) return jsonError("NOT_FOUND", "Not found.", 404);

  let path: string | null = null;
  if (kind === "source") {
    const s = await repo.getSource(id);
    if (s && s.visitorId === visitor.id && !s.deletedAt) path = s.storagePath;
  } else {
    const g = await repo.getGeneration(id);
    if (g && g.visitorId === visitor.id) path = g.resultPath;
  }
  const file = path ? await getFile(path) : null;
  if (!file) return jsonError("NOT_FOUND", "Not found.", 404);

  const download = new URL(req.url).searchParams.get("download") === "1";
  return new Response(file.data as unknown as BodyInit, {
    headers: {
      "Content-Type": file.mime,
      "Cache-Control": "private, max-age=3600",
      "X-Robots-Tag": "noindex",
      ...(download ? { "Content-Disposition": `attachment; filename="pioneer-envision-${id.slice(0, 8)}.jpg"` } : {}),
    },
  });
}
