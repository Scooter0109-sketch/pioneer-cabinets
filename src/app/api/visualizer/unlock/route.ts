import { z } from "zod";
import { resolveVisitor } from "@/modules/visualizer/server/visitor";
import { repo } from "@/modules/visualizer/server/repository";
import { getQuota } from "@/modules/visualizer/server/service";
import { rateLimit } from "@/lib/rateLimit";
import { json, jsonError, sameOrigin } from "@/lib/http";

export const runtime = "nodejs";

const schema = z.object({
  email: z.string().trim().toLowerCase().email().max(200),
  consent: z.literal(true),
  company: z.string().max(0).optional(), // honeypot
});

export async function POST(req: Request) {
  if (!sameOrigin(req)) return jsonError("FORBIDDEN", "Invalid request origin.", 403);
  const { visitor, ipHash } = await resolveVisitor(req);
  const rl = rateLimit(`unlock:${ipHash}`, 5, 60 * 60 * 1000);
  if (!rl.ok) return jsonError("RATE_LIMITED", "Too many attempts. Please try again later.", 429);
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return jsonError("INVALID", "Please enter a valid email address and accept the terms.");
  await repo.unlockVisitor(visitor!.id, parsed.data.email);
  const fresh = (await repo.getVisitor(visitor!.id)) ?? { ...visitor!, email: parsed.data.email };
  return json({ quota: await getQuota(fresh) });
}
