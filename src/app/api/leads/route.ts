import { LEAD_LIMITS } from "@/content/leadOptions";
import { leadSchema, newLeadId, notifyOwner, saveLead, uploadLeadPhoto, type StoredLead } from "@/lib/leads";
import { getClientIp, hashIp, sniffImage, verifyTurnstile } from "@/lib/security";
import { rateLimit } from "@/lib/rateLimit";
import { json, jsonError, sameOrigin } from "@/lib/http";
import { resolveVisitor } from "@/modules/visualizer/server/visitor";
import { repo } from "@/modules/visualizer/server/repository";
import { summarizeSelections } from "@/modules/visualizer/config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const MIN_FILL_MS = 2500;

export async function POST(req: Request) {
  if (!sameOrigin(req)) return jsonError("FORBIDDEN", "Invalid request origin.", 403);
  const ip = getClientIp(req);
  const ipHash = hashIp(ip);

  const rl = rateLimit(`lead:${ipHash}`, 5, 15 * 60 * 1000);
  if (!rl.ok) return jsonError("RATE_LIMITED", "Too many submissions. Please try again shortly or call us directly.", 429);

  const form = await req.formData().catch(() => null);
  if (!form) return jsonError("BAD_REQUEST", "Invalid submission.");

  // ── Spam protection: honeypot + minimum fill time + optional Turnstile ──
  const honeypot = String(form.get("company") ?? "");
  const startedAt = Number(form.get("startedAt") ?? 0);
  if (honeypot || (startedAt && Date.now() - startedAt < MIN_FILL_MS)) {
    // Pretend success so bots learn nothing.
    return json({ id: "ok" }, 201);
  }
  if (!(await verifyTurnstile(form.get("cf-turnstile-response") as string | null, ip))) {
    return jsonError("CAPTCHA_FAILED", "Please complete the verification and try again.");
  }

  const fields: Record<string, string> = {};
  for (const [k, v] of form.entries()) if (typeof v === "string") fields[k] = v;
  const parsed = leadSchema.safeParse(fields);
  if (!parsed.success) {
    const fieldErrors = Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message]));
    return jsonError("VALIDATION", "Please check the highlighted fields.", 422, { fieldErrors });
  }

  const photos = form.getAll("photos").filter((f): f is File => f instanceof File && f.size > 0);
  if (photos.length > LEAD_LIMITS.maxPhotos) return jsonError("TOO_MANY_FILES", `Please attach up to ${LEAD_LIMITS.maxPhotos} photos.`, 422);

  const id = newLeadId();
  try {
    // Validate & upload photos
    const photoPaths: string[] = [];
    for (const [i, file] of photos.entries()) {
      if (file.size > LEAD_LIMITS.maxPhotoBytes) return jsonError("FILE_TOO_LARGE", "Each photo must be smaller than 10 MB.", 413);
      const buf = new Uint8Array(await file.arrayBuffer());
      const kind = sniffImage(buf);
      if (!kind) return jsonError("INVALID_TYPE", "Photos must be JPG, PNG, WebP or HEIC images.", 415);
      photoPaths.push(await uploadLeadPhoto(id, i, buf, kind.mime, kind.ext));
    }

    // Attach an Envision Your Kitchen design (only if it belongs to this visitor)
    let visualizer: StoredLead["visualizer"] = null;
    let selectionSummary: string[] | undefined;
    if (parsed.data.generationId) {
      const { visitor } = await resolveVisitor(req, { create: false });
      const gen = visitor ? await repo.getGeneration(parsed.data.generationId) : null;
      if (gen && visitor && gen.visitorId === visitor.id) {
        const source = await repo.getSource(gen.sourceId);
        visualizer = { generationId: gen.id, sourcePath: source?.storagePath ?? "", resultPath: gen.resultPath, selections: gen.selections };
        selectionSummary = summarizeSelections(gen.selections);
        await repo.updateGeneration(gen.id, { linkedLeadId: id });
      }
    }

    const lead: StoredLead = {
      ...parsed.data,
      id,
      createdAt: new Date().toISOString(),
      photoPaths,
      visualizer,
      ipHash,
      userAgent: req.headers.get("user-agent") ?? "",
    };
    await saveLead(lead);
    await notifyOwner(lead, selectionSummary).catch((e) => console.error("[leads] notify failed", e));
    return json({ id }, 201);
  } catch (err) {
    console.error("[leads] failed", err);
    return jsonError("SERVER_ERROR", "We couldn't submit your request. Please try again or contact us directly.", 500);
  }
}
