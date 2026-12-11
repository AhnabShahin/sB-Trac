// Shared with the home hero's service-stack cards: derives a soft icon-chip
// background from a single admin-set hex accent, so each card only needs one
// colour field instead of a background + foreground pair.
export function iconChip(accent: string, alpha = 0.15): string {
  const hex = accent.replace("#", "").trim();
  const full = hex.length === 3 ? hex.split("").map((c) => c + c).join("") : hex;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return accent;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

// Picks a readable label colour for a *solid* fill of `accent` — admin-set
// accents skew pastel (e.g. #9fb9fc) as often as they skew saturated (e.g.
// #0a9e88), so a single hard-coded white would lose contrast on the lighter
// ones. Perceived-brightness threshold, not true WCAG contrast math: good
// enough for picking between two fixed label colours.
export function contrastText(accent: string, light = "#ffffff", dark = "#0E2A47"): string {
  const hex = accent.replace("#", "").trim();
  const full = hex.length === 3 ? hex.split("").map((c) => c + c).join("") : hex;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return light;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 150 ? dark : light;
}
