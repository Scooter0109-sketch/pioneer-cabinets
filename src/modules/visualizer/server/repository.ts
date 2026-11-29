import "server-only";
import { getSupabase } from "@/lib/supabase";
import type { Selections } from "../config";

export type GenerationStatus = "queued" | "processing" | "finalizing" | "completed" | "failed";

export type Visitor = { id: string; email: string | null; unlockedAt: string | null; createdAt: string };
export type Source = { id: string; visitorId: string; storagePath: string; isExample: boolean; width: number | null; height: number | null; createdAt: string; deletedAt: string | null };
export type Generation = {
  id: string;
  visitorId: string;
  sourceId: string;
  status: GenerationStatus;
  provider: string;
  model: string | null;
  demo: boolean;
  selections: Selections;
  prompt: string | null;
  resultPath: string | null;
  error: string | null;
  estimatedCostUsd: number;
  usage: unknown;
  durationMs: number | null;
  ipHash: string | null;
  linkedLeadId: string | null;
  createdAt: string;
  updatedAt: string;
};

/* ── In-memory fallback for local development without Supabase ─────────── */
type Mem = { visitors: Map<string, Visitor>; sources: Map<string, Source>; generations: Map<string, Generation> };
const g = globalThis as unknown as { __pcViz?: Mem };
const mem = (g.__pcViz ??= { visitors: new Map(), sources: new Map(), generations: new Map() });

const now = () => new Date().toISOString();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;

const toGeneration = (r: Row): Generation => ({
  id: r.id,
  visitorId: r.visitor_id,
  sourceId: r.source_id,
  status: r.status,
  provider: r.provider,
  model: r.model,
  demo: r.demo,
  selections: r.selections,
  prompt: r.prompt,
  resultPath: r.result_path,
  error: r.error,
  estimatedCostUsd: Number(r.estimated_cost_usd ?? 0),
  usage: r.usage,
  durationMs: r.duration_ms,
  ipHash: r.ip_hash,
  linkedLeadId: r.linked_lead_id,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
});

const toSource = (r: Row): Source => ({
  id: r.id,
  visitorId: r.visitor_id,
  storagePath: r.storage_path,
  isExample: r.is_example,
  width: r.width,
  height: r.height,
  createdAt: r.created_at,
  deletedAt: r.deleted_at,
});

