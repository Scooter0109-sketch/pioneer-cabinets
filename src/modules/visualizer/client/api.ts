"use client";

import type { Selections } from "../config";

export type Quota = { used: number; remaining: number; unlocked: boolean; canUnlock: boolean; freeGenerations: number; emailGenerations: number };
export type Session = { demo: boolean; enabled: boolean; maxUploadMb: number; quota: Quota };
export type GenerationStatus = "queued" | "processing" | "finalizing" | "completed" | "failed";
export type PublicGeneration = {
  id: string;
  sourceId: string;
  status: GenerationStatus;
  demo: boolean;
  selections: Selections;
  error: string | null;
  resultUrl: string | null;
  createdAt: string;
  updatedAt: string;
};

export class ApiError extends Error {
  constructor(public code: string, message: string, public status: number) {
    super(message);
  }
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, { ...init, credentials: "same-origin" });
  } catch {
    throw new ApiError("NETWORK", "We couldn't reach the server. Check your connection and try again.", 0);
  }
  const data = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string; error?: string } & T;
  if (!res.ok || data.ok === false) throw new ApiError(data.code ?? "ERROR", data.error ?? "Something went wrong. Please try again.", res.status);
  return data;
}

export const api = {
  session: () => request<Session>("/api/visualizer/session"),
  upload: (file: Blob, opts: { consent: boolean; example: boolean }) => {
    const fd = new FormData();
    fd.append("file", file, "kitchen.jpg");
    fd.append("consent", String(opts.consent));
    fd.append("example", String(opts.example));
    return request<{ sourceId: string; previewUrl: string; width: number | null; height: number | null }>("/api/visualizer/uploads", { method: "POST", body: fd });
  },
  generate: (body: { sourceId: string; selections: Selections; variation?: number }) =>
    request<{ generation: PublicGeneration }>("/api/visualizer/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  job: (id: string) => request<{ generation: PublicGeneration; quota?: Quota }>(`/api/visualizer/jobs/${id}`),
  unlock: (email: string) =>
    request<{ quota: Quota }>("/api/visualizer/unlock", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, consent: true }),
    }),
};
