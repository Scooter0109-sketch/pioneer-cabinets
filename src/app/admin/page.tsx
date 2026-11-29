import type { Metadata } from "next";
import { adminConfigured, isAdmin } from "@/lib/adminAuth";
import { hasSupabase } from "@/lib/env";
import { getSupabase } from "@/lib/supabase";
import { memoryLeads } from "@/lib/leads";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { LogoutButton } from "@/components/admin/LogoutButton";
import { getSettings } from "@/modules/visualizer/server/settings";
import { repo } from "@/modules/visualizer/server/repository";
import { isDemoMode } from "@/modules/visualizer/providers";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

type LeadRow = { id: string; created_at: string; type: string; full_name: string; email: string; phone: string; zip: string; budget: string | null; visualizer_generation_id: string | null };

async function recentLeads(): Promise<{ rows: LeadRow[]; total30: number }> {
  const sb = getSupabase();
  if (!sb) {
    const rows = memoryLeads.slice(0, 25).map((l) => ({
      id: l.id, created_at: l.createdAt, type: l.type, full_name: l.fullName, email: l.email, phone: l.phone, zip: l.zip, budget: l.budget ?? null, visualizer_generation_id: l.visualizer?.generationId ?? null,
    }));
    return { rows, total30: memoryLeads.length };
  }
  const since = new Date(Date.now() - 30 * 864e5).toISOString();
  const [{ data }, { count }] = await Promise.all([
    sb.from("leads").select("id, created_at, type, full_name, email, phone, zip, budget, visualizer_generation_id").order("created_at", { ascending: false }).limit(25),
    sb.from("leads").select("id", { count: "exact", head: true }).gte("created_at", since),
  ]);
  return { rows: (data as LeadRow[]) ?? [], total30: count ?? 0 };
}

export default async function AdminPage() {
  if (!(await isAdmin())) {
    return (
      <section className="container-x min-h-[70vh] pb-24 pt-40">
        <p className="eyebrow">Pioneer Cabinets & Flooring</p>
        <h1 className="mb-10 mt-4 text-headline">Admin dashboard</h1>
        <AdminLogin configured={adminConfigured()} />
      </section>
    );
  }

  const [settings, stats, leads] = await Promise.all([getSettings(), repo.stats(), recentLeads()]);
  const conversion = stats.visitors30 ? ((stats.linkedLeads30 / stats.visitors30) * 100).toFixed(1) : "0.0";
  const cards = [
    { label: "Designs (24h)", value: stats.generations.day },
    { label: "Designs (7 days)", value: stats.generations.week },
    { label: "Designs (30 days)", value: stats.generations.month },
    { label: "Est. cost (30 days)", value: `$${stats.cost30.toFixed(2)}` },
    { label: "Photos uploaded (30d)", value: stats.uploads30 },
    { label: "Email unlocks (30d)", value: stats.unlocks30 },
    { label: "Visualizer → quote (30d)", value: `${stats.linkedLeads30} · ${conversion}%` },
    { label: "All leads (30d)", value: leads.total30 },
  ];

  return (
    <section className="container-x pb-24 pt-36">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow">Pioneer Cabinets & Flooring</p>
          <h1 className="mt-4 text-headline">Admin dashboard</h1>
        </div>
        <LogoutButton />
      </div>

      <div className="mt-8 flex flex-wrap gap-3 text-xs">
        <Status ok={hasSupabase()} label={hasSupabase() ? "Supabase connected" : "Supabase not configured — using temporary in-memory storage"} />
        <Status ok={!isDemoMode()} label={isDemoMode() ? "Visualizer in DEMO mode (no OPENAI_API_KEY)" : `Live AI: ${process.env.OPENAI_IMAGE_MODEL || "gpt-image-1.5"}`} />
        <Status ok={Boolean(process.env.RESEND_API_KEY && process.env.LEAD_NOTIFICATION_EMAIL)} label={process.env.RESEND_API_KEY ? "Lead emails enabled" : "Lead emails disabled (no RESEND_API_KEY)"} />
        {stats.failed30 > 0 && <Status ok={false} label={`${stats.failed30} failed generations (30d)`} />}
      </div>

      <ul className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <li key={c.label} className="bg-ivory p-6">
            <p className="text-[0.65rem] uppercase tracking-[0.18em] text-stone">{c.label}</p>
            <p className="mt-3 font-serif text-[2.4rem] leading-none text-charcoal">{c.value}</p>
          </li>
        ))}
      </ul>

      <div className="mt-16 grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-serif text-title">Visualizer limits & cost controls</h2>
          <p className="mb-8 mt-2 text-sm text-stone">Changes apply within about 30 seconds.</p>
          <SettingsForm initial={settings} />
        </div>
        <div className="lg:col-span-7">
          <h2 className="font-serif text-title">Recent leads</h2>
          <p className="mb-8 mt-2 text-sm text-stone">Full records, photos and designs are in Supabase → Table editor → leads.</p>
          {leads.rows.length === 0 ? (
            <p className="border border-dashed border-line p-8 text-center text-stone">No leads yet.</p>
          ) : (
            <div className="overflow-x-auto border border-line">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-cream text-[0.65rem] uppercase tracking-[0.16em] text-stone">
                  <tr>{["Date", "Name", "Contact", "ZIP", "Budget", "Type"].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {leads.rows.map((l) => (
                    <tr key={l.id}>
                      <td className="whitespace-nowrap px-4 py-3 text-stone">{new Date(l.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</td>
                      <td className="px-4 py-3 text-charcoal">{l.full_name}</td>
                      <td className="px-4 py-3"><a href={`mailto:${l.email}`} className="block underline-offset-2 hover:underline">{l.email}</a><span className="text-stone">{l.phone}</span></td>
                      <td className="px-4 py-3">{l.zip}</td>
                      <td className="px-4 py-3 text-stone">{l.budget ?? "—"}</td>
                      <td className="px-4 py-3">
                        <span className="capitalize">{l.type}</span>
                        {l.visualizer_generation_id && <span className="ml-2 bg-brand/15 px-1.5 py-0.5 text-[0.6rem] uppercase tracking-wider text-brand-deep">Design</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Status({ ok, label }: { ok: boolean; label: string }) {
  return (
    <span className={`inline-flex items-center gap-2 border px-3 py-1.5 ${ok ? "border-line text-charcoal" : "border-brand/50 bg-brand/10 text-brand-deep"}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${ok ? "bg-emerald-600" : "bg-brand"}`} />
      {label}
    </span>
  );
}
