import { RULES } from "./rules";
/**
 * Target items: what the player wants to build, and how far an item is from it.
 */
import { GameData, ladderKey } from "./data";
import type { BaseItem, ItemMod, ItemState, ModDef, Side } from "./types";

export interface TargetMod {
  /** Family (tier ladder) key: `${domain}|${side}|${type}`. */
  family: string;
  side: Side;
  /** Worst acceptable in-game tier (1 = only the best tier). */
  maxTier: number;
  required: boolean;
  /** The craft starts from a bought base that already has this mod (optionally fractured). */
  start?: "bought" | "fractured";
  /** Display text of the best tier, for labels. */
  label: string;
}

export interface Target {
  name: string;
  baseId: string;
  itemLevel: number;
  mods: TargetMod[];
  /** Special craft flow from a recipe (e.g. Omen of Putrefaction bulk crafts). */
  mode?: "putrefaction";
  recipeId?: string;
  /** What the player pays for the starting base (Divine), when mods are bought on it. */
  basePrice?: number;
}

export type TargetStatus = "hit" | "low_tier" | "missing";

export interface TargetProgress {
  mod: TargetMod;
  status: TargetStatus;
  itemMod: ItemMod | null;
}

export interface ItemVsTarget {
  progress: TargetProgress[];
  /** Mods on the item that are not part of the target (they take slots). */
  unwanted: ItemMod[];
  /** Target mods sitting below the acceptable tier (also take slots). */
  lowTier: ItemMod[];
  openPrefixes: number;
  openSuffixes: number;
  requiredDone: boolean;
  allDone: boolean;
  /** Hard blockers that make the target impossible on this item. */
  blockers: string[];
}

/** Families a base can roll, for the target builder. "crafted" = only from essences/alloys/emotions. */
export function familiesForBase(data: GameData, base: BaseItem, itemLevel: number, domain: "item" | "desecrated" | "crafted" = "item") {
  const out: Array<{ family: string; side: Side; tiers: ModDef[]; label: string; groups: string[]; source?: string }> = [];
  if (domain === "crafted") {
    for (const c of data.craftsForBase(base)) {
      if (!(c.mod.craftOnly || c.mod.essenceOnly) || c.mod.level > itemLevel) continue;
      const family = ladderKey({ ...c.mod, side: c.side });
      if (out.some((f) => f.family === family)) continue;
      out.push({ family, side: c.side, tiers: [c.mod], label: c.mod.text, groups: c.mod.groups, source: c.item });
    }
    return out;
  }
  for (const [key, ladder] of data.ladders(base)) {
    const first = ladder[0];
    if (!first || (domain === "desecrated") !== (first.domain === "desecrated")) continue;
    const tiers = ladder.filter((m) => m.level <= itemLevel);
    if (!tiers.length) continue;
    out.push({ family: key, side: first.side, tiers, label: first.text, groups: first.groups });
  }
  return out;
}

export function tierOfItemMod(data: GameData, base: BaseItem, m: ItemMod): number | null {
  if (m.tier !== null) return m.tier;
  const def = m.modId ? data.modsById.get(m.modId) : undefined;
  return def ? data.tierOf(def, base) : null;
}

/**
 * True when this item level can't roll an accepted tier of some required mod. The goal's own
 * item level is only a planning default: a lower-level item is fine if the wanted tiers unlock.
 */
export function itemLevelBlocks(data: GameData, base: BaseItem, itemLevel: number, target: Target): boolean {
  const ladders = data.ladders(base);
  return target.mods.some((tm) => {
    if (!tm.required) return false;
    const ladder = ladders.get(tm.family);
    return !!ladder && !ladder.slice(0, tm.maxTier).some((m) => m.level <= itemLevel);
  });
}

