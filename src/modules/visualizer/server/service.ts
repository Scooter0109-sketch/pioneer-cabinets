import "server-only";
import { randomUUID } from "node:crypto";
import { imageDimensions, sniffImage } from "@/lib/security";
import { buildPrompt } from "../prompt";
import { selectionsSchema, type Selections } from "../config";
import { getProvider } from "../providers";
import { ProviderError } from "../providers/types";
import { getSettings, type VisualizerSettings } from "./settings";
import { repo, type Generation, type Visitor } from "./repository";
import { getFile, putFile } from "./storage";

export class VisualizerError extends Error {
  constructor(public readonly code: string, message: string, public readonly status = 400) {
    super(message);
  }
}

const STALE_MS = 6 * 60 * 1000;
const PROVIDER_TIMEOUT_MS = 270_000;

export async function getQuota(visitor: Visitor, settings?: VisualizerSettings) {
  const s = settings ?? (await getSettings());
  const used = await repo.countForVisitor(visitor.id);
  const allowance = s.freeGenerations + (visitor.email ? s.emailGenerations : 0);
  return {
    used,
    remaining: Math.max(0, allowance - used),
    unlocked: Boolean(visitor.email),
    canUnlock: !visitor.email && s.emailGenerations > 0,
    freeGenerations: s.freeGenerations,
    emailGenerations: s.emailGenerations,
  };
}

export async function createSource(visitor: Visitor, file: File, opts: { consent: boolean; isExample: boolean }) {
  const settings = await getSettings();
  if (!settings.enabled) throw new VisualizerError("DISABLED", "The visualizer is temporarily unavailable.", 503);
  if (!opts.consent && !opts.isExample) throw new VisualizerError("CONSENT_REQUIRED", "Please confirm the photo consent to continue.");
  if (file.size > settings.maxUploadMb * 1024 * 1024) {
    throw new VisualizerError("FILE_TOO_LARGE", `Please upload an image smaller than ${settings.maxUploadMb} MB.`, 413);
  }
  const data = new Uint8Array(await file.arrayBuffer());
  const kind = sniffImage(data);
  if (!kind || kind.mime === "image/heic") {
    throw new VisualizerError("INVALID_TYPE", "Please upload a JPG, PNG or WebP photo of your kitchen.", 415);
  }
  const dims = imageDimensions(data);
  if (dims && (dims.width < 320 || dims.height < 240)) {
    throw new VisualizerError("TOO_SMALL", "This photo is too small. Please use a photo at least 640 pixels wide.");
  }
  const id = randomUUID();
  const storagePath = `sources/${visitor.id}/${id}.${kind.ext}`;
  await putFile(storagePath, data, kind.mime);
  return repo.createSource({
    id,
    visitorId: visitor.id,
    storagePath,
    isExample: opts.isExample,
    width: dims?.width ?? null,
    height: dims?.height ?? null,
    bytes: data.byteLength,
    consent: opts.consent,
  });
}

