"use client";

import { DISCLOSURE } from "../config";

const MAX_SIDE = 1536;

/** Decodes (respecting EXIF orientation), downsizes and re-encodes a photo as JPEG. */
export async function prepareImage(file: Blob): Promise<{ blob: Blob; width: number; height: number }> {
  let source: ImageBitmap | HTMLImageElement | null = null;
  try {
    source = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    source = await new Promise<HTMLImageElement | null>((resolve) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = url;
    });
  }
  if (!source) throw new Error("UNSUPPORTED");
  const w0 = "naturalWidth" in source ? source.naturalWidth : source.width;
  const h0 = "naturalHeight" in source ? source.naturalHeight : source.height;
  if (w0 < 320 || h0 < 240) throw new Error("TOO_SMALL");
  const scale = Math.min(1, MAX_SIDE / Math.max(w0, h0));
  const width = Math.round(w0 * scale);
  const height = Math.round(h0 * scale);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("UNSUPPORTED");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(source, 0, 0, width, height);
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.9));
  if (!blob) throw new Error("UNSUPPORTED");
  return { blob, width, height };
}

/** Downloads a design with the conceptual-visualization disclosure burned into the image. */
export async function downloadWithDisclosure(url: string, filename: string, demo: boolean) {
  const res = await fetch(url, { credentials: "same-origin" });
  const bmp = await createImageBitmap(await res.blob());
  const bar = Math.max(36, Math.round(bmp.width * 0.028));
  const canvas = document.createElement("canvas");
  canvas.width = bmp.width;
  canvas.height = bmp.height + bar;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(bmp, 0, 0);
  ctx.fillStyle = "#1f1d1a";
  ctx.fillRect(0, bmp.height, canvas.width, bar);
  ctx.fillStyle = "rgba(248,245,239,0.85)";
  ctx.font = `${Math.round(bar * 0.34)}px system-ui, sans-serif`;
  ctx.textBaseline = "middle";
  const text = `${demo ? "DEMO — NOT AN AI RENDERING. " : ""}${DISCLOSURE}`;
  ctx.fillText(text, bar * 0.5, bmp.height + bar / 2, canvas.width - bar * 7);
  ctx.textAlign = "right";
  ctx.fillStyle = "#d8c8ae";
  ctx.fillText("Pioneer Cabinets & Flooring · Envision", canvas.width - bar * 0.5, bmp.height + bar / 2);
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.92));
  if (!blob) return;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
