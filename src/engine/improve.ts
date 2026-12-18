/**
 * "Improve this item": no target needed. For an item found on the ground, rate each mod, find the bad
 * ones and simulate what league currency (Forgemarks, Bloodmarks), rerolls (Chaos, Annulment + Exalt,
 * Perfect Essences) and open-slot crafts (Exalt, bones, essences) do to it, from the real item. Each
 * option reports the chance the item gets better or worse, the chance of a good new mod, the average
 * tier of new mods, the average change in item score and the cost.
 *
 * Item score: sum over mods of weight(family, item class) x tier quality, plus a little for each open
 * affix slot (a slot is worth something until a filler mod blocks it) and minus a little for a Fractured
 * weak mod (it can never be removed). Weights are a "does a buyer want it on this item class" guess:
 * families used by the app's recipes count fully, then per class (weapons: damage, speed, crit, skill
 * levels; armour and jewellery: life, resistances, defences, movement speed on boots, spirit...).
 * It is a guide, not a price: the Price check tab gives the market value.
 *
 * Only steps the simulator models (src/engine/simulate.ts applyStep) are offered, with the omens it models.
 */
import { GameData, ladderKey } from "./data";
import type { BaseItem, ItemMod, ItemState, ModDef, Side } from "./types";
import { craftedAllowance, craftOptions, type StepItem } from "./advisor";
import type { Target, TargetMod } from "./target";
import { activeRecipes, recipeToTarget } from "./recipes";
import { applyStep, rng } from "./simulate";
import { costOfSteps, type PriceSnapshot } from "./prices";
import { RULES, bloodvialsFor, boneVariants, canBloodmark, canForgemark, canFracture, forgemarkStep, orbVariants, sideOmen, type ForgemarkTier } from "./rules";
import { displayModText, modLines } from "./text";
import { KEY_MODS, sourcedValue } from "./modValue";

export interface ModRating {
  mod: ItemMod;
  /** Mod family (its type, e.g. "Strength"): what "I want this mod" keeps. Null when unknown. */
  family: string | null;
  /** The user wants this mod on the item for now: never weak or a removal target (its score is unchanged). */
  kept: boolean;
  /** The user doesn't need this mod: rated as weak and a target to replace, and worth nothing as a result. */
  dropped: boolean;
  /** 0..1: weight x tier quality. */
  score: number;
  weight: number;
  bad: boolean;
  /** Why it counts as bad: "filler" (nobody pays for it), "minor" (good tier of a low-value mod) or "low_tier". */
  reason: "filler" | "minor" | "low_tier" | "fractured" | "unwanted" | null;
}

export type ImproveKind =
  | "forgemark_prefix" | "forgemark_suffix" | "forgemark_both" | "forgemark_all" | "bloodmark" | "bloodmark_forgemark"
  | "exalt" | "exalt_two" | "bone" | "regal" | "aug" | "essence"
  | "chaos" | "chaos_whittling" | "chaos_erasure" | "annul_exalt" | "annul2_exalt2" | "light_exalt" | "perfect_essence"
  | "reveal" | "fracture" | "annul_aug";

export interface ImproveOption {
  /** i18n key under "imp.kind.*". */
  kind: ImproveKind;
  steps: StepItem[];
  /** Mods this option replaces (labels). Empty for random removals (Chaos, Annul) and open-slot crafts. */
  replaces: string[];
  /** Chance the item ends clearly better (score +0.2 or more). */
  pBetter: number;
  /** Chance the item ends worse (score -0.1 or less): a good mod removed, a slot blocked by filler, junk Fractured. */
  pWorse: number;
  /** Chance at least one new mod is good (mod score >= 0.7). */
  pGood: number;
  /** Mean change in item score. */
  meanGain: number;
  /** Average tier of the new mods (1 = best), null when unknown. */
  expTier: number | null;
  /** Divine per try, null without prices. */
  cost: number | null;
  /** Some item had no price: counted at RULES.unknownItemDivine each. */
  costEstimated: boolean;
  /** Result is Fractured (permanent) and no further Forgemark/Bloodmark: Forgemark and Bloodmark reveals. */
  permanent: boolean;
  /** Most common new mods, with their share of runs. */
  outcomes: Array<{ label: string; share: number }>;
  /** Most common "clearly better" result, as trade stat filters (the mods a buyer pays for), or null. */
  successStats: ValueStat[] | null;
  /**
   * Chance the item ends "bricked": a weak mod Fractured on it for good (no Chaos/Annul removes it, and no
   * further Fracturing Orb, Forgemark or Bloodmark). Only for permanent options; undefined otherwise.
   */
  brickRisk?: number;
  /** Omen of Whittling: after this removal, the next lowest-level mod is a good or kept one (don't repeat). */
  whittleNext?: string;
}

/** A stat line for a trade price check: the line and the minimum value to search for. */
export interface ValueStat {
  line: string;
  min: number | null;
}

/** Raise quality to 20%: more physical damage (weapons) or defences (armour) shown to buyers. */
export interface QualityTip {
  /** Currency name (Blacksmith's Whetstone or Armourer's Scrap). */
  item: string;
  now: number;
  /** What the quality raises. */
  boosts: "physical_damage" | "defences" | "mods";
  /** For a catalyst: the mods whose values it raises. */
  mods?: string[];
}

/**
 * Quality currency per item class (poe2db): Whetstone on martial weapons, Scrap on armour; on rings and
 * amulets the Catalyst whose type matches most of the item's good mods (its quality raises their values).
 */
export function qualityTip(item: ItemState, good: Array<{ def: ModDef; label: string; score: number }> = []): QualityTip | null {
  const q = item.quality ?? 0;
  if (q >= 20 || item.corrupted || item.mirrored || item.sanctified) return null;
  const cls = item.itemClass ?? "";
  if (ATTACK.has(cls) && cls !== "TrapTool") return { item: "Blacksmith's Whetstone", now: q, boosts: "physical_damage" };
  if (ARMOUR.has(cls)) return { item: "Armourer's Scrap", now: q, boosts: "defences" };
  if (RULES.catalysts.ordinaryClasses.includes(cls) && good.length) {
    // The catalyst whose matching mods are worth the most here (sum of their scores).
    let best: { name: string; mods: string[]; value: number } | null = null;
    for (const [name, tags] of Object.entries(RULES.catalysts.tags)) {
      const hit = good.filter((g) => g.def.tags.some((t) => tags.includes(t)));
      const value = hit.reduce((s, g) => s + g.score, 0);
      if (hit.length && (!best || value > best.value + 1e-9)) best = { name, mods: hit.map((g) => g.label), value };
    }
    if (best) return { item: `${best.name} Catalyst`, now: q, boosts: "mods", mods: best.mods };
  }
  return null;
}

