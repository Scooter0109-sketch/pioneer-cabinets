"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { defaultSelections, presetsByCollection, type Selections } from "../config";
import { api, ApiError, type PublicGeneration, type Quota, type Session } from "./api";
import { prepareImage } from "./image";
import { track } from "@/lib/analytics";

export type Step = "upload" | "customize" | "results";
export type Source = { id: string; localUrl: string; serverUrl: string; example: boolean; width: number | null; height: number | null };
export type VizError = { code: string; message: string; retry?: () => void };

const POLL_MS = 2500;

export function useVisualizer() {
  const [session, setSession] = useState<Session | null>(null);
  const [sessionError, setSessionError] = useState<string | null>(null);
  const [step, setStep] = useState<Step>("upload");
  const [source, setSource] = useState<Source | null>(null);
  const [uploading, setUploading] = useState(false);
  const [selections, setSelections] = useState<Selections>(defaultSelections);
  const [designs, setDesigns] = useState<PublicGeneration[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [pending, setPending] = useState<PublicGeneration | null>(null);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [error, setError] = useState<VizError | null>(null);
  const [gateOpen, setGateOpen] = useState(false);
  const variation = useRef(0);
  const pollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const quotaRef = useRef<Quota | null>(null);

  // Session + optional preset from ?style=
  useEffect(() => {
    api
      .session()
      .then((sess) => {
        quotaRef.current = sess.quota;
        setSession(sess);
      })
      .catch((e: ApiError) => setSessionError(e.message));
    const style = new URLSearchParams(window.location.search).get("style");
    if (style && presetsByCollection[style]) setSelections((s) => ({ ...s, ...presetsByCollection[style] }));
    return () => {
      if (pollTimer.current) clearTimeout(pollTimer.current);
    };
  }, []);

  const setQuota = (quota: Quota) => {
    quotaRef.current = quota;
    setSession((s) => (s ? { ...s, quota } : s));
  };

  const upload = useCallback(async (file: Blob, opts: { consent: boolean; example?: boolean }) => {
    setError(null);
    setUploading(true);
    try {
      const prepared = await prepareImage(file).catch((e: Error) => {
        throw new ApiError(
          e.message === "TOO_SMALL" ? "TOO_SMALL" : "INVALID_TYPE",
          e.message === "TOO_SMALL" ? "This photo is too small. Please use a larger photo." : "We couldn't read that file. Please upload a JPG, PNG or WebP photo.",
          400,
        );
      });
      const res = await api.upload(prepared.blob, { consent: opts.consent, example: Boolean(opts.example) });
      setSource((prev) => {
        if (prev?.localUrl) URL.revokeObjectURL(prev.localUrl);
        return { id: res.sourceId, localUrl: URL.createObjectURL(prepared.blob), serverUrl: res.previewUrl, example: Boolean(opts.example), width: prepared.width, height: prepared.height };
      });
      setDesigns([]);
      setActiveId(null);
      setStep("customize");
      track("visualizer_upload", { example: Boolean(opts.example) });
    } catch (e) {
      const err = e as ApiError;
      setError({ code: err.code, message: err.message });
    } finally {
      setUploading(false);
    }
  }, []);

  const loadExample = useCallback(async () => {
    try {
      const res = await fetch("/visualizer/example-kitchen.jpg");
      if (!res.ok) throw new Error();
      await upload(await res.blob(), { consent: true, example: true });
    } catch {
      setError({ code: "EXAMPLE", message: "The example kitchen couldn't be loaded. Please upload your own photo." });
    }
  }, [upload]);

  const poll = useCallback((id: string) => {
    const tick = async () => {
      try {
        const { generation, quota } = await api.job(id);
        setPending(generation);
        if (quota) setQuota(quota);
        if (generation.status === "completed") {
          setDesigns((d) => [generation, ...d.filter((x) => x.id !== generation.id)]);
          setActiveId(generation.id);
          setPending(null);
          setStep("results");
          track("visualizer_complete", { demo: generation.demo });
          return;
        }
        if (generation.status === "failed") {
          setPending(null);
          setError({ code: "FAILED", message: generation.error ?? "Generation failed. Please try again." });
          return;
        }
      } catch (e) {
        const err = e as ApiError;
        if (err.code !== "NETWORK") {
          setPending(null);
          setError({ code: err.code, message: err.message });
          return;
        }
      }
      pollTimer.current = setTimeout(tick, POLL_MS);
    };
    pollTimer.current = setTimeout(tick, 1200);
  }, []);

  const generate = useCallback(
    async (opts: { variation?: boolean } = {}) => {
      if (!source || pending) return;
      setError(null);
      const q = quotaRef.current;
      if (q && q.remaining <= 0) {
        if (q.canUnlock) setGateOpen(true);
        else setError({ code: "LIMIT_REACHED", message: "You've used all available designs. Request a quote and our team will explore more options with you." });
        return;
      }
      const v = opts.variation ? ++variation.current : undefined;
      try {
        setStartedAt(Date.now());
        const { generation } = await api.generate({ sourceId: source.id, selections, variation: v });
        setPending(generation);
        if (q) setQuota({ ...q, used: q.used + 1, remaining: Math.max(0, q.remaining - 1) });
        track("visualizer_generate", { door: selections.doorStyle, finish: selections.cabinetFinish, variation: Boolean(v) });
        poll(generation.id);
      } catch (e) {
        const err = e as ApiError;
        if (err.code === "EMAIL_REQUIRED") {
          setGateOpen(true);
          return;
        }
        if (err.code === "SOURCE_NOT_FOUND") {
          setSource(null);
          setStep("upload");
        }
        setError({ code: err.code, message: err.message });
      }
    },
    [source, pending, selections, poll],
  );

  const unlock = useCallback(async (email: string) => {
    const { quota } = await api.unlock(email);
    setQuota(quota);
    setGateOpen(false);
    track("visualizer_email_unlock");
    return quota;
  }, []);

  const reset = useCallback(() => {
    setSource(null);
    setDesigns([]);
    setActiveId(null);
    setError(null);
    setStep("upload");
  }, []);

  return {
    session,
    sessionError,
    step,
    setStep,
    source,
    uploading,
    upload,
    loadExample,
    selections,
    setSelections,
    designs,
    active: designs.find((d) => d.id === activeId) ?? null,
    setActiveId,
    pending,
    startedAt,
    generate,
    error,
    setError,
    gateOpen,
    setGateOpen,
    unlock,
    reset,
  };
}

export type VisualizerState = ReturnType<typeof useVisualizer>;
