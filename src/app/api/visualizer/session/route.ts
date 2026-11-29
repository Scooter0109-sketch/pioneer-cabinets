import { resolveVisitor } from "@/modules/visualizer/server/visitor";
import { getQuota } from "@/modules/visualizer/server/service";
import { getSettings } from "@/modules/visualizer/server/settings";
import { isDemoMode } from "@/modules/visualizer/providers";
import { json, jsonError } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const { visitor } = await resolveVisitor(req);
    const settings = await getSettings();
    const quota = await getQuota(visitor!, settings);
    return json({ demo: isDemoMode(), enabled: settings.enabled, maxUploadMb: settings.maxUploadMb, quota });
  } catch (err) {
    console.error("[visualizer/session]", err);
    return jsonError("SERVER_ERROR", "The visualizer is temporarily unavailable.", 500);
  }
}
