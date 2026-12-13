/** Core engine types. The engine is pure TypeScript: no DOM, no network, no Electron. */

export type Side = "prefix" | "suffix";
/** "conquerors" = 1.0 Bloodforged suffixes, only made by Bloodmarks (Bloodvials) + Reforging. */
export type ModDomain = "item" | "desecrated" | "misc" | "flask" | "conquerors";
export type Rarity = "Normal" | "Magic" | "Rare" | "Unique";

/** Confidence of a number or rule, mirrors the status tags in docs/CRAFTING_RULES.md. */
export type Confidence = "verified" | "community" | "assumed" | "unknown";

export interface BaseItem {
  id: string; // RePoE metadata id
  name: string;
  itemClass: string; // RePoE item_class, e.g. "Helmet"
  tags: string[]; // includes "default"
  dropLevel: number;
  implicits: string[]; // RePoE mod ids
  /** poe2db weight page for this base, or null when none exists. */
  weightPage: string | null;
  /** Affix capacity at rare rarity after base modifiers (e.g. Absent Amulet 2+2). */
  maxPrefixes: number;
  maxSuffixes: number;
  /** Rarities this base can have (flasks and charms cannot be Rare). */
  allowedRarities: Rarity[];
  /** Inventory art path without extension, e.g. "Art/2DItems/Armours/Helmets/Basetypes/HelmetInt08". */
  art?: string;
}

export interface ModStat {
  id: string;
  min: number;
  max: number;
}

export interface ModDef {
  id: string; // RePoE mod id, e.g. "IncreasedLife7"
  name: string; // affix name, e.g. "Rotund"
  side: Side;
  domain: ModDomain;
  /** Mod "type" in RePoE; mods of the same type on a base form its tier ladder. */
  type: string;
  /** Exclusivity groups (families): an item can hold only one mod per group. */
  groups: string[];
  level: number; // required item level
  tags: string[]; // implicit_tags (shown in advanced tooltips, used by catalysts/homogenising)
  /** Ordered spawn tags; the first tag present on the base decides eligibility (weight>0). */
  spawn: Array<[tag: string, weight: number]>;
  text: string;
  stats: ModStat[];
  essenceOnly: boolean;
  /** Only obtainable from a guaranteed craft (never rolls naturally). */
  craftOnly?: boolean;
}

/** A currency that guarantees a specific modifier (essence, alloy, liquid emotion). */
export interface GuaranteedCraft {
  item: string;
  modId: string;
  side: Side;
  level: number;
  /** Removes a random modifier first (Perfect/corrupted essences, alloys, liquid emotions). */
  removes: boolean;
  kind: "essence" | "perfect_essence" | "alloy" | "liquid";
}

export interface WeightPage {
  weights: Record<string, number>;
  crafts: GuaranteedCraft[];
}

export interface EngineData {
  gameVersion: string;
  weightsFetchedAt: string | null;
  weightsSource: string;
  bases: BaseItem[];
  mods: ModDef[];
  weightPages: Record<string, WeightPage>;
}

/** A modifier as it sits on an item. */
export interface ItemMod {
  /** Matched mod definition, or null if it could not be matched (shown as unknown). */
  modId: string | null;
  side: Side | null;
  name: string | null;
  /** Tier as shown in game (1 = best on this base), if known. */
  tier: number | null;
  tags: string[];
  lines: string[]; // stat lines as copied
  values: number[]; // rolled numbers, in order
  fractured: boolean;
  desecrated: boolean;
  crafted: boolean;
  unrevealed: boolean;
}

export interface ItemState {
  itemClass: string | null;
  rarity: Rarity | null;
  name: string | null;
  baseName: string | null;
  baseId: string | null;
  itemLevel: number | null;
  quality: number | null;
  sockets: number;
  corrupted: boolean;
  doubleCorrupted: boolean;
  sanctified: boolean;
  mirrored: boolean;
  fracturedItem: boolean;
  unidentified: boolean;
  implicits: string[];
  enchants: string[];
  runeLines: string[];
  explicits: ItemMod[];
  /** Copied with Ctrl+Alt+C (advanced) — required for reliable tiers and sides. */
  advanced: boolean;
  warnings: string[];
}
