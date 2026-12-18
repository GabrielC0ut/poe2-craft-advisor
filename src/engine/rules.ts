/**
 * Game rules that a patch can change, in one place.
 *
 * The engine (pool, advisor, simulator, prices, target checks) reads everything below through
 * `RULES`, never from its own copies. To update for a new patch (e.g. 1.0):
 *   1. refresh game data: `npm run data` (mods, tiers, weights, essences come from there);
 *   2. copy PATCH_0_5_5 to a new rule set, change only what the patch notes change, and add it
 *      to RULE_SETS (see docs/UPDATING_FOR_A_PATCH.md);
 *   3. run the tests: tests/rules.test.ts checks the rule set is complete and consistent.
 */
import type { ItemState, Side } from "./types";

/** One tier of an orb family, e.g. Greater Exalted Orb. */
export interface OrbTier {
  /** Step key used by the guide and simulator, e.g. "exalt_greater". */
  key: string;
  /** English item name (game, trade site, poe.ninja). */
  name: string;
  /** Minimum modifier level of the mod it adds (also the minimum item level to use it). */
  minModLevel: number;
}

export type OrbFamily = "transmute" | "aug" | "regal" | "exalt" | "chaos";
export type SideOmenKind = "exalt" | "regal" | "annul" | "erasure" | "necro" | "crystal";
export type BoneKey = "bone_rib" | "bone_jawbone" | "bone_collarbone" | "bone_cranium";

export interface RuleSet {
  /** Game patch these rules describe, e.g. "0.5.5". */
  patch: string;
  /** Orb families with their tiers, lowest first. */
  orbs: Record<OrbFamily, OrbTier[]>;
  /** Other step keys and their item names (null = an action, not an item). */
  steps: Record<string, string | null>;
  /** Side omens: Sinistral = prefix, Dextral = suffix, per family word. */
  sideOmenWords: Record<SideOmenKind, string>;
  /** Named omens the engine uses directly. */
  omens: {
    greaterExaltation: string;
    whittling: string;
    light: string;
    abyssalEchoes: string;
    putrefaction: string;
    catalysingExaltation: string;
    /** Annulment removes two modifiers (stacks with a Sinistral/Dextral Annulment omen). */
    greaterAnnulment: string;
  };
  catalysts: {
    /** Catalyst name (without "Catalyst"/"Refined") -> mod tags it favours. */
    tags: Record<string, string[]>;
    /** Catalysts to reach 20% quality (estimate). */
    perUse: number;
    /** Weight multiplier for matching mods at 20% quality (estimate). */
    multiplier: number;
    /** Item classes that take ordinary catalysts / refined catalysts. */
    ordinaryClasses: string[];
    refinedClasses: string[];
  };
  /** Which bone desecrates which item classes; anything else uses `boneDefault`. */
  bones: Record<Exclude<BoneKey, "bone_jawbone">, string[]>;
  boneDefault: BoneKey;
  /**
   * Revealing a desecrated mod at the Well of Souls can also offer the base's regular mods
   * (poe2db Desecrated_Modifiers: "Reveal desecrated modifiers may include base modifiers"; Mobalytics
   * Abyss guide; 1.0 ladder items carry desecrated regular mods such as flat cold or % physical + accuracy).
   * Offer weights are unknown: the simulator draws every eligible tier equally.
   */
  desecratedIncludesBase: boolean;
  limits: {
    /** Affixes a magic item can hold per side. */
    magicPerSide: number;
    /** Crafted (essence/alloy/emotion) mods per item, and with Astrid's Creativity. */
    crafted: number;
    craftedWithExtraSocket: number;
    /** Desecrated mods per item (Putrefaction is the exception). */
    desecrated: number;
    /** Explicit mods needed before a Fracturing Orb can be used; fractured mods per item. */
    fractureMinMods: number;
    fracturedPerItem: number;
    /** 1.0: only mods that can be Split (not desecrated/unrevealed) count toward fractureMinMods. */
    fractureCountsSplittableOnly: boolean;
  };
  /** Price assumed for an item the price feed doesn't list (shown to the player). */
  unknownItemDivine: number;
  /**
   * 1.0 Forgemarks (Conquerors of Wraeclast), null before 1.0. A Forgemark replaces a modifier of
   * your choice; Reforging the item at the Reforging Bench turns every Forgemark into a new
   * Fractured modifier from the item's normal pool (same side). Any number per item, but not on
   * an item that already has a Fractured modifier.
   */
  forgemark: ForgemarkRules | null;
  /**
   * 1.0 Bloodmarks (Bloodvials), null before 1.0. "Bloodmarks behave identically to Forgemarks, but
   * transform into exclusive Bloodforged Modifiers when the item is Reforged. An item may only have a
   * single Bloodmark" (keyword text). Bloodvials replace a suffix of your choice on a Rare item.
   */
  bloodmark: BloodmarkRules | null;
  /** Fluxes transform every matching resistance mod (0.5) or one random one (1.0). */
  fluxTransformsAll: boolean;
  /** Crafted mods (essence/emotion) that land as Fractured: they can never be removed afterwards. */
  fracturedCrafts: string[];
}

