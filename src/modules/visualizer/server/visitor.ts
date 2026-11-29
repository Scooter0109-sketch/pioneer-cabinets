import "server-only";
import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { getClientIp, hashIp } from "@/lib/security";
import { repo, type Visitor } from "./repository";

const COOKIE = "pc_vid";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Resolves (or creates) the anonymous visualizer visitor tied to an httpOnly cookie. */
export async function resolveVisitor(req: Request, { create = true } = {}): Promise<{ visitor: Visitor | null; ipHash: string }> {
  const ipHash = hashIp(getClientIp(req));
  const store = await cookies();
  const existing = store.get(COOKIE)?.value;
  if (existing && UUID.test(existing)) {
    const v = await repo.getVisitor(existing);
    if (v) return { visitor: v, ipHash };
    if (create) return { visitor: await repo.createVisitor(existing, ipHash), ipHash };
  }
  if (!create) return { visitor: null, ipHash };
  const id = randomUUID();
  const visitor = await repo.createVisitor(id, ipHash);
  store.set(COOKIE, id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 180,
  });
  return { visitor, ipHash };
}