/** A good mod whose numbers rolled low: `roll` 0 = bottom of the range, 1 = top. */
export interface LowRoll {
  label: string;
  roll: number;
}

/** Where the rolled numbers sit in their ranges ("169(155-169)" -> 1), averaged; null without ranges. */
export function rollPosition(lines: string[]): number | null {
  const pos: number[] = [];
  for (const l of lines) {
    for (const m of l.matchAll(/(-?\d+(?:\.\d+)?)\((-?\d+(?:\.\d+)?)-(-?\d+(?:\.\d+)?)\)/g)) {
      const v = Number(m[1]);
      const lo = Math.min(Number(m[2]), Number(m[3]));
      const hi = Math.max(Number(m[2]), Number(m[3]));
      if (hi > lo) pos.push((v - lo) / (hi - lo));
    }
  }
  return pos.length ? Math.min(1, Math.max(0, pos.reduce((s, x) => s + x, 0) / pos.length)) : null;
}

/** Below this roll position a good mod counts as "rolled low". */
const LOW_ROLL = 0.4;

export interface ImproveReport {
  ratings: ModRating[];
  score: number;
  /** Mods with score >= 0.7. */
  strong: number;
  /** "good": several strong mods, check the price before risking it; "craft": options below; "none". */
  verdict: "good" | "craft" | "none" | "not_craftable";
  /** Already worth a price check before crafting (3+ strong mods): risky options can lose value. */
  checkPrice: boolean;
  /** A mod this class needs to sell (Boots: Movement Speed) is missing: label, else null. */
  missingKey: string | null;
  /** The item's mods a buyer pays for (not weak, revealed), as trade stat filters. */
  valueStats: ValueStat[];
  /**
   * Situations to explain: "fractured_good" (a good Fractured mod: a crafting base, Chaos/Annul never touch
   * it), "fractured_bad" (weak Fractured mod: permanent, limits the item), "no_marks" (a Fractured mod
   * blocks Forgemarks/Bloodmarks), "unrevealed" (reveal the desecrated mod first).
   */
  notes: Array<"fractured_good" | "fractured_bad" | "no_marks" | "unrevealed" | "white_base" | "unidentified" | "exalt_before_forgemark">;
  /** Quality below 20% on a martial weapon or armour: the currency that raises it, else null. */
  quality: QualityTip | null;
  /** Good mods that rolled low in their range (Divine Orb rerolls the numbers); empty when none. */
  lowRolls: LowRoll[];
  options: ImproveOption[];
}

/** Score of a mod that counts as good (for pGood and "strong"). */
export const GOOD_MOD = 0.7;
/** Below this a mod is weak (filler or low tier). */
const BAD_MOD = 0.4;
/** Value of an empty affix slot (rare capacity): a filler mod in it blocks a better one. */
const OPEN_SLOT = 0.2;
/** Extra cost of a weak Fractured mod: it can never be removed or rerolled. */
const FRACTURED_JUNK = 0.15;
/** Bonus for having the class's key mod (Boots: Movement Speed): without it the item barely sells. */
const KEY_BONUS = 1;
/** Score lost when an option removes a mod the user keeps: enough to make that run "worse". */
const KEPT_LOSS = 1;
/** Weight of a family the user said they don't need: weak, and worth nothing as a result. */
const DROPPED_WEIGHT = 0.05;
/** Bloodforged mod that only some builds want: neither weak nor good. */
const BUILD_SPECIFIC = 0.5;
/** What such a mod adds when comparing outcomes: most buyers don't want it, so little more than filler. */
const BUILD_SPECIFIC_GAIN = 0.25;
/** A good Fractured mod makes the item a crafting base crafters pay for (Mobalytics pricing guide). */
const FRACTURED_GOOD = 0.3;

// ---- Value model -------------------------------------------------------------------------

export type ItemGroup = "attack" | "caster" | "sceptre" | "armour" | "jewellery" | "quiver" | "jewel" | "other";

const ATTACK = new Set([
  "One Hand Sword", "Two Hand Sword", "One Hand Axe", "Two Hand Axe", "One Hand Mace", "Two Hand Mace",
  "Dagger", "Spear", "Claw", "Warstaff", "Flail", "Bow", "Crossbow", "Talisman", "TrapTool",
]);
const ARMOUR = new Set(["Body Armour", "Helmet", "Gloves", "Boots", "TowerShield", "CrestShield", "Targe", "Buckler", "Shield"]);

export function itemGroup(itemClass: string): ItemGroup {
  if (ATTACK.has(itemClass)) return "attack";
  if (itemClass === "Wand" || itemClass === "Staff" || itemClass === "Focus") return "caster";
  if (itemClass === "Sceptre") return "sceptre";
  if (ARMOUR.has(itemClass)) return "armour";
  if (itemClass === "Ring" || itemClass === "Amulet" || itemClass === "Belt") return "jewellery";
  if (itemClass === "Quiver") return "quiver";
  if (itemClass === "Jewel") return "jewel";
  return "other";
}

const FILLER = /EnemyDeath|PerTarget|LightRadius|AttributeRequirements|Glory|Rage|AdditionalFrenzyChargeChance|Knockback|Decay|AbyssTargetMod|LocalMaximumQuality/;

