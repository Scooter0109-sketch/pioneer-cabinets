import "server-only";
import { z } from "zod";
import { getSupabase } from "@/lib/supabase";

export const settingsSchema = z.object({
  enabled: z.boolean(),
  freeGenerations: z.number().int().min(0).max(20),
  emailGenerations: z.number().int().min(0).max(100),
  perIpDaily: z.number().int().min(1).max(500),
  globalDailyCap: z.number().int().min(1).max(10000),
  maxUploadMb: z.number().min(1).max(20),
  costPerGenerationUsd: z.number().min(0).max(10),
  retentionDays: z.number().int().min(1).max(365),
  quality: z.enum(["low", "medium", "high"]),
});

export type VisualizerSettings = z.infer<typeof settingsSchema>;

export const defaultSettings: VisualizerSettings = {
  enabled: true,
  freeGenerations: 1,
  emailGenerations: 4,
  perIpDaily: 12,
  globalDailyCap: 150,
  maxUploadMb: 10,
  costPerGenerationUsd: 0.25,
  retentionDays: 30,
  quality: (process.env.OPENAI_IMAGE_QUALITY as VisualizerSettings["quality"]) || "high",
};

const g = globalThis as unknown as { __pcSettings?: VisualizerSettings; __pcSettingsAt?: number };

export async function getSettings(): Promise<VisualizerSettings> {
  const sb = getSupabase();
  if (!sb) return (g.__pcSettings ??= { ...defaultSettings });
  if (g.__pcSettings && g.__pcSettingsAt && Date.now() - g.__pcSettingsAt < 30_000) return g.__pcSettings;
  const { data } = await sb.from("app_settings").select("visualizer").eq("id", 1).maybeSingle();
  const merged = settingsSchema.safeParse({ ...defaultSettings, ...((data?.visualizer as object) ?? {}) });
  g.__pcSettings = merged.success ? merged.data : { ...defaultSettings };
  g.__pcSettingsAt = Date.now();
  return g.__pcSettings;
}

export async function updateSettings(next: VisualizerSettings) {
  const parsed = settingsSchema.parse(next);
  const sb = getSupabase();
  if (sb) {
    const { error } = await sb.from("app_settings").upsert({ id: 1, visualizer: parsed, updated_at: new Date().toISOString() });
    if (error) throw new Error(error.message);
  }
  g.__pcSettings = parsed;
  g.__pcSettingsAt = Date.now();
  return parsed;
}
