import { RULES } from "./rules";
/**
 * Mod pool: which modifiers can be added to an item by a given action, with weights,
 * probabilities, and the reason every other modifier is excluded.
 *
 * Rule references are to docs/CRAFTING_RULES.md.
 */
import { GameData, ladderKey } from "./data";
import type { BaseItem, ItemState, ModDef, Side } from "./types";

export interface AddAction {
  /** Which pool: regular affixes, desecrated (bones) or Bloodforged (Bloodmark + Reforging, 1.0). */
  domain: "item" | "desecrated" | "conquerors";
  /** Side restriction from omens (Sinistral = prefix, Dextral = suffix). */
  side?: Side;
  /** Minimum Modifier Level of Greater/Perfect currency or Ancient bones (§2). */
  minModLevel?: number;
  /** Homogenising: only mods sharing a tag with an existing mod (tags assumption, §3). */
  requireSharedTag?: boolean;
  /** Lord omens: restrict desecrated mods to one lord's tag, e.g. "amanamu_mod". */
  lordTag?: string;
  /** Rarity of the item after the action; magic items hold 1 prefix + 1 suffix. Default Rare. */
  resultRarity?: "Magic" | "Rare";
  /** Catalysing Exaltation: mods with any of these tags weigh `mult` times more (catalyst quality). */
  catalyst?: { tags: string[]; mult: number };
}

export type ExclusionReason =
  | "side_full"
  | "wrong_side"
  | "item_level"
  | "below_min_mod_level"
  | "group_taken"
  | "no_shared_tag"
  | "wrong_lord";

export interface PoolEntry {
  mod: ModDef;
  tier: number;
  weight: number | null; // community estimate; null = unknown
  weightIsPlaceholder: boolean; // poe2db "1" values behave like "unknown"
  probability: number | null; // share of the eligible pool, using weights (equal if unknown)
  excluded: ExclusionReason | null;
}

export interface ActionCheck {
  legal: boolean;
  reasons: string[]; // reasons the whole action is illegal (§1, §2)
}

export interface PoolResult {
  check: ActionCheck;
  entries: PoolEntry[]; // every mod considered, eligible first
  eligibleCount: number;
  weightsKnown: boolean; // false if any eligible weight is unknown/placeholder
}

export function capacity(base: BaseItem, action: AddAction): { prefix: number; suffix: number } {
  if (action.resultRarity === "Magic") return { prefix: RULES.limits.magicPerSide, suffix: RULES.limits.magicPerSide };
  return { prefix: base.maxPrefixes, suffix: base.maxSuffixes };
}

export function countSides(item: ItemState): { prefix: number; suffix: number } {
  let prefix = 0;
  let suffix = 0;
  for (const m of item.explicits) {
    if (m.side === "prefix") prefix++;
    else if (m.side === "suffix") suffix++;
  }
  return { prefix, suffix };
}

/** Whole-action legality checks that come before building any pool. */
export function checkAction(base: BaseItem, item: ItemState, action: AddAction): ActionCheck {
  const reasons: string[] = [];
  const ilvl = item.itemLevel ?? 0;
  if (action.minModLevel !== undefined && ilvl < action.minModLevel) {
    reasons.push(`item_level_below_currency_minimum:${action.minModLevel}`);
  }
  if (item.corrupted) reasons.push("corrupted");
  if (item.sanctified) reasons.push("sanctified");
  if (item.mirrored) reasons.push("mirrored");
  if (action.domain === "desecrated" && item.explicits.some((m) => m.desecrated || m.unrevealed)) {
    reasons.push("already_desecrated");
  }
  const { prefix, suffix } = countSides(item);
  const cap = capacity(base, action);
  const prefixFull = prefix >= cap.prefix;
  const suffixFull = suffix >= cap.suffix;
  // Desecration on a full item removes a random mod instead of failing (§5), so it stays legal.
  if (action.domain === "item") {
    if (action.side === "prefix" && prefixFull) reasons.push("prefixes_full");
    else if (action.side === "suffix" && suffixFull) reasons.push("suffixes_full");
    else if (prefixFull && suffixFull) reasons.push("item_full");
  }
  return { legal: reasons.length === 0, reasons };
}

/**
 * Which mods an action can roll: regular actions never roll desecrated or Bloodforged mods; bones
 * (desecrated) also offer the base's regular mods when the rules say so (RULES.desecratedIncludesBase).
 */
function domainMatches(action: AddAction["domain"], mod: string): boolean {
  if (action === "item") return mod !== "desecrated" && mod !== "conquerors";
  if (action === "desecrated") return mod === "desecrated" || (RULES.desecratedIncludesBase && mod === "item");
  return mod === action;
}

export function buildPool(data: GameData, base: BaseItem, item: ItemState, action: AddAction): PoolResult {
  // Same item + same action always gives the same pool: memoise (big speed-up for the simulator).
  const key = `pool|${base.id}|${item.itemLevel}|${item.rarity}|${item.corrupted}|${item.sanctified}|${item.mirrored}|${item.explicits
    .map((m) => `${m.modId ?? "?"}:${m.side}:${m.desecrated ? 1 : 0}${m.unrevealed ? "u" : ""}`)
    .sort()
    .join(",")}|${JSON.stringify(action)}`;
  const hit = data.memo.get(key) as PoolResult | undefined;
  if (hit) return hit;
  const res = buildPoolUncached(data, base, item, action);
  if (data.memo.size > 50000) data.memo.clear();
  data.memo.set(key, res);
  return res;
}