/** Class-aware weight of a mod family before recipe/league overrides. */
function classWeight(def: ModDef, itemClass: string): number {
  const g = itemGroup(itemClass);
  const ty = def.type;
  const tags = new Set(def.tags);
  const has = (...x: string[]) => x.some((y) => tags.has(y));
  const by = (w: Partial<Record<ItemGroup, number>>, d: number) => w[g] ?? d;
  const cls = (c: string) => itemClass === c;

  if (def.domain === "flask" || FILLER.test(ty)) return 0.15;
  if (has("flask")) return g === "jewellery" ? 0.35 : 0.15;
  if (/GemQuality/.test(ty)) return 0.5;
  if (/SkillGemLevel|SkillLevel|GemLevel/.test(ty) || has("gem")) return 1;
  if (/Spirit/.test(ty) && !/Reservation/.test(ty)) return 1;
  if (/Reservation|AuraMagnitude/.test(ty)) return 0.6;
  if (ty === "MovementVelocity") return cls("Boots") ? 1 : 0.6;
  if (/SkillSpeed/.test(ty)) return 0.9;
  if (/Penetrat/.test(ty)) return by({ attack: 1, caster: 1, jewel: 0.8 }, 0.6);
  if (has("resistance") || /Resist/.test(ty)) {
    if (/AlliesInPresence/.test(ty)) return 0.6;
    return by({ armour: 1, jewellery: 1, caster: cls("Focus") ? 1 : 0.5, jewel: 0.8 }, 0.5);
  }
  if (has("minion") || /Minion|Companion|AlliesInPresence/.test(ty)) {
    if (g === "sceptre") return 0.85;
    return cls("Helmet") || cls("Amulet") ? 0.7 : 0.45;
  }
  if (/^IncreasedLife$|MaximumLife|ArmourAndLife/.test(ty)) return by({ armour: 1, jewellery: 1, jewel: 0.8 }, 0.6);
  if (/Leech/.test(ty)) return by({ attack: 0.6, jewellery: 0.5 }, cls("Gloves") ? 0.5 : 0.4);
  if (/LifeRegeneration|LifeRecovery|EnergyShieldRegeneration/.test(ty)) return 0.55;
  if (/Thorns/.test(ty)) return 0.3;
  // Before damage: "PhysicalDamageReductionRating" is armour, not damage.
  if (has("defences") || /Armour|Evasion|EnergyShield|Deflection|AllDefences/.test(ty)) {
    if (/ArmourBreak/.test(ty)) return 0.3;
    if (g === "armour" || cls("Focus")) return 0.9;
    return cls("Amulet") ? 0.8 : by({ jewellery: 0.55, jewel: 0.6 }, 0.4);
  }
  if (/AttackSpeed/.test(ty) || (has("attack") && has("speed"))) return by({ attack: 1, quiver: 1, jewellery: 0.7, jewel: 0.8 }, cls("Gloves") ? 1 : 0.5);
  if (/CastSpeed/.test(ty) || has("caster_speed")) return by({ caster: 1, jewel: 0.8 }, cls("Ring") || cls("Amulet") ? 1 : 0.6);
  if (/Critical/.test(ty) || has("critical", "caster_critical")) return by({ attack: 1, caster: 1, quiver: 1, jewel: 0.8 }, cls("Amulet") || cls("Gloves") ? 0.8 : 0.4);
  if (has("damage") || /Damage/.test(ty)) {
    switch (g) {
      case "attack":
        return /^Local|WeaponElemental|DamageasExtra|DamageGainedAs/.test(ty) ? 1 : has("attack", "elemental_damage", "physical_damage") ? 0.7 : 0.5;
      case "caster":
        return has("caster_damage") || /Spell|DamageGainedAs|DamageasExtra|CasterElemental/.test(ty) ? 1 : has("elemental_damage", "chaos_damage") ? 0.8 : 0.45;
      case "jewellery":
        return /SpellDamage/.test(ty) ? 1 : cls("Belt") ? 0.4 : 0.7;
      case "armour":
        return cls("Gloves") ? 0.7 : 0.4;
      case "quiver":
        return 0.9;
      case "jewel":
        return 0.8;
      default:
        return 0.6;
    }
  }
  if (/ProjectileSpeed/.test(ty)) return g === "quiver" ? 0.7 : 0.5;
  if (/AdditionalAmmo|InstantReload/.test(ty)) return 0.8;
  if (/Fissure|Aftershock|Exert|Totem|Grenade|Infusion|Archon|Exposure|Puppeteer|ShapeshiftEffect/.test(ty)) return 0.5;
  if (/ChargeChance/.test(ty)) return 0.3;
  if (/AdditionalArrow|Pierce|AdditionalProjectile|TwoAdditional|Chain/.test(ty)) return cls("Bow") || g === "quiver" || g === "caster" ? 0.8 : 0.5;
  if (has("speed")) return 0.6;
  if (/ItemFoundRarity/.test(ty)) return g === "jewellery" || cls("Helmet") || cls("Gloves") || cls("Boots") ? 0.5 : 0.2;
  if (ty === "AllAttributes") return g === "jewellery" ? 0.8 : 0.5;
  if (has("attribute")) return by({ jewellery: 0.6, armour: 0.45 }, 0.35);
  if (/IncreasedMana|MaximumMana/.test(ty)) return by({ caster: 0.6, sceptre: 0.6 }, 0.35);
  if (/ManaRegeneration/.test(ty)) return by({ caster: 0.5, sceptre: 0.5 }, 0.3);
  if (/Accuracy/.test(ty)) return by({ attack: 0.45, quiver: 0.45 }, cls("Gloves") || cls("Ring") ? 0.4 : 0.3);
  if (/StunThreshold/.test(ty)) return by({ armour: 0.35, jewellery: 0.35 }, 0.2);
  if (/Stun/.test(ty)) return 0.2;
  if (has("life")) return 0.5;
  if (has("mana")) return 0.35;
  if (has("ailment", "curse", "aura", "charm", "block")) return 0.4;
  // Unknown family: often a build-enabling mod; never call it filler without a rule above.
  return 0.45;
}

/**
 * How much a buyer cares about a mod family on this item class (0.15 filler .. 1 wanted). Without an item
 * class, only the class-independent rules apply.
 */
export function familyWeight(def: ModDef, valued: Set<string>, itemClass = ""): number {
  // Guide-sourced values per item class first (modValue.ts), then the class-group heuristics.
  let w = (itemClass ? sourcedValue(itemClass, def.type) : null) ?? classWeight(def, itemClass);
  // A family the app's recipes aim for on this class is wanted by someone: at least "good".
  if (valued.has(ladderKey(def))) w = Math.max(w, 0.8);
  // Bloodforged mods are build-specific ("Grants Skill: X", "Warcries inflict Blind"): a sure buyer only
  // for gem levels or a family a recipe aims for; the rest count as neutral, not as good.
  if (def.domain === "conquerors") return valued.has(ladderKey(def)) || /GemLevel|SkillLevel/.test(def.type) ? Math.max(GOOD_MOD, w) : BUILD_SPECIFIC;
  return w;
}

