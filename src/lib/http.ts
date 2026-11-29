import "server-only";
import { NextResponse } from "next/server";

export function jsonError(code: string, message: string, status = 400, extra: Record<string, unknown> = {}) {
  return NextResponse.json({ ok: false, code, error: message, ...extra }, { status, headers: { "Cache-Control": "no-store" } });
}

export function json(data: Record<string, unknown>, status = 200) {
  return NextResponse.json({ ok: true, ...data }, { status, headers: { "Cache-Control": "no-store" } });
}

/** Rejects cross-site POSTs (basic CSRF protection for JSON/form endpoints). */
export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === (req.headers.get("x-forwarded-host") ?? req.headers.get("host"));
  } catch {
    return false;
  }
}
