"use client";

import type { ComponentType } from "react";
import { motion } from "motion/react";
import { Reveal } from "@/components/ui/reveal";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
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

// Mirrors the hero bento grid's "scatter fly-in" (see hero-service-stack):
// each card launches from its own off-grid point, scaled down and spun, then
// springs into place — so the cards visibly swing in from elsewhere rather
// than the near-invisible fade the GSAP stagger gave. Golden-angle keeps each
// card's launch direction decorrelated from its slot so they cross paths. x is
// kept modest (vs. the hero's 360) so the outer cards never poke past the
// section and trip a horizontal scrollbar.
const SCATTER_DISTANCE = 170;
const GOLDEN_ANGLE_DEG = 137.508;

function scatterOffset(i: number) {
  const angle = (i * GOLDEN_ANGLE_DEG + 40) % 360;
  const rad = (angle * Math.PI) / 180;
  return {
    x: Math.round(Math.cos(rad) * SCATTER_DISTANCE),
    y: Math.round(Math.sin(rad) * SCATTER_DISTANCE),
    rotate: i % 2 === 0 ? -120 - i * 16 : 120 + i * 16,
  };
}

/**
 * Vision / Mission / Values as a three-card grid, in the order the admin set
 * them. The entrance replicates the hero bento grid's scatter-and-spin fly-in
 * (Framer Motion spring), fired once when the row scrolls into view; the
 * glow-on-hover below handles the "animate on hover" half.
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
  const reducedMotion = useReducedMotion();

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

      <div
        className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3"
        style={{ perspective: 1200 }}
      >
        {pillars.map((pillar, i) => {
          const accent = ACCENT[pillar.accent] ?? ACCENT.teal;
          const Icon = pillarIcon(pillar.title, i);
          const scatter = scatterOffset(i);

          return (
            <motion.div
              key={pillar.title}
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, scale: 0.4, x: scatter.x, y: scatter.y, rotate: scatter.rotate }
              }
              whileInView={{ opacity: 1, scale: 1, x: 0, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : {
                      opacity: { duration: 0.45, delay: i * 0.12 },
                      rotate: { duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
                      default: { type: "spring", stiffness: 130, damping: 15, delay: i * 0.12 },
                    }
              }
              // Hover lift runs through Framer (not a CSS transform transition)
              // so it never races the entrance spring's per-frame transform.
              whileHover={reducedMotion ? undefined : { y: -6, transition: { type: "spring", stiffness: 300, damping: 22 } }}
              className={cn(
                "group relative flex flex-col rounded-[14px] border bg-card/70 p-7 text-center transition-[box-shadow] duration-300 sm:p-8 sm:text-left",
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
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