export type ForgemarkTier = "normal" | "greater" | "perfect";

export interface ForgemarkRules {
  /** Minimum modifier level of the revealed mod per tier. */
  minModLevel: Record<ForgemarkTier, number>;
  /** Item names per item-class group; `classes` null = every class not listed elsewhere (weapons). */
  items: Array<{ classes: string[] | null; names: Partial<Record<ForgemarkTier, string>>; maxItemLevel?: Partial<Record<ForgemarkTier, number>> }>;
  /** Item classes Forgemarks don't apply to (no Forgemark item for them yet). */
  excludedClasses: string[];
}

export interface BloodmarkRules {
  /** "Minimum Modifier Level: 65" (Bloodvial item text); every Bloodforged mod is level 65. */
  minModLevel: number;
  /**
   * Bloodvials: item classes each fits (null = every class not listed elsewhere: weapons) and the mod tag
   * of the Bloodforged mods it can reveal (poe2db `fossil_no`: conquerors_karui_mod, ...).
   */
  vials: Array<{ name: string; tag: string; classes: string[] | null }>;
  /** Classes no Bloodvial fits (or with no Bloodforged mods). */
  excludedClasses: string[];
}

/** Path of Exile 2, patch 0.5.5 (Forbidden Rites). Sources: docs/CRAFTING_RULES.md, docs/research/gpt/. */
export const PATCH_0_5_5: RuleSet = {
  patch: "0.5.5",
  orbs: {
    transmute: [
      { key: "transmute", name: "Orb of Transmutation", minModLevel: 0 },
      { key: "transmute_greater", name: "Greater Orb of Transmutation", minModLevel: 44 },
      { key: "transmute_perfect", name: "Perfect Orb of Transmutation", minModLevel: 70 },
    ],
    aug: [
      { key: "aug", name: "Orb of Augmentation", minModLevel: 0 },
      { key: "aug_greater", name: "Greater Orb of Augmentation", minModLevel: 44 },
      { key: "aug_perfect", name: "Perfect Orb of Augmentation", minModLevel: 70 },
    ],
    regal: [
      { key: "regal", name: "Regal Orb", minModLevel: 0 },
      { key: "regal_greater", name: "Greater Regal Orb", minModLevel: 35 },
      { key: "regal_perfect", name: "Perfect Regal Orb", minModLevel: 50 },
    ],
    exalt: [
      { key: "exalt", name: "Exalted Orb", minModLevel: 0 },
      { key: "exalt_greater", name: "Greater Exalted Orb", minModLevel: 35 },
      { key: "exalt_perfect", name: "Perfect Exalted Orb", minModLevel: 50 },
    ],
    chaos: [
      { key: "chaos", name: "Chaos Orb", minModLevel: 0 },
      { key: "chaos_greater", name: "Greater Chaos Orb", minModLevel: 35 },
      { key: "chaos_perfect", name: "Perfect Chaos Orb", minModLevel: 50 },
    ],
  },
  steps: {
    fracture: "Fracturing Orb",
    reforge: null,
    flux_fire: "Blazing Flux",
    flux_cold: "Chilling Flux",
    flux_lightning: "Crackling Flux",
    flux_chaos: "Void Flux",
    annul: "Orb of Annulment",
    alch: "Orb of Alchemy",
    scrap: "Armourer's Scrap",
    reveal: null,
    bone_rib: "Preserved Rib",
    bone_jawbone: "Preserved Jawbone",
    bone_collarbone: "Preserved Collarbone",
    bone_cranium: "Preserved Cranium",
    // Gnawed: "Maximum Item Level: 64"; Ancient: "Minimum Modifier Level: 40" (poe2db item pages).
    bone_rib_gnawed: "Gnawed Rib",
    bone_jawbone_gnawed: "Gnawed Jawbone",
    bone_collarbone_gnawed: "Gnawed Collarbone",
    bone_rib_ancient: "Ancient Rib",
    bone_jawbone_ancient: "Ancient Jawbone",
    bone_collarbone_ancient: "Ancient Collarbone",
  },
  sideOmenWords: {
    exalt: "Exaltation",
    regal: "Coronation",
    annul: "Annulment",
    erasure: "Erasure",
    necro: "Necromancy",
    crystal: "Crystallisation",
  },
  omens: {
    greaterExaltation: "Omen of Greater Exaltation",
    whittling: "Omen of Whittling",
    light: "Omen of Light",
    abyssalEchoes: "Omen of Abyssal Echoes",
    putrefaction: "Omen of Putrefaction",
    catalysingExaltation: "Omen of Catalysing Exaltation",
    greaterAnnulment: "Omen of Greater Annulment",
  },
  catalysts: {
    tags: {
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
    },
    perUse: 20,
    multiplier: 2,
    ordinaryClasses: ["Ring", "Amulet"],
    refinedClasses: ["Jewel"],
  },
  desecratedIncludesBase: true,
  bones: {
    bone_collarbone: ["Amulet", "Ring", "Belt"],
    bone_rib: ["Body Armour", "Helmet", "Gloves", "Boots", "Shield", "Buckler", "Focus"],
    bone_cranium: ["Jewel"],
  },
  boneDefault: "bone_jawbone",
  limits: {
    magicPerSide: 1,
    crafted: 1,
    craftedWithExtraSocket: 2,
    desecrated: 1,
    fractureMinMods: 4,
    fracturedPerItem: 1,
    fractureCountsSplittableOnly: false,
  },
  unknownItemDivine: 0.1,
  forgemark: null,
  bloodmark: null,
  fluxTransformsAll: true,
  fracturedCrafts: [],
};

