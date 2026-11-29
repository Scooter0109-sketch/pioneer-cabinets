import "server-only";
import { getSupabase } from "@/lib/supabase";
import { env } from "@/lib/env";

const BUCKET = "visualizer";
const g = globalThis as unknown as { __pcFiles?: Map<string, { data: Uint8Array; mime: string }> };
const mem = (g.__pcFiles ??= new Map());

function assertDevFallback() {
  if (env.isProd) throw new Error("Image storage is not configured (Supabase). Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.");
}

export async function putFile(path: string, data: Uint8Array, mime: string) {
  const sb = getSupabase();
  if (!sb) {
    assertDevFallback();
    mem.set(path, { data, mime });
    return;
  }
  const { error } = await sb.storage.from(BUCKET).upload(path, data, { contentType: mime, upsert: true });
  if (error) throw new Error(`Storage upload failed: ${error.message}`);
}

export async function getFile(path: string): Promise<{ data: Uint8Array; mime: string } | null> {
  const sb = getSupabase();
  if (!sb) return mem.get(path) ?? null;
  const { data, error } = await sb.storage.from(BUCKET).download(path);
  if (error || !data) return null;
  return { data: new Uint8Array(await data.arrayBuffer()), mime: data.type || "image/jpeg" };
}

export async function removeFiles(paths: string[]) {
  if (!paths.length) return;
  const sb = getSupabase();
  if (!sb) {
    paths.forEach((p) => mem.delete(p));
    return;
  }
  for (let i = 0; i < paths.length; i += 100) {
    await sb.storage.from(BUCKET).remove(paths.slice(i, i + 100));
  }
}