export function compareToTarget(data: GameData, base: BaseItem, item: ItemState, target: Target): ItemVsTarget {
  const blockers: string[] = [];
  if (item.corrupted) blockers.push("corrupted");
  if (item.sanctified) blockers.push("sanctified");
  if (item.mirrored) blockers.push("mirrored");
  if (itemLevelBlocks(data, base, item.itemLevel ?? 0, target)) blockers.push("item_level_too_low");

  const used = new Set<ItemMod>();
  const progress: TargetProgress[] = target.mods.map((tm) => {
    const found = item.explicits.find((m) => {
      if (used.has(m) || !m.modId) return false;
      const def = data.modsById.get(m.modId);
      return !!def && familyOf(def, tm);
    });
    if (!found) return { mod: tm, status: "missing", itemMod: null };
    used.add(found);
    const tier = tierOfItemMod(data, base, found);
    return { mod: tm, status: tier !== null && tier <= tm.maxTier ? "hit" : "low_tier", itemMod: found };
  });

  const unwanted = item.explicits.filter((m) => !used.has(m) && !m.unrevealed);
  const lowTier = progress.filter((p) => p.status === "low_tier").map((p) => p.itemMod!);
  // A fractured mod that is not wanted can never be removed.
  if (unwanted.some((m) => m.fractured)) blockers.push("unwanted_fractured");

  const isMagic = item.rarity === "Magic" || item.rarity === "Normal";
  const maxP = isMagic && target.mods.length <= 2 ? 1 : base.maxPrefixes;
  const maxS = isMagic && target.mods.length <= 2 ? 1 : base.maxSuffixes;
  const usedP = item.explicits.filter((m) => m.side === "prefix").length;
  const usedS = item.explicits.filter((m) => m.side === "suffix").length;

  const requiredDone = progress.every((p) => !p.mod.required || p.status === "hit");
  const allDone = progress.every((p) => p.status === "hit");
  return {
    progress,
    unwanted,
    lowTier,
    openPrefixes: Math.max(0, (item.rarity === "Rare" ? base.maxPrefixes : maxP) - usedP),
    openSuffixes: Math.max(0, (item.rarity === "Rare" ? base.maxSuffixes : maxS) - usedS),
    requiredDone,
    allDone,
    blockers,
  };
}

function familyOf(def: ModDef, tm: TargetMod): boolean {
  // Desecrated mods can carry ordinary item families when revealed; compare side + type.
  const [, side, type] = tm.family.split("|");
  return ladderKey(def) === tm.family || (def.side === side && def.type === type);
}

/** Checks a target for impossible combinations (same group twice, too many per side). */
export function validateTarget(data: GameData, base: BaseItem, target: Target): string[] {
  const problems: string[] = [];
  const p = target.mods.filter((m) => m.side === "prefix").length;
  const s = target.mods.filter((m) => m.side === "suffix").length;
  if (p > base.maxPrefixes) problems.push("too_many_prefixes");
  if (s > base.maxSuffixes) problems.push("too_many_suffixes");
  const ladders = data.ladders(base);
  const seen = new Map<string, string>();
  for (const tm of target.mods) {
    const groups = ladders.get(tm.family)?.[0]?.groups ?? [];
    for (const g of groups) {
      if (seen.has(g)) problems.push(`group_conflict:${tm.label}`);
      seen.set(g, tm.family);
    }
    // The accepted tiers must exist at this item level (tier 1 = top of the full ladder).
    const ladder = ladders.get(tm.family);
    if (ladder && !ladder.slice(0, tm.maxTier).some((m) => m.level <= target.itemLevel)) problems.push(`ilvl_too_low:${tm.label}`);
  }
  // Only one desecrated mod per item (Putrefaction is the exception).
  if (target.mode !== "putrefaction" && target.mods.filter((m) => m.family.startsWith("desecrated|")).length > RULES.limits.desecrated) problems.push("too_many_desecrated");
  // Crafted-only mods (essences, alloys...): 1 per item, 2 with Astrid's Creativity.
  const craftedOnly = target.mods.filter((m) => !m.family.startsWith("desecrated|") && !ladders.has(m.family)).length;
  if (craftedOnly > RULES.limits.craftedWithExtraSocket) problems.push("too_many_crafted");
  // A Fracturing Orb makes one fractured mod; 1.0 Forgemarks can make several (any number per item).
  if (!RULES.forgemark && target.mods.filter((m) => m.start === "fractured").length > RULES.limits.fracturedPerItem) problems.push("one_fracture");
  return problems;
}