/**
 * Path of Exile 2, 1.0.0 (full release, Conquerors of Wraeclast).
 * Source: official notes https://pathofexile2.com/community/post/683. Mod values/tiers come from `npm run data`, not here.
 * Changes that touch these rules:
 *  - Fracturing Orb: Rare with at least 4 modifiers that can be Split (desecrated cannot).
 *  - Shields split into Tower Shields / Crest Shields / Targes (Bucklers stay): Preserved Rib still applies.
 *  - Quality cap 50% (was 40%); the engine only uses 20% (Armourer's Scrap / catalysts), so no rule here.
 *  - Fluxes (Chilling/Blazing/Crackling/Void) transform one random resistance mod (was: all): `fluxTransformsAll`, src/engine/flux.ts.
 *  - Essence of the Breach (+20% max quality) and Ancient Liquid Contempt (+1 prefix/suffix, jewels) land as Fractured: `fracturedCrafts`.
 *  - League mechanic: Forgemarks (see `forgemark`) and Bloodmarks (see `bloodmark`: one per item, replace a suffix,
 *    reveal into the Bloodvial's own "Bloodforged" mods). Upgrading Forgemarks (tier +1, item level ≤ 35) are not modelled.
 * Unchanged per the notes: orb tiers, omens, bones, catalysts, crafted/desecrated limits.
 * Sources for Forgemarks: poe2db Keywords + item pages (Crimson Iron: "Applies a Forgemark in place of a
 * modifier of your choice on a Weapon or Quiver"), RePoE 1.0 ReforgedPrefix/ReforgedSuffix placeholder mods.
 */