function buildPoolUncached(data: GameData, base: BaseItem, item: ItemState, action: AddAction): PoolResult {
  const check = checkAction(base, item, action);
  const ilvl = item.itemLevel ?? 0;
  const { prefix, suffix } = countSides(item);
  const cap = capacity(base, action);
  const takenGroups = new Set<string>();
  const existingTags = new Set<string>();
  for (const em of item.explicits) {
    const def = em.modId ? data.modsById.get(em.modId) : undefined;
    def?.groups.forEach((g) => takenGroups.add(g));
    (def?.tags ?? em.tags.map((t) => t.toLowerCase())).forEach((t) => existingTags.add(t));
  }

  // Per-family Minimum Modifier Level: drop tiers below the floor only while the family
  // still has an eligible tier at or above it (§2, tooltip glossary).
  const floor = action.minModLevel ?? 0;
  const familyHasHighTier = new Map<string, boolean>();
  for (const [key, ladder] of data.ladders(base)) {
    familyHasHighTier.set(key, ladder.some((m) => m.level <= ilvl && m.level >= floor));
  }

  const entries: PoolEntry[] = [];
  for (const mod of data.modsForBase(base)) {
    // Desecrated and Bloodforged mods only come from their own actions; regular actions never roll them.
    if (!domainMatches(action.domain, mod.domain)) continue;
    const tier = data.tierOf(mod, base) ?? 0;
    let excluded: ExclusionReason | null = null;
    if (action.side && mod.side !== action.side) excluded = "wrong_side";
    else if (action.domain === "item" && mod.side === "prefix" && prefix >= cap.prefix) excluded = "side_full";
    else if (action.domain === "item" && mod.side === "suffix" && suffix >= cap.suffix) excluded = "side_full";
    else if (mod.level > ilvl) excluded = "item_level";
    else if (floor > 0 && mod.level < floor) {
      const key = ladderKey(mod);
      if (familyHasHighTier.get(key)) excluded = "below_min_mod_level";
      else {
        // Family entirely below floor: only its best eligible tier stays.
        const best = data.ladders(base).get(key)!.find((m) => m.level <= ilvl);
        if (best && best.id !== mod.id) excluded = "below_min_mod_level";
      }
    }
    if (!excluded && mod.groups.some((g) => takenGroups.has(g))) excluded = "group_taken";
    if (!excluded && action.requireSharedTag && !mod.tags.some((t) => existingTags.has(t))) excluded = "no_shared_tag";
    if (!excluded && action.lordTag && !mod.spawn.some(([t, w]) => t === action.lordTag && w > 0) && !mod.tags.includes(action.lordTag)) {
      excluded = "wrong_lord";
    }
    const weight = data.weightOf(mod, base);
    entries.push({
      mod,
      tier,
      weight,
      weightIsPlaceholder: weight === 1,
      probability: null,
      excluded,
    });
  }

  const eligible = entries.filter((e) => !e.excluded);
  const weightsKnown = eligible.length > 0 && eligible.every((e) => e.weight !== null && !e.weightIsPlaceholder);
  // A few unknown weights (still flagged via weightsKnown=false) are filled in from the nearest known
  // tier of the same family, else the median known weight, so they don't throw away every known weight.
  // Mostly unknown pools fall back to equal weights.
  const known = (e: PoolEntry) => e.weight !== null && !e.weightIsPlaceholder;
  const knownList = eligible.filter(known);
  const useWeights = knownList.length > 0 && knownList.length * 2 >= eligible.length;
  const filled = new Map<PoolEntry, number>();
  if (useWeights && !weightsKnown) {
    const sorted = knownList.map((e) => e.weight as number).sort((a, b) => a - b);
    const median = sorted[Math.floor(sorted.length / 2)]!;
    for (const e of eligible) {
      if (known(e)) continue;
      const fam = ladderKey(e.mod);
      const near = knownList.filter((k) => ladderKey(k.mod) === fam).sort((a, b) => Math.abs(a.tier - e.tier) - Math.abs(b.tier - e.tier))[0];
      filled.set(e, near ? (near.weight as number) : median);
    }
  }
  const cat = action.catalyst;
  const boost = (e: PoolEntry) => (cat && e.mod.tags.some((t) => cat.tags.includes(t)) ? cat.mult : 1);
  const w = (e: PoolEntry) => (useWeights ? (filled.get(e) ?? (e.weight as number)) : 1) * boost(e);
  const total = eligible.reduce((s, e) => s + w(e), 0);
  if (check.legal && total > 0) for (const e of eligible) e.probability = w(e) / total;

  entries.sort((a, b) => {
    if (!!a.excluded !== !!b.excluded) return a.excluded ? 1 : -1;
    return (b.probability ?? 0) - (a.probability ?? 0) || a.mod.type.localeCompare(b.mod.type) || a.tier - b.tier;
  });
  return { check, entries, eligibleCount: eligible.length, weightsKnown };
}

/** Probability that the next addition lands in one of the target mod types (any tier ≤ maxTier). */
export function chanceToHit(pool: PoolResult, targetTypes: string[], maxTier = Infinity): number | null {
  if (!pool.check.legal) return null;
  let p = 0;
  for (const e of pool.entries) {
    if (e.excluded || e.probability === null) continue;
    if (targetTypes.includes(e.mod.type) && e.tier <= maxTier) p += e.probability;
  }
  return p;
}
