import { env } from "@/lib/env";
import { json, jsonError } from "@/lib/http";
import { getSettings } from "@/modules/visualizer/server/settings";
import { repo } from "@/modules/visualizer/server/repository";
import { removeFiles } from "@/modules/visualizer/server/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Daily retention job (scheduled in vercel.json). Deletes visualizer photos and
 * renderings older than the configured retention window unless they are
 * attached to a lead.
 */
export async function GET(req: Request) {
  if (!env.cronSecret || req.headers.get("authorization") !== `Bearer ${env.cronSecret}`) {
    return jsonError("UNAUTHORIZED", "Unauthorized.", 401);
  }
  const { retentionDays } = await getSettings();
  const before = new Date(Date.now() - retentionDays * 864e5).toISOString();
  const { sources, generations } = await repo.expired(before);
  const paths = [...sources.map((s) => s.storagePath), ...generations.map((g) => g.resultPath).filter((p): p is string => Boolean(p))];
  await removeFiles(paths);
  await repo.markDeleted(sources.map((s) => s.id), generations.map((g) => g.id));
  return json({ deletedSources: sources.length, deletedGenerations: generations.length, retentionDays });
}
