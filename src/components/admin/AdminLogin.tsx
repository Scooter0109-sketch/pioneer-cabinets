"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";

export function AdminLogin({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const res = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) return setError(data.error ?? "Login failed.");
    router.refresh();
  };

  if (!configured) {
    return (
      <p className="max-w-md text-stone">
        The dashboard is disabled. Set <code className="bg-cream px-1">ADMIN_PASSWORD</code> and <code className="bg-cream px-1">ADMIN_SESSION_SECRET</code> (16+ characters) in your environment variables, then redeploy.
      </p>
    );
  }
  return (
    <form onSubmit={submit} className="max-w-sm space-y-6">
      <div>
        <label htmlFor="admin-pw" className="field-label">Password</label>
        <input id="admin-pw" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="field" />
      </div>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <Button type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</Button>
    </form>
  );
}
