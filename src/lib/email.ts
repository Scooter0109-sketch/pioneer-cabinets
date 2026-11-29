import "server-only";
import { env } from "./env";

/** Sends an email through Resend's REST API. Returns false (and logs) when not configured or on failure. */
export async function sendEmail({ to, subject, html, replyTo }: { to: string; subject: string; html: string; replyTo?: string }) {
  if (!env.resendKey || !to) {
    console.info(`[email] Not sent (RESEND_API_KEY or recipient missing): ${subject}`);
    return false;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.resendKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: env.leadFrom, to: [to], subject, html, reply_to: replyTo }),
    });
    if (!res.ok) {
      console.error("[email] Resend error", res.status, await res.text());
      return false;
    }
    return true;
  } catch (err) {
    console.error("[email] Failed", err);
    return false;
  }
}