/** Families the app's recipes target on bases of this item class. */
const valuedCache = new Map<string, Set<string>>();
function valuedFamilies(data: GameData, itemClass: string): Set<string> {
  const hit = valuedCache.get(itemClass);
  if (hit) return hit;
  const out = new Set<string>();
  for (const r of activeRecipes()) {
    const b = data.findBase(r.base);
    if (!b || b.itemClass !== itemClass) continue;
    for (const m of recipeToTarget(data, r).target?.mods ?? []) out.add(m.family);
  }
  valuedCache.set(itemClass, out);
  return out;
}

/** 0..1, 1 = best tier this item level can roll (desecrated mods use their own ladder). */
function tierQuality(data: GameData, base: BaseItem, def: ModDef, ilvl: number): number {
  if (def.essenceOnly || (def.domain !== "item" && def.domain !== "desecrated")) return 1;
  const ladder = (data.ladders(base).get(ladderKey(def)) ?? []).filter((m) => m.level <= Math.max(ilvl, def.level));
  const t = data.tierOf(def, base);
  if (!t || !ladder.length) return def.domain === "desecrated" ? 1 : 0.5;
  const rank = ladder.findIndex((m) => m.id === def.id);
  const pos = rank < 0 ? t - 1 : rank;
  return ((ladder.length - pos) / ladder.length) ** 1.5;
}

interface Scorer {
  /** Score of one mod definition on this item (memoized). */
  def(def: ModDef): { score: number; weight: number };
  /** Score of a mod on an item. */
  mod(m: ItemMod): { score: number; weight: number };
  /** Comparison score of a whole item: mods + open slots - Fractured junk + key mod. */
  item(it: ItemState): number;
  /** Label of the class's key mod when the item lacks it. */
  missingKey(it: ItemState): string | null;
}

function makeScorer(data: GameData, base: BaseItem, ilvl: number, valued: Set<string>, drop: Set<string> = new Set()): Scorer {
  const memo = new Map<string, { score: number; weight: number }>();
  const capacity = base.maxPrefixes + base.maxSuffixes;
  const key = KEY_MODS[base.itemClass];
  const hasKey = (it: ItemState) =>
    it.explicits.some((m) => {
      const d = m.modId ? data.modsById.get(m.modId) : undefined;
      return !!d && !m.unrevealed && key!.type.test(d.type);
    });
  const def = (d: ModDef) => {
    let r = memo.get(d.id);
    if (!r) {
      const weight = drop.has(d.type) ? DROPPED_WEIGHT : familyWeight(d, valued, base.itemClass);
      r = { weight, score: weight * tierQuality(data, base, d, ilvl) };
      memo.set(d.id, r);
    }
    return r;
  };
  const mod = (m: ItemMod) => {
    const d = m.modId ? data.modsById.get(m.modId) : undefined;
    return !d || m.unrevealed ? { score: 0.5, weight: 0.5 } : def(d);
  };
  return {
    def,
    mod,
    missingKey: (it) => (key && !hasKey(it) ? key.label : null),
    item(it) {
      let s = OPEN_SLOT * Math.max(0, capacity - it.explicits.length);
      if (key && hasKey(it)) s += KEY_BONUS;
      for (const m of it.explicits) {
        const d = m.modId && !m.unrevealed ? data.modsById.get(m.modId) : undefined;
        const r = d?.domain === "conquerors" && def(d).score === BUILD_SPECIFIC ? BUILD_SPECIFIC_GAIN : mod(m).score;
        s += r;
        if (m.fractured && r < BAD_MOD) s -= FRACTURED_JUNK;
        if (m.fractured && r >= GOOD_MOD) s += FRACTURED_GOOD;
      }
      return s;
    },
  };
}

function rate(sc: Scorer, m: ItemMod, data?: GameData, keep?: Set<string>, drop?: Set<string>): ModRating {
  const family = (m.modId && data?.modsById.get(m.modId)?.type) || null;
  const kept = !!family && !!keep?.has(family);
  const dropped = !kept && !!family && !!drop?.has(family);
  if (!m.modId || m.unrevealed) return { mod: m, family, kept, dropped: false, score: 0.5, weight: 0.5, bad: false, reason: null };
  const { score, weight } = sc.mod(m);
  const bad = score < BAD_MOD && !kept;
  const reason = !bad ? null : m.fractured ? "fractured" : dropped ? "unwanted" : weight < 0.3 ? "filler" : score / weight >= 0.6 ? "minor" : "low_tier";
  return { mod: m, family, kept, dropped, score, weight, bad, reason };
}

const label = (m: ItemMod) => m.lines.join(" · ") || m.name || "?";
const markOn = (m: ItemMod, side: Side) => ({ side, modId: m.modId, label: label(m) });

interface Plan {
  kind: ImproveKind;
  steps: StepItem[];
  replaces: ItemMod[];
  permanent: boolean;
  /** Extra grouping key (e.g. the essence's family) so different essences can all be shown. */
  group?: string;
  whittleNext?: string;
}

/**
 * Rates the item's mods and simulates the options. `runs` per option (the overlay uses 200); `top` options
 * are returned (best per kind, ranked by expected gain per Divine).
 */
/**
 * `keep`: mod families (types, e.g. "Strength") the user wants to stay on the item. Not rated good, but
 * never a weak mod to replace, and an option that removes one counts as making the item worse.
 * `drop`: families the user doesn't need (e.g. resistances once capped): rated weak, worth nothing as a result.
 * Keep wins when a family is in both.
 */
