"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";

type Settings = {
  enabled: boolean;
  freeGenerations: number;
  emailGenerations: number;
  perIpDaily: number;
  globalDailyCap: number;
  maxUploadMb: number;
  costPerGenerationUsd: number;
  retentionDays: number;
  quality: "low" | "medium" | "high";
};

const fields: { key: Exclude<keyof Settings, "enabled" | "quality">; label: string; help: string; step?: string }[] = [
  { key: "freeGenerations", label: "Free designs per visitor", help: "Before an email is required" },
  { key: "emailGenerations", label: "Extra designs after email", help: "Additional designs unlocked by email" },
  { key: "perIpDaily", label: "Max designs per network / day", help: "Abuse protection per IP address" },
  { key: "globalDailyCap", label: "Global daily cap", help: "Hard ceiling to protect your API budget" },
  { key: "maxUploadMb", label: "Max upload size (MB)", help: "Photos are resized in the browser first" },
  { key: "costPerGenerationUsd", label: "Est. cost per design (USD)", help: "Used for cost tracking — check your provider's pricing", step: "0.01" },
  { key: "retentionDays", label: "Image retention (days)", help: "Images not attached to a lead are deleted after this" },
];

export function SettingsForm({ initial }: { initial: Settings }) {
  const router = useRouter();
  const [s, setS] = useState(initial);
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const save = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const res = await fetch("/api/admin/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(s) });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    setMsg(res.ok ? "Settings saved." : (data.error ?? "Could not save settings."));
    if (res.ok) router.refresh();
  };

  return (
    <form onSubmit={save} className="space-y-8">
      <label className="flex items-center justify-between gap-4 border-b border-line pb-6">
        <span>
          <span className="block font-medium text-charcoal">Visualizer enabled</span>
          <span className="text-sm text-stone">Turn off to pause all generations immediately</span>
        </span>
        <input type="checkbox" checked={s.enabled} onChange={(e) => setS({ ...s, enabled: e.target.checked })} className="h-5 w-5 accent-[#1f1d1a]" />
      </label>
      <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.key}>
            <label htmlFor={`s-${f.key}`} className="field-label">{f.label}</label>
            <input
              id={`s-${f.key}`}
              type="number"
              min={0}
              step={f.step ?? "1"}
              value={s[f.key]}
              onChange={(e) => setS({ ...s, [f.key]: Number(e.target.value) })}
              className="field"
            />
            <p className="mt-1 text-xs text-stone">{f.help}</p>
          </div>
        ))}
        <div>
          <label htmlFor="s-quality" className="field-label">Image quality</label>
          <select id="s-quality" value={s.quality} onChange={(e) => setS({ ...s, quality: e.target.value as Settings["quality"] })} className="field">
            <option value="low">Low (cheapest)</option>
            <option value="medium">Medium</option>
            <option value="high">High (best)</option>
          </select>
          <p className="mt-1 text-xs text-stone">Higher quality costs more per design</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Button type="submit" disabled={busy}>{busy ? "Saving…" : "Save settings"}</Button>
        {msg && <p className="text-sm text-stone" role="status">{msg}</p>}
      </div>
    </form>
  );
}
