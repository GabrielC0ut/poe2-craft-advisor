/** Turns RePoE mod text markup into display text: "[EnergyShield|Energy Shield]" -> "Energy Shield". */
export function displayModText(text: string): string {
  return text.replace(/\[([^\]|]+)\|([^\]]+)\]/g, "$2").replace(/\[([^\]]+)\]/g, "$1");
}

/** Lines of a mod's display text (hybrid mods have several). */
export function modLines(text: string): string[] {
  return displayModText(text).split("\n").filter(Boolean);
}

/** Plain-words odds: 0.2 -> "1 in 5". */
export function oneIn(p: number): string {
  if (p <= 0) return "—";
  if (p >= 0.995) return "1 in 1";
  const n = 1 / p;
  return `1 in ${n < 10 ? n.toFixed(1).replace(/\.0$/, "") : Math.round(n).toLocaleString("en-US")}`;
}