export function improveItem(
  data: GameData,
  item: ItemState,
  prices: PriceSnapshot | null,
  runs = 200,
  { top = 5, keep = [] as Iterable<string>, drop = [] as Iterable<string> } = {},
): ImproveReport {
  const keepSet = new Set(keep);
  const dropSet = new Set([...drop].filter((f) => !keepSet.has(f)));
  const base = item.baseId ? data.basesById.get(item.baseId) : undefined;
  if (!base || item.corrupted || item.mirrored || item.sanctified || (item.rarity !== "Rare" && item.rarity !== "Magic")) {
    // A white base has nothing to improve yet: it's a crafting start (the recipes), not a dead item.
    const white = !!base && item.rarity === "Normal" && !item.corrupted && !item.mirrored && !item.sanctified;
    return { ratings: [], score: 0, strong: 0, verdict: "not_craftable", checkPrice: false, missingKey: null, valueStats: [], notes: white ? ["white_base"] : [], quality: white ? qualityTip(item) : null, lowRolls: [], options: [] };
  }
  if (item.unidentified) {
    return { ratings: [], score: 0, strong: 0, verdict: "not_craftable", checkPrice: false, missingKey: null, valueStats: [], notes: ["unidentified"], quality: null, lowRolls: [], options: [] };
  }
  const ilvl = item.itemLevel ?? 0;
  const valued = valuedFamilies(data, base.itemClass);
  const sc = makeScorer(data, base, ilvl, valued, dropSet);
  const ratings = item.explicits.map((m) => rate(sc, m, data, keepSet, dropSet));
  const score = ratings.reduce((s, r) => s + r.score, 0);
  const strong = ratings.filter((r) => r.score >= GOOD_MOD).length;

  // Synthetic target: every family worth having, any tier. The simulated bone reveal keeps the best of it.
  const wanted: TargetMod[] = [];
  for (const [key, ladder] of data.ladders(base)) {
    const top = ladder[0]!;
    if ((top.domain === "item" || top.domain === "desecrated") && !dropSet.has(top.type) && familyWeight(top, valued, base.itemClass) >= 0.5) {
      wanted.push({ family: key, side: top.side, maxTier: ladder.length, required: false, label: top.text });
    }
  }
  const target: Target = { name: "improve", baseId: base.id, itemLevel: ilvl, mods: wanted };

  const sides = (side: Side) => item.explicits.filter((m) => m.side === side).length;
  const cap = (side: Side) => (side === "prefix" ? base.maxPrefixes : base.maxSuffixes);
  const open = (side: Side) => sides(side) < (item.rarity === "Magic" ? RULES.limits.magicPerSide : cap(side));
  const openCount = (side: Side) => (item.rarity === "Magic" ? RULES.limits.magicPerSide : cap(side)) - sides(side);
  const removable = (m: ItemMod) => !m.fractured && !m.unrevealed;
  const badOn = (side: Side) => ratings.filter((r) => r.bad && r.mod.side === side && removable(r.mod)).sort((a, b) => a.score - b.score);
  const worst = (side: Side) => badOn(side)[0]?.mod;
  const usable = (v: { min: number }) => ilvl >= v.min;
  const other = (side: Side): Side => (side === "prefix" ? "suffix" : "prefix");

  const plans: Plan[] = [];
  const hidden = item.explicits.some((m) => m.unrevealed && m.desecrated);
  if (hidden) {
    // Reveal first: it's free of risk and decides what the item is. Echoes rerolls the three options once.
    plans.push({ kind: "reveal", steps: [{ key: "reveal", omens: [] }], replaces: [], permanent: false });
    plans.push({ kind: "reveal", steps: [{ key: "reveal", omens: [RULES.omens.abyssalEchoes] }], replaces: [], permanent: false, group: "echoes" });
  }
  if (item.rarity === "Rare") {
    // Fracturing Orb: locks one random revealed non-desecrated mod. Worth it only when most of them are good.
    if (canFracture(item) && !hidden) {
      const eligible = ratings.filter((r) => !r.mod.unrevealed && !r.mod.desecrated && !r.mod.fractured);
      const goodShare = eligible.filter((r) => r.score >= GOOD_MOD).length / Math.max(1, eligible.length);
      // Strictly more good than weak: at 50/50 it's a coin flip between a crafting base and a bricked item.
      if (goodShare > 0.5) plans.push({ kind: "fracture", steps: [{ key: "fracture", omens: [] }], replaces: [], permanent: true });
    }
    const wp = worst("prefix");
    const ws = worst("suffix");
    // Forgemarks / Bloodmarks: replace the chosen weak mod with a Fractured reveal.
    if (canForgemark(item)) {
      for (const tier of ["normal", "greater", "perfect"] as ForgemarkTier[]) {
        const fk = forgemarkStep(base.itemClass, tier, ilvl);
        if (!fk) continue;
        if (wp) plans.push({ kind: "forgemark_prefix", steps: [{ key: fk, omens: [], on: markOn(wp, "prefix") }, { key: "reforge", omens: [] }], replaces: [wp], permanent: true });
        if (ws) plans.push({ kind: "forgemark_suffix", steps: [{ key: fk, omens: [], on: markOn(ws, "suffix") }, { key: "reforge", omens: [] }], replaces: [ws], permanent: true });
        if (wp && ws) {
          plans.push({
            kind: "forgemark_both",
            steps: [{ key: fk, omens: [], on: markOn(wp, "prefix") }, { key: fk, omens: [], on: markOn(ws, "suffix") }, { key: "reforge", omens: [] }],
            replaces: [wp, ws], permanent: true,
          });
        }
        // Three or more weak mods: mark them all, one Reforge reveals every mark (it can only be done once).
        const allBad = (["prefix", "suffix"] as Side[]).flatMap((side) => badOn(side).map((r) => ({ m: r.mod, side })));
        if (allBad.length >= 3) {
          plans.push({
            kind: "forgemark_all",
            steps: [...allBad.map(({ m, side }): StepItem => ({ key: fk, omens: [], on: markOn(m, side) })), { key: "reforge", omens: [] }],
            replaces: allBad.map((x) => x.m), permanent: true,
          });
        }
      }
    }
    if (canBloodmark(item) && ws) {
      for (const vial of bloodvialsFor(base.itemClass)) {
        const blood: StepItem = { key: `blood:${vial.name}`, omens: [], on: markOn(ws, "suffix") };
        plans.push({ kind: "bloodmark", steps: [blood, { key: "reforge", omens: [] }], replaces: [ws], permanent: true });
        const fk = forgemarkStep(base.itemClass, "greater", ilvl) ?? forgemarkStep(base.itemClass, "normal", ilvl);
        if (wp && fk && canForgemark(item)) {
          plans.push({ kind: "bloodmark_forgemark", steps: [{ key: fk, omens: [], on: markOn(wp, "prefix") }, blood, { key: "reforge", omens: [] }], replaces: [wp, ws], permanent: true });
        }
      }
    }
    // Open slots: Exalt (side omen when both sides are open), Greater Exaltation (two mods), bones.
    const exalts = orbVariants("exalt").filter(usable);
    const hasDesecrated = item.explicits.some((m) => m.desecrated);
    // Both sides open: a plain Exalt (no side omen) is the cheap slam; the ranking weighs it against the omen.
    if (open("prefix") && open("suffix")) {
      for (const v of exalts) {
        plans.push({ kind: "exalt", steps: [{ key: v.key, omens: [] }], replaces: [], permanent: false });
        plans.push({ kind: "exalt_two", steps: [{ key: v.key, omens: [RULES.omens.greaterExaltation] }], replaces: [], permanent: false });
      }
    }
    for (const side of ["prefix", "suffix"] as Side[]) {
      if (!open(side)) continue;
      const omen = open(other(side)) ? [sideOmen("exalt", side)] : [];
      for (const v of exalts) {
        plans.push({ kind: "exalt", steps: [{ key: v.key, omens: omen }], replaces: [], permanent: false });
        if (openCount(side) >= 2) {
          plans.push({ kind: "exalt_two", steps: [{ key: v.key, omens: [...omen, RULES.omens.greaterExaltation] }], replaces: [], permanent: false });
        }
      }
      if (!hasDesecrated) {
        for (const b of boneVariants(base.itemClass)) {
          if (b.maxItemLevel !== undefined && ilvl > b.maxItemLevel) continue;
          if (ilvl < b.minModLevel) continue;
          plans.push({ kind: "bone", steps: [{ key: b.key, omens: [sideOmen("necro", side)] }, { key: "reveal", omens: [] }], replaces: [], permanent: false });
        }
      }
    }
    // Rerolls of a weak mod (all modelled in applyStep): random outcomes, can remove a good mod.
    const chaos = orbVariants("chaos").filter(usable);
    const live = item.explicits.filter((m) => removable(m) && m.modId);
    if (live.length) {
      // Omen of Whittling: Chaos removes the lowest-level mod (ties at random).
      const lvl = (m: ItemMod) => data.modsById.get(m.modId!)?.level ?? 0;
      const minLvl = Math.min(...live.map(lvl));
      const lowest = live.filter((m) => lvl(m) === minLvl);
      const lowBad = lowest.filter((m) => ratings.find((r) => r.mod === m)?.bad);
      if (lowBad.length) {
        // The next Whittling takes the next lowest-level mod: warn when that one is worth keeping.
        const rest = live.filter((m) => !lowest.includes(m));
        const nextLvl = rest.length ? Math.min(...rest.map(lvl)) : null;
        const nextGood = nextLvl === null ? undefined : rest.find((m) => lvl(m) === nextLvl && !ratings.find((r) => r.mod === m)?.bad);
        const whittleNext = lowest.length === 1 && nextGood ? label(nextGood) : undefined;
        for (const v of chaos) plans.push({ kind: "chaos_whittling", steps: [{ key: v.key, omens: [RULES.omens.whittling] }], replaces: lowest.length === 1 ? lowBad : [], permanent: false, whittleNext });
      }
      // Plain Chaos when at least half the removable mods are weak.
      const badLive = live.filter((m) => ratings.find((r) => r.mod === m)?.bad);
      if (badLive.length * 2 >= live.length) for (const v of chaos) plans.push({ kind: "chaos", steps: [{ key: v.key, omens: [] }], replaces: [], permanent: false });
    }
    for (const side of ["prefix", "suffix"] as Side[]) {
      const bad = badOn(side);
      if (!bad.length) continue;
      const onSide = item.explicits.filter((m) => m.side === side && removable(m));
      const only = onSide.length === 1 ? [onSide[0]!] : [];
      // Sinistral/Dextral Erasure + Chaos: removes a random mod of that side, adds a random mod (any side).
      for (const v of chaos) plans.push({ kind: "chaos_erasure", steps: [{ key: v.key, omens: [sideOmen("erasure", side)] }], replaces: only, permanent: false });
      // Side Annulment, then a side Exalt: only when the side is full (else Exalt alone is better).
      if (!open(side)) {
        for (const v of exalts) {
          plans.push({ kind: "annul_exalt", steps: [{ key: "annul", omens: [sideOmen("annul", side)] }, { key: v.key, omens: [sideOmen("exalt", side)] }], replaces: only, permanent: false });
        }
        // Two weak mods on a full side: Greater + side Annulment removes two of that side, then a
        // Greater + side Exalt refills both slots. Exactly two removable mods there makes it certain.
        const badHere = bad.filter((r) => removable(r.mod));
        if (badHere.length >= 2) {
          const both = onSide.length === 2 ? onSide : [];
          for (const v of exalts) {
            plans.push({
              kind: "annul2_exalt2",
              steps: [
                { key: "annul", omens: [sideOmen("annul", side), RULES.omens.greaterAnnulment] },
                { key: v.key, omens: [sideOmen("exalt", side), RULES.omens.greaterExaltation] },
              ],
              replaces: both,
              permanent: false,
            });
          }
        }
      }
      // Omen of Light: Annulment removes only the desecrated mod (deterministic with one), then Exalt that side.
      const desecBad = bad.find((r) => r.mod.desecrated)?.mod;
      if (desecBad && item.explicits.filter((m) => m.desecrated && removable(m)).length === 1) {
        for (const v of exalts) {
          plans.push({ kind: "light_exalt", steps: [{ key: "annul", omens: [RULES.omens.light] }, { key: v.key, omens: [sideOmen("exalt", side)] }], replaces: [desecBad], permanent: false });
        }
      }
    }
    // Perfect Essences: remove a random mod (Crystallisation picks the side), then add a guaranteed mod.
    if (item.explicits.filter((m) => m.crafted).length < craftedAllowance(item)) {
      for (const c of bestCrafts(data, base, item, sc, true)) {
        const full = sides(c.side) >= cap(c.side);
        // Crystallisation is documented for Perfect Essences only; other removing essences go without it.
        const steer = c.item.startsWith("Perfect Essence");
        const omenSides: Array<Side | null> = full ? [steer ? c.side : null] : [null, ...(steer ? (["prefix", "suffix"] as Side[]).filter((s) => badOn(s).length) : [])];
        for (const s of omenSides) {
          plans.push({ kind: "perfect_essence", steps: [{ key: `item:${c.item}`, omens: s ? [sideOmen("crystal", s)] : [] }], replaces: [], permanent: false, group: ladderKey(c.mod) });
        }
      }
    }
  } else {
    // Magic: Regal (side omen picks the new mod's side), Augment an open slot, or an Essence (rare + guaranteed mod).
    for (const v of orbVariants("regal").filter(usable)) {
      plans.push({ kind: "regal", steps: [{ key: v.key, omens: [] }], replaces: [], permanent: false });
      for (const s of ["prefix", "suffix"] as Side[]) plans.push({ kind: "regal", steps: [{ key: v.key, omens: [sideOmen("regal", s)] }], replaces: [], permanent: false });
    }
    if (open("prefix") || open("suffix")) for (const v of orbVariants("aug").filter(usable)) plans.push({ kind: "aug", steps: [{ key: v.key, omens: [] }], replaces: [], permanent: false });
    // A weak mod next to a good one: Annul it (a side omen makes it certain), then Augment the freed slot.
    // A plain Annul removes either mod at random; the ranking weighs its 50% risk against the omen's price.
    if (ratings.some((r) => !r.bad)) {
      const augs = orbVariants("aug").filter(usable);
      for (const side of ["prefix", "suffix"] as Side[]) {
        const w = worst(side);
        if (!w) continue;
        for (const v of augs) plans.push({ kind: "annul_aug", steps: [{ key: "annul", omens: [sideOmen("annul", side)] }, { key: v.key, omens: [] }], replaces: [w], permanent: false });
      }
      if (ratings.some((r) => r.bad && removable(r.mod))) {
        for (const v of augs) plans.push({ kind: "annul_aug", steps: [{ key: "annul", omens: [] }, { key: v.key, omens: [] }], replaces: [], permanent: false, group: "plain" });
      }
    }
    for (const c of bestCrafts(data, base, item, sc, false)) {
      plans.push({ kind: "essence", steps: [{ key: `item:${c.item}`, omens: [] }], replaces: [], permanent: false, group: ladderKey(c.mod) });
    }
  }

  const before = new Set(item.explicits.map((m) => m.modId));
  const wasFractured = new Set(item.explicits.filter((m) => m.fractured).map((m) => m.modId));
  // Mods the user keeps: a result that lost one is worse, whatever else it gained.
  const keptHere = ratings.filter((r) => r.kept).map((r) => r.family!);
  const typesOf = (it: ItemState) => new Set(it.explicits.map((m) => (m.modId ? data.modsById.get(m.modId)?.type : undefined)));
  const cmp = (it: ItemState) => {
    if (!keptHere.length) return sc.item(it);
    const has = typesOf(it);
    return sc.item(it) - KEPT_LOSS * keptHere.filter((f) => !has.has(f)).length;
  };
  const baseCmp = cmp(item);
  const options: Array<ImproveOption & { group: string }> = [];
  for (const p of plans) {
    let better = 0, worse = 0, good = 0, gain = 0, done = 0, tierSum = 0, tierN = 0, bricked = 0;
    const seen = new Map<string, number>();
    const wins = new Map<string, { n: number; stats: ValueStat[] }>();
    for (let i = 0; i < runs; i++) {
      const r = rng(1000 + i);
      let it: ItemState | null = item;
      for (const st of p.steps) {
        if (!it) break;
        it = applyStep(data, base, it, st, target, r);
      }
      if (!it) break; // the simulator refuses this step on this item
      done++;
      const d = cmp(it) - baseCmp;
      gain += d;
      if (d >= 0.2) better++;
      else if (d <= -0.1) worse++;
      let gotGood = false;
      for (const m of it.explicits) {
        if (!m.modId || before.has(m.modId)) continue;
        const def = data.modsById.get(m.modId)!;
        const tier = data.tierOf(def, base);
        if (tier) {
          tierSum += tier;
          tierN++;
        }
        if (sc.def(def).score >= GOOD_MOD) gotGood = true;
        const key = `${displayModText(def.text).split("\n")[0]} (T${tier ?? "?"})`;
        seen.set(key, (seen.get(key) ?? 0) + 1);
      }
      if (gotGood) good++;
      if (p.permanent && it.explicits.some((m) => m.fractured && !wasFractured.has(m.modId) && rate(sc, m, data, keepSet, dropSet).bad)) bricked++;
      if (d >= 0.2) {
        const kept = it.explicits.filter((m) => m.modId && !m.unrevealed && !rate(sc, m).bad);
        const k = kept.map((m) => m.modId).sort().join(",");
        const w = wins.get(k) ?? { n: 0, stats: kept.flatMap((m) => valueStatsOf(data, m)) };
        w.n++;
        wins.set(k, w);
      }
    }
    if (!done) continue;
    const cost = priceOf(p.steps, prices);
    // Revealing can't lose anything (the mod's value was unknown and you pick 1 of 3): "better" is
    // the chance of a good mod, never "worse".
    const reveal = p.kind === "reveal";
    options.push({
      kind: p.kind, steps: p.steps, replaces: p.replaces.map(label),
      pBetter: (reveal ? good : better) / done, pWorse: reveal ? 0 : worse / done, pGood: good / done, meanGain: gain / done,
      expTier: tierN ? tierSum / tierN : null,
      cost: cost.divine, costEstimated: cost.estimated, permanent: p.permanent,
      outcomes: [...seen.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([l, n]) => ({ label: l, share: n / done })),
      successStats: [...wins.values()].sort((a, b) => b.n - a.n)[0]?.stats ?? null,
      group: p.group ?? "",
      ...(p.whittleNext ? { whittleNext: p.whittleNext } : {}),
      ...(p.permanent ? { brickRisk: bricked / done } : {}),
    });
  }

  // Keep the best of each kind (most expected gain per Divine), then rank. A small fixed cost per try
  // stops near-free options with tiny gains from always winning.
  const value = (o: ImproveOption) => (o.meanGain <= 0 ? -1 : o.meanGain / ((o.cost ?? 0) + 0.05));
  const bestByKind = new Map<string, (typeof options)[number]>();
  for (const o of options) {
    const k = `${o.kind}|${o.replaces.join("|")}|${o.group}`;
    const prev = bestByKind.get(k);
    if (!prev || value(o) > value(prev)) bestByKind.set(k, o);
  }
  // An unrevealed mod is revealed first (pinned on top, plain before Echoes), whatever the score says.
  const ranked = [...bestByKind.values()]
    // Never suggest a try that more often makes the item worse than better.
    .filter((o) => o.kind === "reveal" || (o.meanGain > 0.02 && o.pBetter > 0 && o.pBetter >= o.pWorse))
    .sort((a, b) => (a.kind === "reveal" ? (a.group ? 1 : 0) : 2) - (b.kind === "reveal" ? (b.group ? 1 : 0) : 2) || value(b) - value(a))
    .slice(0, top)
    .map(({ group: _group, ...o }): ImproveOption => o);
  const weak = ratings.filter((r) => r.bad).length;
  const missingKey = sc.missingKey(item);
  const notes: ImproveReport["notes"] = [];
  const fr = ratings.filter((r) => r.mod.fractured);
  if (fr.some((r) => !r.bad)) notes.push("fractured_good");
  if (fr.some((r) => r.bad)) notes.push("fractured_bad");
  if (fr.length && item.rarity === "Rare") notes.push("no_marks");
  if (hidden) notes.push("unrevealed");
  // A Reforge can be done once: with open slots, slam them first so the misses can be marked in the same Reforge.
  if ((open("prefix") || open("suffix")) && ranked.some((o) => o.kind.startsWith("forgemark") || o.kind.startsWith("bloodmark"))) notes.push("exalt_before_forgemark");
  const verdict = strong >= 4 && weak <= 1 && !missingKey ? "good" : ranked.length ? "craft" : "none";
  const goodDefs = ratings
    .filter((r) => !r.bad && r.mod.modId && !r.mod.unrevealed)
    .map((r) => ({ def: data.modsById.get(r.mod.modId!)!, score: r.score, label: displayModText(r.mod.lines[0] ?? r.mod.name ?? "").split("\n")[0]! }))
    .filter((g) => g.def);
  // Divine Orb rerolls the numbers of the mods. Fractured mods are left out: unverified whether it moves them.
  const lowRolls: LowRoll[] = hidden
    ? []
    : ratings
        // Mods buyers pay for (high family weight), not weak ones: their numbers move the price.
        .filter((r) => !r.bad && r.weight >= 0.8 && !r.mod.fractured)
        .map((r) => ({ label: r.mod.lines.join(" · "), roll: rollPosition(r.mod.lines) }))
        .filter((x): x is LowRoll => x.roll !== null && x.roll < LOW_ROLL);
  const valueStats = ratings.filter((r) => !r.bad && r.mod.modId && !r.mod.unrevealed).flatMap((r) => valueStatsOf(data, r.mod));
  return { ratings, score, strong, verdict, checkPrice: strong >= 3 && !missingKey, missingKey, valueStats, notes, quality: qualityTip(item, goodDefs), lowRolls, options: verdict === "good" && !hidden ? [] : ranked };
}