export const repo = {
  async getVisitor(id: string): Promise<Visitor | null> {
    const sb = getSupabase();
    if (!sb) return mem.visitors.get(id) ?? null;
    const { data } = await sb.from("visualizer_visitors").select("*").eq("id", id).maybeSingle();
    return data ? { id: data.id, email: data.email, unlockedAt: data.unlocked_at, createdAt: data.created_at } : null;
  },

  async createVisitor(id: string, ipHash: string): Promise<Visitor> {
    const v: Visitor = { id, email: null, unlockedAt: null, createdAt: now() };
    const sb = getSupabase();
    if (!sb) {
      mem.visitors.set(id, v);
      return v;
    }
    const { error } = await sb.from("visualizer_visitors").upsert({ id, ip_hash: ipHash }, { onConflict: "id", ignoreDuplicates: true });
    if (error) throw new Error(error.message);
    return (await this.getVisitor(id)) ?? v;
  },

  async unlockVisitor(id: string, email: string) {
    const sb = getSupabase();
    const unlockedAt = now();
    if (!sb) {
      const v = mem.visitors.get(id);
      if (v) mem.visitors.set(id, { ...v, email, unlockedAt });
      return;
    }
    const { error } = await sb.from("visualizer_visitors").update({ email, email_consent: true, unlocked_at: unlockedAt }).eq("id", id);
    if (error) throw new Error(error.message);
  },

  async createSource(s: Omit<Source, "createdAt" | "deletedAt"> & { bytes: number; consent: boolean }): Promise<Source> {
    const sb = getSupabase();
    if (!sb) {
      const src: Source = { id: s.id, visitorId: s.visitorId, storagePath: s.storagePath, isExample: s.isExample, width: s.width, height: s.height, createdAt: now(), deletedAt: null };
      mem.sources.set(s.id, src);
      return src;
    }
    const { data, error } = await sb
      .from("visualizer_sources")
      .insert({ id: s.id, visitor_id: s.visitorId, storage_path: s.storagePath, is_example: s.isExample, width: s.width, height: s.height, bytes: s.bytes, consent: s.consent })
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return toSource(data);
  },

  async getSource(id: string): Promise<Source | null> {
    const sb = getSupabase();
    if (!sb) return mem.sources.get(id) ?? null;
    const { data } = await sb.from("visualizer_sources").select("*").eq("id", id).maybeSingle();
    return data ? toSource(data) : null;
  },

  async createGeneration(gen: Pick<Generation, "id" | "visitorId" | "sourceId" | "provider" | "model" | "demo" | "selections" | "prompt" | "ipHash">): Promise<Generation> {
    const sb = getSupabase();
    if (!sb) {
      const full: Generation = { ...gen, status: "queued", resultPath: null, error: null, estimatedCostUsd: 0, usage: null, durationMs: null, linkedLeadId: null, createdAt: now(), updatedAt: now() };
      mem.generations.set(gen.id, full);
      return full;
    }
    const { data, error } = await sb
      .from("visualizer_generations")
      .insert({ id: gen.id, visitor_id: gen.visitorId, source_id: gen.sourceId, provider: gen.provider, model: gen.model, demo: gen.demo, selections: gen.selections, prompt: gen.prompt, ip_hash: gen.ipHash })
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return toGeneration(data);
  },

  async updateGeneration(id: string, patch: Partial<Pick<Generation, "status" | "resultPath" | "error" | "estimatedCostUsd" | "usage" | "durationMs" | "linkedLeadId">>) {
    const sb = getSupabase();
    if (!sb) {
      const cur = mem.generations.get(id);
      if (cur) mem.generations.set(id, { ...cur, ...patch, updatedAt: now() });
      return;
    }
    const row: Record<string, unknown> = { updated_at: now() };
    if (patch.status) row.status = patch.status;
    if (patch.resultPath !== undefined) row.result_path = patch.resultPath;
    if (patch.error !== undefined) row.error = patch.error;
    if (patch.estimatedCostUsd !== undefined) row.estimated_cost_usd = patch.estimatedCostUsd;
    if (patch.usage !== undefined) row.usage = patch.usage;
    if (patch.durationMs !== undefined) row.duration_ms = patch.durationMs;
    if (patch.linkedLeadId !== undefined) row.linked_lead_id = patch.linkedLeadId;
    const { error } = await sb.from("visualizer_generations").update(row).eq("id", id);
    if (error) throw new Error(error.message);
  },

  async getGeneration(id: string): Promise<Generation | null> {
    const sb = getSupabase();
    if (!sb) return mem.generations.get(id) ?? null;
    const { data } = await sb.from("visualizer_generations").select("*").eq("id", id).maybeSingle();
    return data ? toGeneration(data) : null;
  },

  /** Counts generations that consumed (or are consuming) a credit — failures are not counted. */
  async countForVisitor(visitorId: string): Promise<number> {
    const sb = getSupabase();
    if (!sb) return [...mem.generations.values()].filter((x) => x.visitorId === visitorId && x.status !== "failed").length;
    const { count } = await sb.from("visualizer_generations").select("id", { count: "exact", head: true }).eq("visitor_id", visitorId).neq("status", "failed");
    return count ?? 0;
  },

  async countSince(sinceIso: string, ipHash?: string): Promise<number> {
    const sb = getSupabase();
    if (!sb) return [...mem.generations.values()].filter((x) => x.createdAt >= sinceIso && x.status !== "failed" && (!ipHash || x.ipHash === ipHash)).length;
    let q = sb.from("visualizer_generations").select("id", { count: "exact", head: true }).gte("created_at", sinceIso).neq("status", "failed");
    if (ipHash) q = q.eq("ip_hash", ipHash);
    const { count } = await q;
    return count ?? 0;
  },

  async stats() {
    const sb = getSupabase();
    const day = new Date(Date.now() - 864e5).toISOString();
    const week = new Date(Date.now() - 7 * 864e5).toISOString();
    const month = new Date(Date.now() - 30 * 864e5).toISOString();
    if (!sb) {
      const gens = [...mem.generations.values()];
      const sum = (since: string) => gens.filter((x) => x.createdAt >= since && x.status === "completed");
      return {
        generations: { day: sum(day).length, week: sum(week).length, month: sum(month).length, total: gens.filter((x) => x.status === "completed").length },
        failed30: gens.filter((x) => x.createdAt >= month && x.status === "failed").length,
        cost30: sum(month).reduce((a, x) => a + x.estimatedCostUsd, 0),
        visitors30: new Set(sum(month).map((x) => x.visitorId)).size,
        uploads30: [...mem.sources.values()].filter((s) => s.createdAt >= month).length,
        unlocks30: [...mem.visitors.values()].filter((v) => v.unlockedAt && v.unlockedAt >= month).length,
        linkedLeads30: gens.filter((x) => x.createdAt >= month && x.linkedLeadId).length,
      };
    }
    const count = async (table: string, build: (q: any) => any) => {
      const { count: c } = await build(sb.from(table).select("id", { count: "exact", head: true }));
      return c ?? 0;
    };
    const [d, w, m, total, failed30, uploads30, unlocks30, linkedLeads30] = await Promise.all([
      count("visualizer_generations", (q) => q.eq("status", "completed").gte("created_at", day)),
      count("visualizer_generations", (q) => q.eq("status", "completed").gte("created_at", week)),
      count("visualizer_generations", (q) => q.eq("status", "completed").gte("created_at", month)),
      count("visualizer_generations", (q) => q.eq("status", "completed")),
      count("visualizer_generations", (q) => q.eq("status", "failed").gte("created_at", month)),
      count("visualizer_sources", (q) => q.gte("created_at", month)),
      count("visualizer_visitors", (q) => q.gte("unlocked_at", month)),
      count("leads", (q) => q.not("visualizer_generation_id", "is", null).gte("created_at", month)),
    ]);
    const { data: costRows } = await sb.from("visualizer_generations").select("estimated_cost_usd, visitor_id").eq("status", "completed").gte("created_at", month).limit(10000);
    return {
      generations: { day: d, week: w, month: m, total },
      failed30,
      cost30: ((costRows ?? []) as Row[]).reduce((a: number, r: Row) => a + Number(r.estimated_cost_usd ?? 0), 0),
      visitors30: new Set(((costRows ?? []) as Row[]).map((r: Row) => r.visitor_id)).size,
      uploads30,
      unlocks30,
      linkedLeads30,
    };
  },

  /** Images older than the retention window that are not attached to a lead. */
  async expired(beforeIso: string): Promise<{ sources: Source[]; generations: Generation[] }> {
    const sb = getSupabase();
    if (!sb) {
      const gens = [...mem.generations.values()].filter((x) => x.createdAt < beforeIso && !x.linkedLeadId);
      const keepSources = new Set([...mem.generations.values()].filter((x) => x.linkedLeadId).map((x) => x.sourceId));
      const sources = [...mem.sources.values()].filter((s) => s.createdAt < beforeIso && !s.deletedAt && !keepSources.has(s.id));
      return { sources, generations: gens };
    }
    const { data: gens } = await sb.from("visualizer_generations").select("*").lt("created_at", beforeIso).is("linked_lead_id", null).is("deleted_at", null).limit(1000);
    const { data: linked } = await sb.from("visualizer_generations").select("source_id").not("linked_lead_id", "is", null);
    const keep = new Set(((linked ?? []) as Row[]).map((r: Row) => r.source_id));
    const { data: srcs } = await sb.from("visualizer_sources").select("*").lt("created_at", beforeIso).is("deleted_at", null).limit(1000);
    return { generations: ((gens ?? []) as Row[]).map(toGeneration), sources: ((srcs ?? []) as Row[]).map(toSource).filter((s: Source) => !keep.has(s.id)) };
  },

  async markDeleted(sourceIds: string[], generationIds: string[]) {
    const sb = getSupabase();
    const ts = now();
    if (!sb) {
      sourceIds.forEach((id) => mem.sources.delete(id));
      generationIds.forEach((id) => mem.generations.delete(id));
      return;
    }
    if (generationIds.length) await sb.from("visualizer_generations").update({ deleted_at: ts, result_path: null }).in("id", generationIds);
    if (sourceIds.length) await sb.from("visualizer_sources").update({ deleted_at: ts }).in("id", sourceIds);
  },
};
