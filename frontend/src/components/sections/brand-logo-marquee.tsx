import Image from "next/image";
import { Marquee } from "@/components/ui/marquee";

// Derive a readable alt/label from a logo URL's filename. Demo assets are named
// meaningfully (ingersoll-rand.png -> "Ingersoll Rand"); uploaded files get a
// random storage name, so those fall back to a generic label rather than an
// unreadable hash.
function brandNameFromUrl(url: string): string {
  const file = decodeURIComponent((url.split("?")[0].split("/").pop() || "")).replace(/\.[a-z0-9]+$/i, "");
  const words = file.replace(/[-_]+/g, " ").trim();
  if (!words || /^[a-z0-9]{16,}$/i.test(file)) return "Brand logo";
  return words.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function BrandLogoMarquee({ logos }: { logos: string[] }) {
  // Only real image references render; stale name-only values (from before this
  // section became logo-based) and empty rows are dropped so next/image never
  // receives an invalid src.
  const items = logos.map((l) => l.trim()).filter((l) => /^(https?:\/\/|\/)/.test(l));
  if (items.length === 0) return null;

  return (
    <Marquee className="py-10" pauseOnHover repeat={2} gap="gap-10" trailingSpace="pr-10">
      {items.map((logo, i) => {
        const name = brandNameFromUrl(logo);
        return (
          <div
            key={`${logo}-${i}`}
            // Float and hover-bounce live on separate elements: the wrapper owns the
            // idle float (transform: translateY via keyframe), the tile owns the
            // hover bounce (transform: translateY via transition). Same property on
            // one element would make the two fight; nesting keeps each independent.
            // Pause this tile's float while it's hovered so the hover zoom grows from
            // a still position instead of a moving one (which read as a jump).
            className="shrink-0 motion-safe:animate-[var(--animate-brand-float)] hover:[animation-play-state:paused]"
            style={{ animationDelay: `${(i % items.length) * 0.28}s` }}
          >
            {/* transition (not transition-[transform]): Tailwind v4 compiles scale/-translate
                to the CSS scale/translate properties, not transform, so only the default
                transition list animates them — otherwise the zoom snaps. */}
            <div className="relative flex h-28 w-72 items-center justify-center overflow-hidden rounded-2xl border border-white/40 bg-white/90 shadow-[0_10px_30px_rgba(2,6,17,0.38),inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-md transition duration-[450ms] ease-[cubic-bezier(0.34,1.4,0.64,1)] hover:-translate-y-3.5 hover:scale-[1.06] hover:border-teal/60 hover:bg-white hover:shadow-[0_22px_50px_rgba(10,158,136,0.34)]">
              <Image
                src={logo}
                alt={`${name} logo`}
                fill
                sizes="288px"
                className="object-contain p-6"
                loading="lazy"
              />
            </div>
          </div>
        );
      })}
    </Marquee>
  );
}
