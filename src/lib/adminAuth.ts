import "server-only";
import { cookies } from "next/headers";
import { env } from "./env";
import { safeEqual, sign } from "./security";

const COOKIE = "pc_admin";
const TTL_MS = 12 * 60 * 60 * 1000;

export const adminConfigured = () => Boolean(env.adminPassword && env.adminSecret && env.adminSecret.length >= 16);

export function checkPassword(password: string) {
  return adminConfigured() && safeEqual(sign(password, env.adminSecret), sign(env.adminPassword, env.adminSecret));
}

export async function createAdminSession() {
  const exp = String(Date.now() + TTL_MS);
  const store = await cookies();
  store.set(COOKIE, `${exp}.${sign(exp, env.adminSecret)}`, {
    httpOnly: true,
    secure: env.isProd,
    sameSite: "strict",
    path: "/",
    maxAge: TTL_MS / 1000,
  });
}

export async function clearAdminSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  if (!adminConfigured()) return false;
  const value = (await cookies()).get(COOKIE)?.value;
  if (!value) return false;
  const [exp, sig] = value.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return safeEqual(sig, sign(exp, env.adminSecret));
}
