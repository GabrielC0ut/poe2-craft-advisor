import { allStepNames, itemNameOfStep, RULES } from "./rules";
/**
 * Currency prices (from poe.ninja, fetched on the player's PC) and step costs.
 * All values are stored in Divine Orbs and converted with the same snapshot's rate.
 */
import type { StepItem } from "./advisor";

export interface PriceEntry {
  divine: number;
  image: string | null; // path on web.poecdn.com
}

export interface PriceSnapshot {
  league: string;
  fetchedAt: string; // ISO time
  exaltedPerDivine: number;
  source: string;
  items: Record<string, PriceEntry>; // by English item name
}

/** English item names for guide step keys (the game and poe.ninja use these). */
/** English item names for guide step keys, from the patch rule set (src/engine/rules.ts). */
export const STEP_ITEM_NAMES: Record<string, string | null> = allStepNames();

export function stepItemName(key: string): string | null {
  return itemNameOfStep(key);
}

export interface StepCost {
  /** Total in Divine Orbs for one try of all steps; null if any price is missing. */
  divine: number | null;
  missing: string[];
}

export function costOfSteps(steps: StepItem[], prices: PriceSnapshot | null): StepCost {
  if (!prices) return { divine: null, missing: [] };
  let total = 0;
  const missing: string[] = [];
  for (const s of steps) {
    const names = [...s.omens, stepItemName(s.key)].filter((n): n is string => !!n);
    for (const raw of names) {
      // "10× Flesh Catalyst" = ten of that item.
      const m = /^(\d+)× (.+)$/.exec(raw);
      const n = m ? m[2]! : raw;
      const qty = m ? Number(m[1]) : 1;
      const p = prices.items[n];
      if (p) total += p.divine * qty;
      else missing.push(n);
    }
  }
  return { divine: missing.length ? null : total, missing };
}

/** "0.3 div" or "45 ex" depending on size. */
export function formatPrice(divine: number, prices: PriceSnapshot): string {
  if (divine >= 1) return `${divine >= 10 ? Math.round(divine) : divine.toFixed(1)} div`;
  const ex = divine * prices.exaltedPerDivine;
  return `${ex >= 10 ? Math.round(ex) : ex.toFixed(1)} ex`;
}

export function iconUrl(entry: PriceEntry | undefined): string | null {
  const img = entry?.image;
  if (!img) return null;
  // poe.ninja now sends full URLs (assets.poe.ninja); older snapshots have web.poecdn.com paths.
  return /^https?:\/\//.test(img) ? img : `https://web.poecdn.com${img.startsWith("/") ? "" : "/"}${img}`;
}

/** Inventory icon of a base item (poe2db CDN), or null when the art is unknown. */
export function baseIconUrl(base: { art?: string } | undefined): string | null {
  return base?.art ? `https://cdn.poe2db.tw/image/${base.art}.webp` : null;
}

/** Catalyst tables now live in the rule set; kept as exports for compatibility. */
export const CATALYST_TAGS = RULES.catalysts.tags;
export const CATALYSTS_PER_USE = RULES.catalysts.perUse;
export const CATALYST_MULT = RULES.catalysts.multiplier;

/** Catalyst in a step's omens, e.g. "10× Refined Flesh Catalyst" -> its tags. */
export function catalystOf(omens: string[]): { tags: string[]; mult: number } | undefined {
  for (const o of omens) {
    const m = /^\d+× (?:Refined )?(.+) Catalyst$/.exec(o);
    if (m && RULES.catalysts.tags[m[1]!]) return { tags: RULES.catalysts.tags[m[1]!]!, mult: RULES.catalysts.multiplier };
  }
  return undefined;
}