export const PATCH_1_0_0: RuleSet = {
  ...PATCH_0_5_5,
  patch: "1.0.0",
  bones: {
    ...PATCH_0_5_5.bones,
    // 1.0 splits "Shield" into three item classes (RePoE names).
    bone_rib: [...PATCH_0_5_5.bones.bone_rib.filter((c) => c !== "Shield"), "TowerShield", "CrestShield", "Targe"],
  },
  limits: { ...PATCH_0_5_5.limits, fractureCountsSplittableOnly: true },
  // "Chilling, Blazing, Crackling and Void Fluxes now transform a single random modifier" (1.0 notes).
  fluxTransformsAll: false,
  // 1.0 notes: Essence of the Breach's +20% maximum quality and Ancient Liquid Contempt's +1 prefix/suffix
  // (jewels) are now Fractured modifiers.
  fracturedCrafts: ["EssenceBreach", "CraftedJewelAdditionalSuffixAllowed", "CraftedJewelAdditionalPrefixAllowed"],
  forgemark: {
    minModLevel: { normal: 0, greater: 35, perfect: 50 },
    // Normal Forgemarks carry "Maximum Item Level: 64" ("You cannot use this currency on items above this
    // level", poe2db Keywords): seen on Vermilion Gold and Scarlet Hide tooltips in 1.0 gameplay videos
    // (Exile Desk "So I Just Bricked Everything", Dec 13). Crimson Iron is the same tier and assumed equal.
    // Raw Bloodstone (drop level 65, jewels) has no cap seen yet.
    items: [
      {
        classes: ["Body Armour", "Helmet", "Gloves", "Boots", "TowerShield", "CrestShield", "Targe", "Buckler", "Focus", "Belt"],
        names: { normal: "Scarlet Hide", greater: "Incurable Hide", perfect: "Undying Hide" },
        maxItemLevel: { normal: 64 },
      },
      { classes: ["Amulet", "Ring"], names: { normal: "Vermilion Gold", greater: "Auric Gold", perfect: "Eternal Gold" }, maxItemLevel: { normal: 64 } },
      // Raw Bloodstone: "Applies a Forgemark in place of a modifier of your choice on a Jewel" (rare jewel).
      { classes: ["Jewel"], names: { normal: "Raw Bloodstone" } },
      // "Weapon or Quiver": every other craftable class.
      { classes: null, names: { normal: "Crimson Iron", greater: "Sanguine Iron", perfect: "Sovereign Iron" }, maxItemLevel: { normal: 64 } },
    ],
    excludedClasses: ["LifeFlask", "ManaFlask", "UtilityFlask"],
  },
  // Bloodvial item texts (RePoE 1.0): Komaki "on a Weapon", Eldra "on an Armour Item", Rithva "on an
  // Amulet or Ring", Sevira "on an Amulet or Belt". Which Bloodforged mods each vial reveals: poe2db mod
  // tables list them per mod (`fossil_no` = the vial's tag, also in RePoE implicit tags): ring mods are
  // Rithva (Maraketh) only, belt mods Sevira (Vampire) only, and amulets split: Rithva 6, Sevira 5
  // (Unleash and Impurity both). Quivers, foci and shields have no Bloodforged mods.
  bloodmark: {
    minModLevel: 65,
    vials: [
      { name: "Bloodvial of Eldra", tag: "conquerors_ezomyte_mod", classes: ["Body Armour", "Helmet", "Gloves", "Boots"] },
      { name: "Bloodvial of Rithva", tag: "conquerors_maraketh_mod", classes: ["Amulet", "Ring"] },
      { name: "Bloodvial of Sevira", tag: "conquerors_vampire_mod", classes: ["Amulet", "Belt"] },
      { name: "Bloodvial of Komaki", tag: "conquerors_karui_mod", classes: null },
    ],
    excludedClasses: ["Jewel", "Quiver", "Focus", "TowerShield", "CrestShield", "Targe", "Buckler", "LifeFlask", "ManaFlask", "UtilityFlask", "Charm"],
  },
};

/** Known rule sets, oldest first. Add the next patch here. */
export const RULE_SETS: RuleSet[] = [PATCH_0_5_5, PATCH_1_0_0];

/**
 * Patch the engine uses. With older game data, src/engine/interim1_0.ts patches it until
 * `npm run data` brings the real 1.0 data (docs/research/PATCH_1_0_0_CHANGES.md).
 */
export const GAME_PATCH = "1.0.0";

/** The rule set the engine uses. */
export let RULES: RuleSet = RULE_SETS.find((r) => r.patch === GAME_PATCH)!;

/** Switch rule sets (e.g. to compare patches in tests). */
export function useRules(r: RuleSet): void {
  RULES = r;
}

// ---- Helpers the engine uses (always read the current RULES) -------------------------------

/** Tiers of an orb family as { key, min } for the advisor/simulator. */
export function orbVariants(family: OrbFamily): Array<{ key: string; min: number }> {
  return RULES.orbs[family].map((t) => ({ key: t.key, min: t.minModLevel }));
}