/** Divine for the steps; unpriced items count at RULES.unknownItemDivine (reported as estimated). */
function priceOf(steps: StepItem[], prices: PriceSnapshot | null): { divine: number | null; estimated: boolean } {
  if (!prices) return { divine: null, estimated: false };
  const c = costOfSteps(steps, prices);
  if (c.divine !== null) return { divine: c.divine, estimated: false };
  const filled = { ...prices, items: { ...prices.items, ...Object.fromEntries(c.missing.map((n) => [n, { divine: RULES.unknownItemDivine, image: null }])) } };
  return { divine: costOfSteps(steps, filled).divine, estimated: true };
}

/**
 * Guaranteed crafts worth trying: removing ones (Perfect/corrupted essences) on a rare, adding ones
 * (essences: magic -> rare) on a magic item. Per family, the highest tier this item level allows; the
 * four best families whose mod counts as good on this class.
 */
function bestCrafts(data: GameData, base: BaseItem, item: ItemState, sc: Scorer, removing: boolean) {
  const byFamily = new Map<string, ReturnType<GameData["craftsForBase"]>[number]>();
  for (const c of data.craftsForBase(base)) {
    if (c.removes !== removing) continue;
    if (removing && c.kind !== "perfect_essence") continue; // alloys / liquid emotions: steering unverified
    if (!removing && c.kind !== "essence") continue;
    if (sc.def(c.mod).score < 0.6) continue;
    if (!craftOptions(data, base, item, c.item).some((o) => o.mod.id === c.mod.id && o.side === c.side)) continue;
    const k = ladderKey({ ...c.mod, side: c.side });
    const prev = byFamily.get(k);
    if (!prev || c.level > prev.level) byFamily.set(k, c);
  }
  return [...byFamily.values()].sort((a, b) => sc.def(b.mod).score - sc.def(a.mod).score).slice(0, 4);
}

