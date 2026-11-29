import { isAdmin } from "@/lib/adminAuth";
import { json, jsonError, sameOrigin } from "@/lib/http";
import { getSettings, settingsSchema, updateSettings } from "@/modules/visualizer/server/settings";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdmin())) return jsonError("UNAUTHORIZED", "Unauthorized.", 401);
  return json({ settings: await getSettings() });
}

export async function PUT(req: Request) {
  if (!sameOrigin(req)) return jsonError("FORBIDDEN", "Invalid request origin.", 403);
  if (!(await isAdmin())) return jsonError("UNAUTHORIZED", "Unauthorized.", 401);
  const parsed = settingsSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return jsonError("INVALID", parsed.error.issues[0]?.message ?? "Invalid settings.", 422);
  return json({ settings: await updateSettings(parsed.data) });
}
