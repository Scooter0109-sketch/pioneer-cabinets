import { checkPassword, createAdminSession, adminConfigured } from "@/lib/adminAuth";
import { rateLimit } from "@/lib/rateLimit";
import { getClientIp, hashIp } from "@/lib/security";
import { json, jsonError, sameOrigin } from "@/lib/http";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return jsonError("FORBIDDEN", "Invalid request origin.", 403);
  if (!adminConfigured()) return jsonError("NOT_CONFIGURED", "Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET to enable the dashboard.", 503);
  const rl = rateLimit(`admin:${hashIp(getClientIp(req))}`, 8, 15 * 60 * 1000);
  if (!rl.ok) return jsonError("RATE_LIMITED", "Too many attempts. Try again later.", 429);
  const body = (await req.json().catch(() => ({}))) as { password?: string };
  if (!body.password || !checkPassword(body.password)) return jsonError("INVALID", "Incorrect password.", 401);
  await createAdminSession();
  return json({});
}