export async function startGeneration(visitor: Visitor, ipHash: string, input: { sourceId: string; selections?: unknown; variation?: number }) {
  const settings = await getSettings();
  if (!settings.enabled) throw new VisualizerError("DISABLED", "The visualizer is temporarily unavailable.", 503);

  const parsed = selectionsSchema.safeParse(input.selections);
  if (!parsed.success) throw new VisualizerError("INVALID_SELECTIONS", parsed.error.issues[0]?.message ?? "Invalid selections.");
  const selections: Selections = parsed.data;

  const source = await repo.getSource(input.sourceId);
  if (!source || source.visitorId !== visitor.id || source.deletedAt) {
    throw new VisualizerError("SOURCE_NOT_FOUND", "Your photo has expired. Please upload it again.", 404);
  }

  // ── Limits (authoritative, database-backed) ──
  const quota = await getQuota(visitor, settings);
  if (quota.remaining <= 0) {
    if (quota.canUnlock) throw new VisualizerError("EMAIL_REQUIRED", "Enter your email to unlock more designs.", 402);
    throw new VisualizerError("LIMIT_REACHED", "You've reached the design limit. Request a quote and our team will create more options with you.", 429);
  }
  const dayAgo = new Date(Date.now() - 864e5).toISOString();
  const [ipCount, globalCount] = await Promise.all([repo.countSince(dayAgo, ipHash), repo.countSince(dayAgo)]);
  if (ipCount >= settings.perIpDaily) throw new VisualizerError("IP_LIMIT", "Daily design limit reached for this network. Please try again tomorrow.", 429);
  if (globalCount >= settings.globalDailyCap) throw new VisualizerError("GLOBAL_LIMIT", "Our design studio has reached today's capacity. Please try again tomorrow.", 503);

  const provider = getProvider();
  const prompt = buildPrompt(selections, { variation: input.variation });
  return repo.createGeneration({
    id: randomUUID(),
    visitorId: visitor.id,
    sourceId: source.id,
    provider: provider.id,
    model: provider.model,
    demo: provider.isDemo,
    selections,
    prompt,
    ipHash,
  });
}

/** Executes a queued generation. Runs after the HTTP response via `after()`. */
export async function runGeneration(id: string) {
  const started = Date.now();
  const gen = await repo.getGeneration(id);
  if (!gen || gen.status !== "queued") return;
  const settings = await getSettings();
  const provider = getProvider();
  try {
    await repo.updateGeneration(id, { status: "processing" });
    const source = await repo.getSource(gen.sourceId);
    const file = source ? await getFile(source.storagePath) : null;
    if (!source || !file) throw new ProviderError("Source image missing", "Your photo could not be found. Please upload it again.", false);

    const result = await provider.edit({
      image: file.data,
      mime: file.mime,
      width: source.width,
      height: source.height,
      prompt: gen.prompt ?? "",
      quality: settings.quality,
      signal: AbortSignal.timeout(PROVIDER_TIMEOUT_MS),
    });

    await repo.updateGeneration(id, { status: "finalizing" });
    const ext = result.mime === "image/png" ? "png" : result.mime === "image/webp" ? "webp" : "jpg";
    const resultPath = `results/${gen.visitorId}/${id}.${ext}`;
    await putFile(resultPath, result.image, result.mime);
    await repo.updateGeneration(id, {
      status: "completed",
      resultPath,
      durationMs: Date.now() - started,
      usage: result.usage ?? null,
      estimatedCostUsd: provider.isDemo ? 0 : settings.costPerGenerationUsd,
    });
  } catch (err) {
    const userMessage = err instanceof ProviderError ? err.userMessage : "Something went wrong while generating your design. Please try again.";
    console.error(`[visualizer] generation ${id} failed:`, err);
    await repo.updateGeneration(id, { status: "failed", error: userMessage, durationMs: Date.now() - started }).catch(() => {});
  }
}

export async function getGenerationForVisitor(id: string, visitor: Visitor): Promise<Generation | null> {
  const gen = await repo.getGeneration(id);
  if (!gen || gen.visitorId !== visitor.id) return null;
  const active = gen.status === "queued" || gen.status === "processing" || gen.status === "finalizing";
  if (active && Date.now() - new Date(gen.updatedAt).getTime() > STALE_MS) {
    const error = "The design took too long to generate. Please try again — you won't be charged a credit.";
    await repo.updateGeneration(id, { status: "failed", error });
    return { ...gen, status: "failed", error };
  }
  return gen;
}

export function publicGeneration(gen: Generation) {
  return {
    id: gen.id,
    sourceId: gen.sourceId,
    status: gen.status,
    demo: gen.demo,
    selections: gen.selections,
    error: gen.status === "failed" ? gen.error : null,
    resultUrl: gen.status === "completed" ? `/api/visualizer/image/result/${gen.id}` : null,
    createdAt: gen.createdAt,
    updatedAt: gen.updatedAt,
  };
}