/** Minimum modifier level for a step key (Greater/Perfect orbs), or undefined. */
export function minModLevelOf(key: string): number | undefined {
  if (key.startsWith("blood:")) return RULES.bloodmark?.minModLevel;
  if (key.startsWith("bone_")) return BONE_GRADES[boneGradeOf(key)].minModLevel || undefined;
  if (key.startsWith("mark:")) {
    const tier = forgemarkTierOf(key);
    return (tier && RULES.forgemark?.minModLevel[tier]) || undefined;
  }
  for (const tiers of Object.values(RULES.orbs)) {
    const t = tiers.find((x) => x.key === key);
    if (t) return t.minModLevel || undefined;
  }
  return undefined;
}

/** English item name for a step key, or null for actions such as "reveal". */
export function itemNameOfStep(key: string): string | null {
  if (key.startsWith("item:") || key.startsWith("mark:")) return key.slice(5);
  if (key.startsWith("blood:")) return key.slice(6);
  for (const tiers of Object.values(RULES.orbs)) {
    const t = tiers.find((x) => x.key === key);
    if (t) return t.name;
  }
  return RULES.steps[key] ?? null;
}

/** All step keys with item names (for price lookups and labels). */
export function allStepNames(): Record<string, string | null> {
  const out: Record<string, string | null> = {};
  for (const tiers of Object.values(RULES.orbs)) for (const t of tiers) out[t.key] = t.name;
  return { ...out, ...RULES.steps };
}

export function sideOmen(kind: SideOmenKind, side: Side): string {
  return `Omen of ${side === "prefix" ? "Sinistral" : "Dextral"} ${RULES.sideOmenWords[kind]}`;
}

/** Side an omen list forces (Sinistral = prefix, Dextral = suffix), if any. */
export function sideOfOmens(omens: string[]): Side | undefined {
  if (omens.some((o) => / Sinistral /.test(o))) return "prefix";
  if (omens.some((o) => / Dextral /.test(o))) return "suffix";
  return undefined;
}

export function boneFor(itemClass: string): BoneKey {
  for (const [bone, classes] of Object.entries(RULES.bones)) if (classes.includes(itemClass)) return bone as BoneKey;
  return RULES.boneDefault;
}

/** Bone grades: Preserved (no limit), Gnawed (item level 64 or lower), Ancient (mod level 40 or higher). */
export const BONE_GRADES = {
  preserved: { suffix: "", maxItemLevel: undefined as number | undefined, minModLevel: 0 },
  gnawed: { suffix: "_gnawed", maxItemLevel: 64 as number | undefined, minModLevel: 0 },
  ancient: { suffix: "_ancient", maxItemLevel: undefined as number | undefined, minModLevel: 40 },
};
export type BoneGrade = keyof typeof BONE_GRADES;

/** Grade of a bone step key ("bone_jawbone_ancient" -> ancient). */
export function boneGradeOf(key: string): BoneGrade {
  if (key.endsWith("_ancient")) return "ancient";
  if (key.endsWith("_gnawed")) return "gnawed";
  return "preserved";
}

/** Bone step keys for an item class that exist as items (Cranium only comes Preserved), with their limits. */
export function boneVariants(itemClass: string): Array<{ key: string; grade: BoneGrade; maxItemLevel?: number; minModLevel: number }> {
  const bone = boneFor(itemClass);
  return (Object.keys(BONE_GRADES) as BoneGrade[])
    .map((grade) => ({ key: bone + BONE_GRADES[grade].suffix, grade, ...BONE_GRADES[grade] }))
    .filter((v) => itemNameOfStep(v.key) !== null)
    .map(({ key, grade, maxItemLevel, minModLevel }) => ({ key, grade, minModLevel, ...(maxItemLevel ? { maxItemLevel } : {}) }));
}

/** Can a Fracturing Orb be used on this item (rarity, mod count, no fractured mod yet)? */
export function canFracture(item: ItemState): boolean {
  if (item.rarity !== "Rare") return false;
  if (item.explicits.filter((m) => m.fractured).length >= RULES.limits.fracturedPerItem) return false;
  const counted = RULES.limits.fractureCountsSplittableOnly
    ? item.explicits.filter((m) => !m.desecrated && !m.unrevealed)
    : item.explicits;
  return counted.length >= RULES.limits.fractureMinMods;
}

// ---- Forgemarks (1.0) -------------------------------------------------------------------

