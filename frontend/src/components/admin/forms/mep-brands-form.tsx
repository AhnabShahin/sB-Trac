"use client";

import {
  AddButton,
  EmptyRow,
  Field,
  MediaField,
  SectionCard,
  TextInput,
} from "@/components/admin/form-primitives";
import type { ServiceBrandsSectionContent } from "@/data/content-types";

export const EMPTY_MEP_BRANDS: ServiceBrandsSectionContent = { eyebrow: "", heading: "", brands: [] };

export function MepBrandsForm({
  value,
  onChange,
  slug,
}: {
  value: ServiceBrandsSectionContent | undefined;
  onChange: (next: ServiceBrandsSectionContent) => void;
  slug: string;
}) {
  const v = value ?? EMPTY_MEP_BRANDS;
  const set = (patch: Partial<ServiceBrandsSectionContent>) => onChange({ ...v, ...patch });
  const setLogos = (brands: string[]) => set({ brands });

  const updateAt = (i: number, url: string) =>
    setLogos(v.brands.map((b, idx) => (idx === i ? url : b)));
  const removeAt = (i: number) => setLogos(v.brands.filter((_, idx) => idx !== i));
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= v.brands.length) return;
    const next = [...v.brands];
    [next[i], next[j]] = [next[j], next[i]];
    setLogos(next);
  };

  return (
    <div className="space-y-5">
      <SectionCard title="Section heading">
        <div className="space-y-4">
          <Field label="Eyebrow"><TextInput value={v.eyebrow} onChange={(x) => set({ eyebrow: x })} /></Field>
          <Field label="Heading"><TextInput value={v.heading} onChange={(x) => set({ heading: x })} /></Field>
        </div>
      </SectionCard>

      <SectionCard
        title="Brand logos"
        description="Upload each equipment-brand logo. They scroll as a right-to-left marquee on the page. Transparent or white-background logos look best."
        action={<AddButton label="Add logo" onClick={() => setLogos([...v.brands, ""])} />}
      >
        {v.brands.length === 0 ? (
          <EmptyRow text="No logos yet — add one, or load the demo." />
        ) : (
          <div className="space-y-3">
            {v.brands.map((logo, i) => (
              <div key={i} className="rounded-xl border border-border/60 bg-navy/40 p-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-muted">Logo {i + 1}</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => move(i, -1)}
                      disabled={i === 0}
                      aria-label="Move logo earlier"
                      className="rounded-md border border-border px-2 py-1 text-xs text-muted transition-colors hover:border-teal/40 hover:text-teal-light disabled:opacity-30"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      onClick={() => move(i, 1)}
                      disabled={i === v.brands.length - 1}
                      aria-label="Move logo later"
                      className="rounded-md border border-border px-2 py-1 text-xs text-muted transition-colors hover:border-teal/40 hover:text-teal-light disabled:opacity-30"
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      onClick={() => removeAt(i)}
                      className="rounded-md border border-border px-2 py-1 text-xs text-muted transition-colors hover:border-red-500/40 hover:text-red-300"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <MediaField label="Logo image" kind="image" slug={slug} value={logo} onChange={(x) => updateAt(i, x)} />
              </div>
            ))}
          </div>
        )}
      </SectionCard>
    </div>
  );
}
