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
export const STEP_ITEM_NAMES: Record<string, string | null> = {
  fracture: "Fracturing Orb",
  transmute: "Orb of Transmutation",
  transmute_greater: "Greater Orb of Transmutation",
  transmute_perfect: "Perfect Orb of Transmutation",
  aug: "Orb of Augmentation",
  aug_greater: "Greater Orb of Augmentation",
  aug_perfect: "Perfect Orb of Augmentation",
  regal: "Regal Orb",
  regal_greater: "Greater Regal Orb",
  regal_perfect: "Perfect Regal Orb",
  exalt: "Exalted Orb",
  exalt_greater: "Greater Exalted Orb",
  exalt_perfect: "Perfect Exalted Orb",
  annul: "Orb of Annulment",
  chaos: "Chaos Orb",
  chaos_greater: "Greater Chaos Orb",
  chaos_perfect: "Perfect Chaos Orb",
  reveal: null,
  alch: "Orb of Alchemy",
  scrap: "Armourer's Scrap",
  bone_rib: "Preserved Rib",
  bone_jawbone: "Preserved Jawbone",
  bone_collarbone: "Preserved Collarbone",
  bone_cranium: "Preserved Cranium",
};

export function stepItemName(key: string): string | null {
  if (key.startsWith("item:")) return key.slice(5);
  return STEP_ITEM_NAMES[key] ?? null;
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
  return entry?.image ? `https://web.poecdn.com${entry.image}` : null;
}

/** Inventory icon of a base item (poe2db CDN), or null when the art is unknown. */
export function baseIconUrl(base: { art?: string } | undefined): string | null {
  return base?.art ? `https://cdn.poe2db.tw/image/${base.art}.webp` : null;
}

/**
 * Catalysts and the mod tags they favour with Omen of Catalysing Exaltation.
 * Ordinary catalysts: rings and amulets. Refined: jewels. (docs/CRAFTING_RULES.md §4)
 */
export const CATALYST_TAGS: Record<string, string[]> = {
  Flesh: ["life"],
  Neural: ["mana"],
  Carapace: ["defences"],
  "Uul-Netol's": ["physical"],
  "Xoph's": ["fire"],
  "Tul's": ["cold"],
  "Esh's": ["lightning"],
  "Chayula's": ["chaos"],
  Reaver: ["attack"],
  Sibilant: ["caster"],
  Skittering: ["speed"],
  Adaptive: ["attribute"],
};
/**
 * Catalysts for 0→20% quality on an ilvl 82 rare ring/amulet: best available estimate 20
 * (docs/research/gpt/0.5.5-crafting-market-audit.md §1). Multiplier ≈ ×2 is an unconfirmed creator estimate.
 */
export const CATALYSTS_PER_USE = 20;
export const CATALYST_MULT = 2;

/** Catalyst in a step's omens, e.g. "10× Refined Flesh Catalyst" -> its tags. */
export function catalystOf(omens: string[]): { tags: string[]; mult: number } | undefined {
  for (const o of omens) {
    const m = /^\d+× (?:Refined )?(.+) Catalyst$/.exec(o);
    if (m && CATALYST_TAGS[m[1]!]) return { tags: CATALYST_TAGS[m[1]!]!, mult: CATALYST_MULT };
  }
  return undefined;
}
