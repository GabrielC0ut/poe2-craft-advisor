/** Builds trade-site stat filters for an item or a target (matched to trade stats by stat shape). */
import type { GameData } from "./data";
import { displayModText } from "./text";
import type { Target } from "./target";
import type { ItemState } from "./types";

export interface StatFilterSpec {
  line: string;
  min: number | null;
}

/** Filters for the item as it is: each explicit line, min = 90% of the rolled value (rounded down). */
export function filtersForItem(item: ItemState): StatFilterSpec[] {
  const out: StatFilterSpec[] = [];
  for (const m of item.explicits) {
    if (m.unrevealed) continue;
    for (const line of m.lines) {
      const v = line.replace(/\([^)]*\)/g, "").match(/\d+(?:\.\d+)?/);
      out.push({ line, min: v ? Math.floor(Number(v[0]) * 0.9) : null });
    }
  }
  return out;
}

/** Filters for a target: each required mod at the minimum of its worst acceptable tier. */
export function filtersForTarget(data: GameData, target: Target): StatFilterSpec[] {
  const base = data.basesById.get(target.baseId);
  if (!base) return [];
  const out: StatFilterSpec[] = [];
  for (const tm of target.mods) {
    if (!tm.required) continue;
    const ladder = data.ladders(base).get(tm.family)?.filter((m) => m.level <= target.itemLevel) ?? [];
    const worst = ladder[Math.min(tm.maxTier, ladder.length) - 1] ?? ladder[0];
    if (!worst) continue;
    const line = displayModText(worst.text).split("\n")[0] ?? "";
    out.push({ line, min: worst.stats[0] ? Math.min(worst.stats[0].min, worst.stats[0].max) : null });
  }
  return out;
}
