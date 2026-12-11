"use client";

import type { ComponentType } from "react";
import { Reveal } from "@/components/ui/reveal";
import { StaggerGroup } from "@/components/ui/stagger-group";
import { cn } from "@/lib/utils";
import { TargetArrowIcon, EyeIcon, DiamondIcon, HandshakeIcon, CheckIcon, type IconProps } from "@/components/ui/icons";
import type { Pillar, PillarAccent } from "@/data/content-types";

const ACCENT: Record<PillarAccent, { text: string; ring: string; chip: string; glow: string }> = {
  teal: { text: "text-teal", ring: "border-teal/25", chip: "bg-teal/12", glow: "rgba(10,158,136,0.5)" },
  blue: { text: "text-blue-light", ring: "border-blue-light/25", chip: "bg-blue-light/12", glow: "rgba(159,185,252,0.45)" },
  amber: { text: "text-amber", ring: "border-amber/25", chip: "bg-amber/12", glow: "rgba(224,138,0,0.45)" },
};

const ICONS = [EyeIcon, TargetArrowIcon, DiamondIcon] as const;

// Map a pillar to an icon by its name, falling back to position so the grid
// still shows a sensible glyph if the copy is edited in the admin.
function pillarIcon(title: string, index: number): ComponentType<IconProps> {
  const t = title.toLowerCase();
  if (t.includes("vision")) return EyeIcon;
  if (t.includes("mission")) return TargetArrowIcon;
  if (t.includes("value")) return DiamondIcon;
  if (t.includes("people") || t.includes("partner")) return HandshakeIcon;
  return ICONS[index % ICONS.length];
}

/**
 * Vision / Mission / Values as a static three-card grid, in the order the
 * admin set them (left to right, no autoplay to drift that order out of
 * view). Was a coverflow carousel; replaced per the user's request for a
 * grid matching the Solar "system types" cards' look. Reveal/StaggerGroup
 * handle the "animate in on scroll" half of the ask (same primitives those
 * cards use); the glow-on-hover below handles the "animate on hover" half.
 */
export function FoundationPanels({
  eyebrow,
  heading,
  pillars,
}: {
  eyebrow: string;
  heading: string;
  pillars: Pillar[];
}) {
  if (pillars.length === 0) return null;

  return (
    <div>
      <Reveal className="mx-auto max-w-xl text-center">
        <div className="text-[13px] font-bold uppercase tracking-[2px] text-teal">{eyebrow}</div>
        {heading ? (
          <h2 className="mt-3 font-display text-[clamp(32px,3.6vw,44px)] font-extrabold leading-[1.1] text-white">
            {heading}
          </h2>
        ) : null}
      </Reveal>

      <StaggerGroup
        as="div"
        itemSelector="[data-stagger-item]"
        className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3"
      >
        {pillars.map((pillar, i) => {
          const accent = ACCENT[pillar.accent] ?? ACCENT.teal;
          const Icon = pillarIcon(pillar.title, i);

          return (
            <div
              key={pillar.title}
              data-stagger-item
              className={cn(
                "group relative flex flex-col rounded-[14px] border bg-card/70 p-7 text-center transition-all duration-300 hover:-translate-y-1.5 sm:p-8 sm:text-left",
                accent.ring,
              )}
              onMouseEnter={(event) => {
                event.currentTarget.style.boxShadow = `0 28px 60px -28px ${accent.glow}`;
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.boxShadow = "";
              }}
            >
              <div
                className={cn(
                  "mx-auto mb-5 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-110 sm:mx-0",
                  accent.chip,
                  accent.text,
                )}
              >
                <Icon width={26} height={26} />
              </div>

              <h3 className="mb-3 font-display text-2xl font-extrabold text-white">{pillar.title}</h3>

              {pillar.description ? (
                <p className="text-[15px] leading-[1.7] text-[#94A3B8]">{pillar.description}</p>
              ) : null}

              {pillar.items.length > 0 ? (
                <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[14px] leading-[1.6] text-[#CBD5E1] sm:justify-start">
                  {pillar.items.map((item) => (
                    <li key={item.label} className="flex items-center gap-1.5 whitespace-nowrap">
                      <CheckIcon width={14} height={14} className={cn("shrink-0", accent.text)} />
                      {item.label}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          );
        })}
      </StaggerGroup>
    </div>
  );
}