/** Number a trade search uses for a line: the rolled value (avg for "# to #"), ranges in brackets ignored. */
export function rolledValue(line: string): number | null {
  const nums = [...line.replace(/\([^)]*\)/g, "").matchAll(/-?\d+(?:\.\d+)?/g)].map((m) => Number(m[0]));
  if (!nums.length) return null;
  return nums.length === 2 ? (nums[0]! + nums[1]!) / 2 : nums[0]!;
}

/**
 * Trade filters for one mod. Copied mods: 90% of the rolled value (like the Price tab's "close" mode).
 * Simulated mods (no rolled value): the low end of the tier's range.
 */
export function valueStatsOf(data: GameData, m: ItemMod): ValueStat[] {
  if (m.lines.length) {
    return m.lines.map((line) => {
      const v = rolledValue(line);
      return { line, min: v === null ? null : Math.floor(v * 0.9) };
    });
  }
  const def = m.modId ? data.modsById.get(m.modId) : undefined;
  if (!def) return [];
  return modLines(def.text).map((l) => {
    const line = l.replace(/\((-?\d+(?:\.\d+)?)-(-?\d+(?:\.\d+)?)\)/g, (_all, a: string, b: string) => String(Math.min(Number(a), Number(b))));
    const v = rolledValue(line);
    return { line, min: v === null ? null : Math.floor(v) };
  });
}

export interface Worth {
  /** Expected profit of one try, in Divine: pBetter x (price after - price now) - pWorse x price now - cost. */
  ev: number;
  verdict: "worth" | "not_worth";
}

/**
 * Money check for one option, from trade prices (Divine) of the item now and of its likely better
 * result. Conservative: a "worse" outcome counts as losing the item's current value. Null when a
 * price or the cost is unknown.
 */
export function worthOf(o: Pick<ImproveOption, "pBetter" | "pWorse" | "cost">, now: number | null, after: number | null): Worth | null {
  if (now === null || after === null || o.cost === null) return null;
  const ev = o.pBetter * (after - now) - o.pWorse * now - o.cost;
  return { ev, verdict: ev > 0 ? "worth" : "not_worth" };
}
