"use client";

import { useState, type ReactNode } from "react";
import { DoorSwatch } from "@/components/art/CabinetArt";
import { cn } from "@/lib/cn";
import {
  backsplashes,
  countertops,
  doorStyles,
  find,
  finishes,
  hardwareFinishes,
  hardwareStyles,
  type FinishOption,
  type Selections,
} from "../config";

type Props = { selections: Selections; onChange: (s: Selections) => void; disabled?: boolean };

export function OptionsPanel({ selections: s, onChange, disabled }: Props) {
  const set = (patch: Partial<Selections>) => onChange({ ...s, ...patch });
  const [target, setTarget] = useState<"upper" | "lower">("upper");
  const currentFinishId = s.finishMode === "two-tone" ? (target === "upper" ? s.upperFinish : s.lowerFinish) : s.cabinetFinish;
  const door = find.door(s.doorStyle)!;
  const swatchColor = find.finish(s.finishMode === "two-tone" ? s.lowerFinish : s.cabinetFinish)?.hex ?? "#eee";

  const chooseFinish = (id: string) => {
    if (s.finishMode === "single") set({ cabinetFinish: id });
    else set(target === "upper" ? { upperFinish: id } : { lowerFinish: id, cabinetFinish: id });
  };

  return (
    <fieldset disabled={disabled} className="divide-y divide-line disabled:opacity-60">
      <Section n="01" title="Door style" summary={door.label} defaultOpen>
        <div className="grid grid-cols-3 gap-2">
          {doorStyles.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => set({ doorStyle: d.id })}
              aria-pressed={s.doorStyle === d.id}
              className={cn(
                "group flex flex-col items-center gap-2 border px-2 pb-3 pt-4 transition-all duration-300",
                s.doorStyle === d.id ? "border-charcoal bg-cream" : "border-line hover:border-stone/60",
              )}
            >
              <DoorSwatch variant={d.art} color={swatchColor} accent="#2B2925" className="h-16 w-11 transition-transform duration-500 group-hover:-translate-y-0.5" />
              <span className="text-center text-[0.72rem] font-medium leading-tight text-charcoal">{d.label}</span>
            </button>
          ))}
        </div>
        <p className="mt-3 text-xs text-stone">{door.description}</p>
      </Section>

      <Section
        n="02"
        title="Cabinet color"
        summary={s.finishMode === "two-tone" ? `${find.finish(s.upperFinish)?.label} / ${find.finish(s.lowerFinish)?.label}` : find.finish(s.cabinetFinish)?.label}
        defaultOpen
      >
        <Segmented
          value={s.finishMode}
          onChange={(v) => set({ finishMode: v as Selections["finishMode"], upperFinish: s.upperFinish ?? s.cabinetFinish, lowerFinish: s.lowerFinish ?? s.cabinetFinish })}
          options={[
            { value: "single", label: "One color" },
            { value: "two-tone", label: "Two-tone" },
          ]}
        />
        {s.finishMode === "two-tone" && (
          <div className="mt-3 grid grid-cols-2 gap-2">
            {(["upper", "lower"] as const).map((t) => {
              const f = find.finish(t === "upper" ? s.upperFinish : s.lowerFinish);
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTarget(t)}
                  aria-pressed={target === t}
                  className={cn("flex items-center gap-3 border px-3 py-2.5 text-left transition-colors", target === t ? "border-charcoal" : "border-line")}
                >
                  <span className="h-6 w-6 shrink-0 rounded-full border border-line" style={{ background: f?.hex }} />
                  <span className="text-xs leading-tight">
                    <span className="block font-medium text-charcoal">{t === "upper" ? "Upper cabinets" : "Lower cabinets"}</span>
                    <span className="text-stone">{f?.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        )}
        <FinishGrid title="Painted" list={finishes.filter((f) => f.group === "paint")} value={currentFinishId} onSelect={chooseFinish} />
        <FinishGrid title="Natural wood & stain" list={finishes.filter((f) => f.group === "wood")} value={currentFinishId} onSelect={chooseFinish} />
      </Section>

      <Section n="03" title="Kitchen island" summary={s.island === "match" ? "Match cabinets" : s.island === "none" ? "No island" : find.finish(s.island)?.label}>
        <Segmented
          value={s.island === "match" || s.island === "none" ? s.island : "custom"}
          onChange={(v) => set({ island: v === "custom" ? "white-oak" : (v as "match" | "none") })}
          options={[
            { value: "match", label: "Match" },
            { value: "custom", label: "Accent color" },
            { value: "none", label: "No island" },
          ]}
        />
        {s.island !== "match" && s.island !== "none" && (
          <FinishGrid list={finishes} value={s.island} onSelect={(id) => set({ island: id })} />
        )}
      </Section>

      <Section n="04" title="Countertops" summary={find.countertop(s.countertop)?.label}>
        <TileGrid list={countertops} value={s.countertop} onSelect={(id) => set({ countertop: id })} />
      </Section>

      <Section
        n="05"
        title="Hardware"
        summary={s.hardwareStyle === "keep" || s.hardwareStyle === "none" ? find.hardwareStyle(s.hardwareStyle)?.label : `${find.hardwareStyle(s.hardwareStyle)?.label} · ${find.hardwareFinish(s.hardwareFinish)?.label}`}
      >
        <div className="flex flex-wrap gap-2">
          {hardwareStyles.map((h) => (
            <Chip key={h.id} active={s.hardwareStyle === h.id} onClick={() => set({ hardwareStyle: h.id })}>
              {h.label}
            </Chip>
          ))}
        </div>
        {s.hardwareStyle !== "keep" && s.hardwareStyle !== "none" && (
          <div className="mt-5">
            <p className="mb-3 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-stone">Finish</p>
            <div className="flex flex-wrap gap-3">
              {hardwareFinishes.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => set({ hardwareFinish: h.id })}
                  aria-pressed={s.hardwareFinish === h.id}
                  title={h.label}
                  className="flex flex-col items-center gap-1.5"
                >
                  <span
                    className={cn("h-9 w-9 rounded-full ring-offset-2 ring-offset-ivory transition-all", s.hardwareFinish === h.id ? "ring-1 ring-charcoal" : "ring-0")}
                    style={{ background: h.swatch }}
                  />
                  <span className="text-[0.62rem] text-stone">{h.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </Section>

      <Section n="06" title="Backsplash" summary={find.backsplash(s.backsplash)?.label}>
        <TileGrid list={backsplashes} value={s.backsplash} onSelect={(id) => set({ backsplash: id })} />
      </Section>

      <Section n="07" title="Describe your vision" summary={s.notes ? "Added" : "Optional"}>
        <label htmlFor="viz-notes" className="sr-only">Describe your vision</label>
        <textarea
          id="viz-notes"
          value={s.notes}
          maxLength={300}
          rows={3}
          onChange={(e) => set({ notes: e.target.value })}
          placeholder="e.g. warm and airy, matte finish, crown molding to the ceiling…"
          className="w-full resize-none border border-line bg-transparent p-3 text-sm text-charcoal placeholder:text-stone/60 focus:border-charcoal focus:outline-none"
        />
        <p className="mt-1 text-right text-[0.65rem] text-stone">{s.notes.length}/300</p>
      </Section>
    </fieldset>
  );
}

function Section({ n, title, summary, defaultOpen, children }: { n: string; title: string; summary?: string; defaultOpen?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(Boolean(defaultOpen));
  return (
    <div className="py-1">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-center gap-4 py-4 text-left">
        <span className="text-[0.65rem] tracking-[0.18em] text-brand-deep">{n}</span>
        <span className="flex-1 font-serif text-[1.35rem] leading-none text-charcoal">{title}</span>
        {!open && summary && <span className="max-w-[45%] truncate text-xs text-stone">{summary}</span>}
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden className={cn("shrink-0 transition-transform duration-300", open && "rotate-45")}>
          <path d="M6 0v12M0 6h12" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      </button>
      <div className={cn("grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="overflow-hidden">
          <div className="pb-6">{children}</div>
        </div>
      </div>
    </div>
  );
}

function FinishGrid({ title, list, value, onSelect }: { title?: string; list: FinishOption[]; value?: string; onSelect: (id: string) => void }) {
  return (
    <div className="mt-5">
      {title && <p className="mb-3 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-stone">{title}</p>}
      <div className="grid grid-cols-6 gap-x-2 gap-y-3">
        {list.map((f) => (
          <button key={f.id} type="button" onClick={() => onSelect(f.id)} aria-pressed={value === f.id} title={f.label} className="group flex flex-col items-center gap-1.5">
            <span
              className={cn(
                "relative h-9 w-9 rounded-full border border-black/10 ring-offset-2 ring-offset-ivory transition-all duration-300 group-hover:scale-105",
                value === f.id ? "ring-1 ring-charcoal" : "",
              )}
              style={{ background: f.group === "wood" ? `repeating-linear-gradient(100deg, ${f.hex} 0 3px, color-mix(in srgb, ${f.hex} 85%, black) 3px 4px)` : f.hex }}
            />
            <span className="w-full truncate text-center text-[0.6rem] leading-tight text-stone">{f.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function TileGrid({ list, value, onSelect }: { list: { id: string; label: string; swatch: string }[]; value: string; onSelect: (id: string) => void }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {list.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => onSelect(t.id)}
          aria-pressed={value === t.id}
          className={cn("group border p-1.5 text-left transition-colors duration-300", value === t.id ? "border-charcoal" : "border-line hover:border-stone/60")}
        >
          <span className="block aspect-[4/3] w-full" style={{ background: t.swatch }}>
            {t.id === "keep" && <span className="flex h-full items-center justify-center text-[0.6rem] uppercase tracking-[0.14em] text-stone">Current</span>}
          </span>
          <span className="mt-1.5 block truncate px-0.5 text-[0.68rem] font-medium text-charcoal">{t.label}</span>
        </button>
      ))}
    </div>
  );
}

function Segmented({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  return (
    <div className="flex border border-line" role="radiogroup">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn("flex-1 px-3 py-2.5 text-[0.68rem] font-medium uppercase tracking-[0.14em] transition-colors", value === o.value ? "bg-charcoal text-ivory" : "text-stone hover:text-charcoal")}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn("border px-3.5 py-2 text-xs transition-colors", active ? "border-charcoal bg-charcoal text-ivory" : "border-line text-charcoal hover:border-stone/60")}
    >
      {children}
    </button>
  );
}