/**
 * Forgemark item for an item class and tier, or null (no Forgemarks in this patch / class). With an item
 * level, also null when the currency can't be used on it ("Maximum Item Level", or an item level below
 * the "Minimum Modifier Level").
 */
export function forgemarkItem(itemClass: string, tier: ForgemarkTier, itemLevel?: number | null): string | null {
  const f = RULES.forgemark;
  if (!f || f.excludedClasses.includes(itemClass)) return null;
  const g = f.items.find((x) => x.classes?.includes(itemClass)) ?? f.items.find((x) => x.classes === null);
  const name = g?.names[tier] ?? null;
  if (!name || itemLevel == null) return name;
  const max = g?.maxItemLevel?.[tier];
  if (max !== undefined && itemLevel > max) return null;
  if (itemLevel < f.minModLevel[tier]) return null;
  return name;
}

/** Step key for a Forgemark ("mark:<item name>"), or null (see `forgemarkItem`). */
export function forgemarkStep(itemClass: string, tier: ForgemarkTier, itemLevel?: number | null): string | null {
  const n = forgemarkItem(itemClass, tier, itemLevel);
  return n ? `mark:${n}` : null;
}

/** Can this "mark:" step be used on an item of this class and level? */
export function forgemarkUsable(key: string, itemClass: string, itemLevel: number | null): boolean {
  const tier = forgemarkTierOf(key);
  return !!tier && forgemarkStep(itemClass, tier, itemLevel ?? 0) === key;
}

/** Tier of a "mark:" step key. */
export function forgemarkTierOf(key: string): ForgemarkTier | null {
  const name = key.startsWith("mark:") ? key.slice(5) : key;
  for (const g of RULES.forgemark?.items ?? []) {
    for (const [tier, n] of Object.entries(g.names)) if (n === name) return tier as ForgemarkTier;
  }
  return null;
}

/** Can a Forgemark be applied (Rare item, no Fractured modifier yet)? */
export function canForgemark(item: ItemState): boolean {
  if (!RULES.forgemark || item.corrupted) return false;
  // Rare only: "left click on a rare weapon / rare jewel" (item texts), poe2wiki, Fextralife.
  if (item.rarity !== "Rare") return false;
  if (item.itemClass && RULES.forgemark.excludedClasses.includes(item.itemClass)) return false;
  return !item.explicits.some((m) => m.fractured);
}

// ---- Bloodmarks (1.0) -------------------------------------------------------------------

/** Bloodvials that fit an item class (none in this patch / class). */
export function bloodvialsFor(itemClass: string): Array<{ name: string; tag: string }> {
  const b = RULES.bloodmark;
  if (!b || b.excludedClasses.includes(itemClass)) return [];
  const listed = b.vials.filter((v) => v.classes?.includes(itemClass));
  return listed.length ? listed : b.vials.filter((v) => v.classes === null);
}

/** First Bloodvial for an item class, or null. */
export function bloodvialFor(itemClass: string): string | null {
  return bloodvialsFor(itemClass)[0]?.name ?? null;
}

/** Step key for a Bloodmark ("blood:<item name>"), or null. */
export function bloodmarkStep(itemClass: string, vial?: string): string | null {
  const n = vial ?? bloodvialFor(itemClass);
  return n && bloodvialsFor(itemClass).some((v) => v.name === n) ? `blood:${n}` : null;
}

/** Mod tag of the Bloodforged mods a Bloodvial reveals ("blood:<name>" or the name). */
export function bloodvialTag(keyOrName: string): string | null {
  const name = keyOrName.startsWith("blood:") ? keyOrName.slice(6) : keyOrName;
  return RULES.bloodmark?.vials.find((v) => v.name === name)?.tag ?? null;
}

/** Can a Bloodmark be applied (Rare, no Fractured mod, no Bloodmark yet, a Bloodvial for the class)? */
export function canBloodmark(item: ItemState): boolean {
  if (!RULES.bloodmark || item.corrupted || item.rarity !== "Rare") return false;
  if (!item.itemClass || !bloodvialFor(item.itemClass)) return false;
  // "Currency with a Minimum Modifier Level cannot be used on items with an item level below" it.
  if ((item.itemLevel ?? 0) < RULES.bloodmark.minModLevel) return false;
  if (item.explicits.some((m) => m.fractured)) return false;
  return !item.explicits.some((m) => m.tags.includes("bloodmark"));
}
