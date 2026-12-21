import { bloodvialsFor, boneFor as boneForClass, boneVariants, canBloodmark, canForgemark, canFracture, forgemarkStep, forgemarkTierOf, itemNameOfStep, orbVariants, RULES, sideOfOmens, sideOmen, type ForgemarkTier } from "./rules";
/**
 * Step-by-step guide: from the current item and a target, recommend the next action.
 *
 * Follows the 0.5 meta from docs/reports/*recipes*: hit target mods with side-steered
 * additions, remove unwanted mods with side-targeted removal, use desecration for
 * desecrated targets, and stop when the target is reached. Prices are not used yet,
 * so the choice is by chance of success (cheaper variants preferred when close).
 */
import { GameData, ladderKey } from "./data";
import { buildPool, type AddAction, type PoolResult } from "./pool";
import { itemLevelBlocks, compareToTarget, craftedHybridTier, tierOfItemMod, type ItemVsTarget, type Target, type TargetMod } from "./target";
import type { BaseItem, ItemMod, ItemState, Side } from "./types";
import { costOfSteps, type PriceSnapshot } from "./prices";
import { FLUXES, canFlux, fluxResult, fluxSources, type FluxKey } from "./flux";

/** Prices for the current advise() call; null = rank by chance only. */
let activePrices: PriceSnapshot | null = null;

/** Strategy switches used by the route optimizer to compare different ways of crafting. */
export interface AdviseOptions {
  /** Allow omens (side omens, Whittling, Erasure, Light, Echoes...). Default true. */
  omens?: boolean;
  /** Allow essences, alloys, liquid emotions. Default true. */
  crafts?: boolean;
  /** Allow desecration (bones). Default true. */
  desecration?: boolean;
  /** "plain" = only normal orbs; "no_perfect" = skip Perfect orbs; "any" (default). */
  orbs?: "any" | "plain" | "no_perfect";
  /** Budget mode: no Chaos or Annulment (when the base is stuck, start a fresh one). */
  noRemoval?: boolean;
  /** Simulator only: Fracturing Orb once a rare has 4+ mods and half of them are wanted. */
  fracture?: boolean;
  /** Items the player doesn't have and wants to skip (English names, e.g. "Flesh Catalyst"). */
  avoid?: string[];
  /** Allow Forgemarks (1.0 league crafting). Default true when the patch has them. */
  forgemark?: boolean;
  /** Forgemark tiers allowed (default all): e.g. ["normal"] for only Crimson Iron / Scarlet Hide / Vermilion Gold. */
  forgemarkTiers?: ForgemarkTier[];
  /** Allow marking a bad prefix and a bad suffix together, revealed by one Reforge. Default true. */
  multiMark?: boolean;
  /** Allow Bloodmarks (Bloodvials) for Bloodforged targets. Default true when the patch has them. */
  bloodmark?: boolean;
  /**
   * Bloodmark as soon as the item is Rare with a bad suffix (default true): a wrong Bloodforged mod is
   * permanent, so the gamble is cheapest before anything else is invested. false = let it compete.
   */
  bloodmarkFirst?: boolean;
}
let activeOpts: AdviseOptions = {};

/** Name used for "I don't have this": "20× Flesh Catalyst" -> "Flesh Catalyst". */
export function skipName(name: string): string {
  return name.replace(/^\d+× /, "");
}

function allowed(steps: StepItem[]): boolean {
  for (const s of steps) {
    if (activeOpts.avoid?.length) {
      const names = [itemNameOfStep(s.key), ...s.omens].filter((n): n is string => !!n).map(skipName);
      if (names.some((n) => activeOpts.avoid!.includes(n))) return false;
    }
    if (activeOpts.omens === false && s.omens.length) return false;
    if (activeOpts.crafts === false && s.key.startsWith("item:")) return false;
    if (activeOpts.desecration === false && s.key.startsWith("bone_")) return false;
    if (activeOpts.orbs === "plain" && /_(greater|perfect)$/.test(s.key)) return false;
    if (activeOpts.orbs === "no_perfect" && /_perfect$/.test(s.key)) return false;
    if (activeOpts.noRemoval && (s.key.startsWith("chaos") || s.key === "annul" || s.key.startsWith("mark:"))) return false;
    if (activeOpts.forgemark === false && s.key.startsWith("mark:")) return false;
    if (activeOpts.bloodmark === false && s.key.startsWith("blood:")) return false;
    if (activeOpts.noRemoval && s.key.startsWith("blood:")) return false;
    const markTier = s.key.startsWith("mark:") ? forgemarkTierOf(s.key) : null;
    if (markTier && activeOpts.forgemarkTiers && !activeOpts.forgemarkTiers.includes(markTier)) return false;
    if (activeOpts.orbs === "plain" && markTier && markTier !== "normal") return false;
    if (activeOpts.orbs === "no_perfect" && markTier === "perfect") return false;
  }
  return true;
}

/** Expected cost to hit in Divine (cost per try / chance), or null when not priceable. */
/** Price used for an item missing from the price feed (usually a cheap, rarely traded one). */


function expectedCost(c: { steps: StepItem[]; chance: number; missCost?: number; extraCost?: number }): number | null {
  if (!activePrices || c.chance <= 0) return null;
  const sc = costOfSteps(c.steps, activePrices);
  const miss = (1 - c.chance) * (c.missCost ?? 0) + (c.extraCost ?? 0);
  if (sc.divine !== null) return (sc.divine + miss) / c.chance;
  // Some items unpriced: known part + a small estimate for each missing one.
  const known = costOfSteps(c.steps, { ...activePrices, items: { ...activePrices.items, ...Object.fromEntries(sc.missing.map((n) => [n, { divine: RULES.unknownItemDivine, image: null }])) } }).divine;
  return known === null ? null : (known + miss) / c.chance;
}

/** Lower is better: expected cost when priced, otherwise negative chance. */
function score(c: { steps: StepItem[]; chance: number; missCost?: number; extraCost?: number }): number {
  if (c.chance <= 0) return Infinity;
  const e = expectedCost(c);
  if (e !== null) return e;
  // With prices loaded, an option we can't price ranks after every priced one (it used to win).
  if (activePrices) return 1e9 - c.chance;
  // Unpriced: a Forgemark miss is permanent (Fractured junk), so its chance counts for half.
  return c.steps.some((s) => s.key.startsWith("mark:") || s.key.startsWith("blood:")) ? -c.chance / 2 : -c.chance;
}

export type Verdict = "go" | "done" | "restart" | "check";

export interface StepItem {
  /** Currency or action key (i18n "act.*"). */
  key: string;
  /** Omens to activate first (English item names, as in game). */
  omens: string[];
  /** Forgemark / Bloodmark steps: the mod to replace (its side and display name). */
  on?: { side: Side; modId: string | null; label: string };
}

export interface Advice {
  verdict: Verdict;
  /** i18n key under "why.*" plus optional detail. */
  why: string;
  detail?: string;
  steps: StepItem[];
  /** Target mods this step aims for (labels). */
  aim: string[];
  chance: number | null;
  /** Expected tries (1 / chance). */
  tries: number | null;
  /** True when the chance rests on assumed or placeholder weights. */
  estimated: boolean;
  alternatives: Array<{ steps: StepItem[]; chance: number | null }>;
  comparison: ItemVsTarget;
  /**
   * Single try: a miss fills the slot (Augmentation, last Exalt on a side, Forgemark), so the same step
   * can't simply be repeated. The card shows what a miss costs instead of an "expected cost to hit".
   */
  oneShot?: boolean;
  /** Divine to recover from a miss (side Annulment, a new base...), when priced. */
  missCost?: number;
  /** Extra guidance (i18n key under "note.*"): how to fix a miss, which omen to activate first... */
  notes?: AdviceNote[];
  /**
   * Optional Fracturing Orb before a risky step (one that can remove mods): locks a random
   * mod forever; `chance` = chance the locked mod is one you want. Needs a rare with ≥4 mods
   * and no fractured mod (docs/CRAFTING_RULES.md §2).
   */
  protect?: { chance: number };
}

export interface AdviceNote {
  key: "miss_fix_now" | "last_slot" | "omen_first" | "whittle_removes" | "mark_permanent" | "desecrate_then_mark";
  /** side: "prefix" | "suffix"; cost: Divine as a number string; others are display text. */
  vars: Record<string, string>;
}

// Orb tiers and side omens come from the patch rule set (src/engine/rules.ts).
const EXALT_VARIANTS = orbVariants("exalt");
const CHAOS_VARIANTS = orbVariants("chaos");
const REGAL_VARIANTS = orbVariants("regal");
const AUG_VARIANTS = orbVariants("aug");
const TRANSMUTE_VARIANTS = orbVariants("transmute");

/** Chance that one addition from `pool` lands an acceptable tier of any of `wanted`. */
function hitChance(pool: PoolResult, wanted: TargetMod[]): number {
  if (!pool.check.legal) return 0;
  let p = 0;
  for (const e of pool.entries) {
    if (e.excluded || e.probability === null) continue;
    const key = ladderKey(e.mod);
    if (wanted.some((w) => (w.family === key || w.family.endsWith(`|${e.mod.side}|${e.mod.type}`)) && e.tier <= w.maxTier)) p += e.probability;
  }
  return p;
}

interface Candidate {
  steps: StepItem[];
  chance: number;
  estimated: boolean;
  aim: TargetMod[];
  /** Overrides the advice reason (e.g. "use_essence"). */
  why?: string;
  /** Divine needed to recover when the step misses (e.g. annul a wrong mod that now blocks). */
  missCost?: number;
  /** Divine spent on a later fallback, averaged over tries (desecrate, then Forgemark a bad reveal). */
  extraCost?: number;
  /** Guidance to show with this step. */
  notes?: AdviceNote[];
}

/** Crafted-mod allowance: 1, or 2 with Astrid's Creativity socketed (docs/CRAFTING_RULES.md §1). */
export function craftedAllowance(item: ItemState): number {
  return item.runeLines.some((l) => /additional Crafted Modifier/i.test(l)) ? RULES.limits.craftedWithExtraSocket : RULES.limits.crafted;
}

/**
 * Outcomes a guaranteed craft (by item name) can give this item: its mods whose group the item doesn't
 * already hold (the game never doubles a family) and, for crafts that only add, whose side has room.
 */
export function craftOptions(data: GameData, base: BaseItem, item: ItemState, name: string): ReturnType<GameData["craftsForBase"]> {
  const held = new Set(item.explicits.flatMap((m) => (m.modId ? (data.modsById.get(m.modId)?.groups ?? []) : [])));
  const room = (side: Side) => item.explicits.filter((m) => m.side === side).length < (side === "prefix" ? base.maxPrefixes : base.maxSuffixes);
  return data
    .craftsForBase(base)
    .filter((c) => c.item === name && c.mod.level <= (item.itemLevel ?? 0) && !c.mod.groups.some((g) => held.has(g)) && (c.removes || room(c.side)));
}

/**
 * Essences (magic -> rare + guaranteed mod) and removing crafts (Perfect/corrupted essences,
 * alloys, liquid emotions: remove a random mod, then add a guaranteed one).
 * Chance = chance the guaranteed mod arrives without destroying a mod you want.
 */
function craftCandidates(data: GameData, base: BaseItem, item: ItemState, cmp: ItemVsTarget, wanted: TargetMod[]): Candidate[] {
  const crafted = item.explicits.filter((m) => m.crafted).length;
  if (crafted >= craftedAllowance(item)) return [];
  const ilvl = item.itemLevel ?? 0;
  const bad = new Set([...cmp.unwanted, ...cmp.lowTier]);
  const removable = (side?: Side) => item.explicits.filter((m) => !m.fractured && !m.unrevealed && (!side || m.side === side));
  const best = new Map<string, Candidate & { level: number }>();
  // Target mods that only a craft can give (e.g. Perfect Essence of Battle's +3 attack skills): keep the
  // last crafted slot for them instead of spending it on a mod regular currency can also roll.
  const craftOnly = new Set(data.craftOnlyModsForBase(base).map((m) => ladderKey(m)));
  const reserved = cmp.progress.filter((p) => p.status !== "hit" && craftOnly.has(p.mod.family)).map((p) => p.mod.family);
  const lastSlot = crafted + 1 >= craftedAllowance(item);
  const regularMissing = cmp.progress.some((p) => p.mod.required && p.status !== "hit" && !craftOnly.has(p.mod.family));

  for (const c of data.craftsForBase(base)) {
    if (c.mod.level > ilvl) continue;
    if (lastSlot && reserved.length && !reserved.includes(ladderKey(c.mod))) continue;
    // A removing craft for a craft-only target goes last: later rerolls (Chaos) would remove it again.
    if (c.removes && reserved.includes(ladderKey(c.mod)) && regularMissing) continue;
    const key = ladderKey({ ...c.mod, side: c.side });
    const direct = wanted.find((x) => x.family === key || x.family.endsWith(`|${c.side}|${c.mod.type}`));
    // A crafted hybrid can also carry a wanted stat (Transcendent Alloy: cast speed + extra cold).
    const hybrid = direct ? undefined : wanted.find((x) => craftedHybridTier(data, base, c.mod, x) !== null);
    const w = direct ?? hybrid;
    if (!w) continue;
    const tier = hybrid ? craftedHybridTier(data, base, c.mod, hybrid)! : (data.tierOf(c.mod, base) ?? 1);
    if (tier > w.maxTier) continue;

    // Outcomes of this craft that fit the item; with several ("Strength, Dexterity or Intelligence"),
    // each is equally likely. None fit -> the currency can't be used.
    const outcomes = craftOptions(data, base, item, c.item);
    if (!outcomes.some((o) => o.mod.id === c.mod.id && o.side === c.side)) continue;
    const share = 1 / outcomes.length;
    let cand: Candidate | null = null;
    if (!c.removes) {
      if (item.rarity !== "Magic") continue;
      const onSide = item.explicits.filter((m) => m.side === c.side).length;
      if (onSide >= (c.side === "prefix" ? base.maxPrefixes : base.maxSuffixes)) continue;
      cand = { steps: [{ key: `item:${c.item}`, omens: [] }], chance: share, estimated: false, aim: [w], why: "use_essence" };
    } else {
      if (item.rarity !== "Rare") continue;
      const sideFull = item.explicits.filter((m) => m.side === c.side).length >= (c.side === "prefix" ? base.maxPrefixes : base.maxSuffixes);
      // Crystallisation steers which side loses a mod (essences verified, alloys community-reported).
      const canSteer = c.kind === "perfect_essence" || c.kind === "alloy";
      const options: Array<{ p: number; omens: string[] }> = [];
      const pOf = (list: ItemMod[]) => (list.length ? list.filter((m) => bad.has(m)).length / list.length : 0);
      if (sideFull) options.push({ p: pOf(removable(c.side)), omens: canSteer ? [sideOmen("crystal", c.side)] : [] });
      else {
        options.push({ p: pOf(removable()), omens: [] });
        if (canSteer) for (const s of ["prefix", "suffix"] as Side[]) options.push({ p: pOf(removable(s)), omens: [sideOmen("crystal", s)] });
      }
      const o = options.sort((a, b) => b.p - a.p)[0];
      if (!o || o.p <= 0) continue;
      cand = { steps: [{ key: `item:${c.item}`, omens: o.omens }], chance: o.p * share, estimated: c.kind === "alloy" && o.omens.length > 0, aim: [w], why: "use_essence" };
    }
    // Prefer the cheapest craft that does the job (lowest level), unless a better chance exists.
    // With prices: the lowest expected cost wins. Without: best chance, then the lowest-level craft.
    const prev = best.get(w.family);
    const better = !prev
      ? true
      : activePrices
        ? score(cand) < score(prev)
        : cand.chance > prev.chance || (cand.chance === prev.chance && c.level < prev.level);
    if (better) best.set(w.family, { ...cand, level: c.level });
  }
  return [...best.values()];
}

/** Best variant (normal/Greater/Perfect) of an additive currency. Prefers the cheaper one when within 10%. */
function bestAddVariant(
  data: GameData,
  base: BaseItem,
  item: ItemState,
  variants: { key: string; min: number }[],
  baseAction: AddAction,
  wanted: TargetMod[],
  omens: string[],
  /** Divine to recover from a miss: compared per variant, so a dearer orb that misses less can win. */
  missCost?: number,
): Candidate | null {
  let best: Candidate | null = null;
  for (const v of variants) {
    if ((item.itemLevel ?? 0) < v.min) continue;
    const pool = buildPool(data, base, item, { ...baseAction, ...(v.min ? { minModLevel: v.min } : {}) });
    if (!pool.check.legal) continue;
    const chance = hitChance(pool, wanted);
    const cand: Candidate = { steps: [{ key: v.key, omens }], chance, estimated: !pool.weightsKnown, aim: wanted, ...(missCost !== undefined ? { missCost } : {}) };
    if (!allowed(cand.steps)) continue;
    if (!best) best = cand;
    else if (activePrices && expectedCost(cand) !== null && expectedCost(best) !== null) {
      if (score(cand) < score(best)) best = cand;
    } else if (chance > best.chance * 1.1) best = cand; // no prices: prefer the cheaper orb unless clearly better
  }
  return best;
}

/**
 * Catalysing Exaltation: catalyst quality (rings/amulets; refined catalysts on jewels) makes mods
 * of the catalyst's type more likely on the next Exalt. Stacks with the side omens.
 */
/**
 * Resistance Fluxes: turn an unwanted fire/cold/lightning resistance mod into a missing target resistance
 * (src/engine/flux.ts). 1.0: one random source mod is transformed, so the chance is the share of source
 * mods that are unwanted and land an accepted tier. Converting a wanted resistance counts as a miss.
 */
function fluxCandidates(data: GameData, base: BaseItem, item: ItemState, missing: Record<Side, TargetMod[]>, bad: ItemMod[]): Candidate[] {
  const out: Candidate[] = [];
  for (const key of Object.keys(FLUXES) as FluxKey[]) {
    const want = [...missing.prefix, ...missing.suffix].find((w) => w.family.endsWith(`|${FLUXES[key].to}`) && w.family.startsWith("item|"));
    if (!want || !canFlux(data, item, key)) continue;
    const sources = fluxSources(data, item, key);
    const ok = (m: ItemMod) => {
      if (!bad.includes(m)) return false;
      const res = fluxResult(data, base, m, key);
      const tier = res ? data.tierOf(res, base) : null;
      return tier !== null && tier <= want.maxTier;
    };
    const chance = RULES.fluxTransformsAll
      ? sources.every((m) => bad.includes(m)) && sources.some(ok) ? 1 : 0
      : sources.filter(ok).length / sources.length;
    if (chance > 0) out.push({ steps: [{ key, omens: [] }], chance, estimated: false, aim: [want], why: "flux" });
  }
  return out;
}

function catalystCandidates(data: GameData, base: BaseItem, item: ItemState, cmp: ItemVsTarget, missing: Record<Side, TargetMod[]>): Candidate[] {
  const jewel = RULES.catalysts.refinedClasses.includes(base.itemClass);
  if (!jewel && !RULES.catalysts.ordinaryClasses.includes(base.itemClass)) return [];
  const out: Candidate[] = [];
  for (const side of ["prefix", "suffix"] as Side[]) {
    const open = side === "prefix" ? cmp.openPrefixes : cmp.openSuffixes;
    if (!open || !missing[side].length) continue;
    const wantedTags = new Set(
      missing[side].flatMap((w) => data.ladders(base).get(w.family)?.[0]?.tags ?? []),
    );
    for (const [name, tags] of Object.entries(RULES.catalysts.tags)) {
      if (!tags.some((t) => wantedTags.has(t))) continue;
      const catalyst = `${RULES.catalysts.perUse}× ${jewel ? "Refined " : ""}${name} Catalyst`;
      const c = bestAddVariant(
        data, base, item, EXALT_VARIANTS,
        { domain: "item", side, catalyst: { tags, mult: RULES.catalysts.multiplier } },
        missing[side],
        [RULES.omens.catalysingExaltation, catalyst, sideOmen("exalt", side)],
      );
      // The catalyst multiplier is a creator estimate, not game data: always flag these odds.
      if (c) out.push({ ...c, estimated: true });
    }
  }
  return out;
}

function missingBySide(cmp: ItemVsTarget): Record<Side, TargetMod[]> {
  const out: Record<Side, TargetMod[]> = { prefix: [], suffix: [] };
  for (const p of cmp.progress) {
    if (p.status === "hit") continue;
    if (p.status === "low_tier") continue; // handled by removal first
    if (p.mod.family.startsWith("desecrated|")) continue;
    out[p.mod.side].push(p.mod);
  }
  return out;
}

export function advise(
  data: GameData,
  item: ItemState,
  target: Target,
  prices: PriceSnapshot | null = null,
  opts: AdviseOptions = {},
): Advice {
  activePrices = prices;
  activeOpts = opts;
  try {
    const adv = adviseInner(data, item, target);
    adv.protect = fractureOption(item, adv);
    addGuidance(data, item, adv);
    return adv;
  } finally {
    activePrices = null;
    activeOpts = {};
  }
}

function adviseInner(data: GameData, item: ItemState, target: Target): Advice {
  const base = item.baseId ? data.basesById.get(item.baseId) : undefined;
  const targetBase = data.basesById.get(target.baseId);
  const empty = (verdict: Verdict, why: string, cmp: ItemVsTarget, detail?: string): Advice => ({
    verdict, why, detail, steps: [], aim: [], chance: null, tries: null, estimated: false, alternatives: [], comparison: cmp,
  });
  const blankCmp: ItemVsTarget = {
    progress: target.mods.map((mod) => ({ mod, status: "missing", itemMod: null })), unwanted: [], lowTier: [],
    openPrefixes: 0, openSuffixes: 0, requiredDone: false, allDone: false, blockers: [],
  };
  if (!base || !targetBase) return empty("check", "unknown_base", blankCmp);
  if (base.itemClass !== targetBase.itemClass) return empty("check", "wrong_class", blankCmp, targetBase.itemClass);

  // An unidentified magic/rare shows no mods: any advice would treat it as empty.
  if (item.unidentified && item.rarity !== "Normal") return empty("check", "unidentified", blankCmp);
  if (target.mode === "putrefaction") return putrefactionGuide(data, base, item, target);
  const cmp = compareToTarget(data, base, item, target);
  if (cmp.allDone || (cmp.requiredDone && !hasOpenOptional(cmp))) return empty("done", "done", cmp);
  if (cmp.blockers.length) return empty("restart", cmp.blockers[0]!, cmp);
  if (item.explicits.some((m) => m.unrevealed)) {
    return { ...empty("go", "reveal", cmp), steps: [{ key: "reveal", omens: [] }] };
  }

  const missing = missingBySide(cmp);
  const wantedAll = [...missing.prefix, ...missing.suffix];
  const desecratedMissing = cmp.progress.filter((p) => p.status !== "hit" && p.mod.family.startsWith("desecrated|")).map((p) => p.mod);
  const bad = [...cmp.unwanted, ...cmp.lowTier];
  const candidates: Candidate[] = [];

  // ---- Normal: transmute
  if (item.rarity === "Normal" || (item.explicits.length === 0 && item.rarity !== "Rare")) {
    // Transmutation only works on Normal items; an empty Magic item takes an Augmentation.
    const variants = item.rarity === "Normal" ? TRANSMUTE_VARIANTS : AUG_VARIANTS;
    const c = bestAddVariant(data, base, item, variants, { domain: "item", resultRarity: "Magic" }, wantedAll, []);
    if (c) return finish(c, cmp, "start_magic");
    return empty("check", "no_action", cmp);
  }

  // ---- Magic
  if (item.rarity === "Magic") {
    // A wrong mod only matters on a magic item when it sits on a side we still need and
    // that side can't take another mod; otherwise augment the open side and deal with it later.
    const neededSides = new Set(wantedAll.map((w) => w.side));
    const blocking = bad.filter((m) => !m.fractured && m.side && neededSides.has(m.side));
    const openForWanted = wantedAll.some((w) => !item.explicits.some((m) => m.side === w.side));
    if (blocking.length > 0 && !openForWanted) {
      if (activeOpts.noRemoval) return empty("restart", "remove_bad", cmp); // budget: start a fresh base
      // A fresh magic base (transmute + augment) is often far cheaper than annulling a magic item.
      if (activePrices && !target.mods.some((m) => m.start)) {
        const annulCost = costOfSteps([{ key: "annul", omens: [] }], activePrices).divine;
        const fresh = costOfSteps([{ key: "transmute", omens: [] }, { key: "aug", omens: [] }], activePrices).divine;
        if (annulCost !== null && fresh !== null && annulCost > fresh * 3) return empty("restart", "magic_reroll_cheaper", cmp);
      }
      const free = item.explicits.filter((m) => !m.fractured);
      const pRemove = blocking.length / free.length;
      // A plain Annulment can take the mod you want instead (a bought +5 melee: the whole base).
      const goodHere = free.filter((m) => !blocking.includes(m));
      const bought = cmp.progress.some((p) => p.status === "hit" && p.mod.start && p.itemMod && goodHere.includes(p.itemMod));
      const loss = goodHere.length ? (bought ? (target.basePrice ?? 0.5) : 0.5) : 0;
      const annulCand: Candidate = { steps: [{ key: "annul", omens: [] }], chance: pRemove, estimated: false, aim: [], missCost: loss };
      const removals: Candidate[] = [annulCand];
      // Sinistral/Dextral Annulment: only that side, so a junk mod alone on its side goes for sure.
      for (const side of ["prefix", "suffix"] as Side[]) {
        const onSide = free.filter((m) => m.side === side);
        const badHere = onSide.filter((m) => blocking.includes(m));
        if (!badHere.length || !goodHere.length) continue;
        removals.push({ steps: [{ key: "annul", omens: [sideOmen("annul", side)] }], chance: badHere.length / onSide.length, estimated: false, aim: [] });
      }
      // Essences also turn the magic item rare with a guaranteed mod: compare them too.
      const ess = craftCandidates(data, base, item, cmp, wantedAll);
      return pick([...removals, ...ess], cmp, "remove_bad");
    }
    const sidesOpen: Side[] = [];
    if (!item.explicits.some((m) => m.side === "prefix")) sidesOpen.push("prefix");
    if (!item.explicits.some((m) => m.side === "suffix")) sidesOpen.push("suffix");
    const wantOnOpen = wantedAll.filter((w) => sidesOpen.includes(w.side));
    // A junk mod (a missed Augment or Regal) only has to be removed when the rare would run out of room
    // on that side for the mods still missing; otherwise it just sits in a slot the target doesn't need,
    // and the item can still be Regaled (a missed Augment is not a restart).
    const junkMustGo = (side: Side) =>
      item.explicits.filter((m) => m.side === side).length + 1 + missing[side].length > (side === "prefix" ? base.maxPrefixes : base.maxSuffixes);
    const annulCost = activePrices ? costOfSteps([{ key: "annul", omens: [] }], activePrices).divine : null;
    if (item.explicits.length < 2 && wantOnOpen.length) {
      const side = sidesOpen.length === 1 ? sidesOpen[0]! : null;
      // An Augmentation is a single try: a miss sits in the slot. It is free only when that side keeps a
      // spare slot after the junk; otherwise the sure fix is a side Annulment now, while the junk is the
      // only mod on its side (on the rare it becomes a 1-in-3 removal). A fresh base also works when
      // nothing was bought on this one. A plain Annulment would risk the mod you already have.
      let augMiss: number | undefined;
      if (activePrices) {
        const slack = side ? (side === "prefix" ? base.maxPrefixes : base.maxSuffixes) - (item.explicits.filter((m) => m.side === side).length + 1 + missing[side].length) : -1;
        if (side && slack > 0) augMiss = 0;
        else {
          const bought = target.mods.some((m) => m.start);
          const fixes = [
            side ? costOfSteps([{ key: "annul", omens: [sideOmen("annul", side)] }], activePrices).divine : null,
            bought ? null : costOfSteps([{ key: "transmute", omens: [] }, { key: "aug", omens: [] }], activePrices).divine,
          ].filter((x): x is number => x !== null);
          if (fixes.length) augMiss = Math.min(...fixes);
        }
      }
      const aug = bestAddVariant(data, base, item, AUG_VARIANTS, { domain: "item", resultRarity: "Magic" }, wantOnOpen, [], augMiss);
      if (aug) candidates.push(aug);
    }
    candidates.push(...craftCandidates(data, base, item, cmp, wantedAll));
    // Regal to rare once the magic part is good.
    const regalWanted = wantedAll;
    // Side Coronation omens can no longer be obtained (0.3.0): plain Regal only.
    if (regalWanted.length) {
      const c = bestAddVariant(data, base, { ...item, rarity: "Rare" }, REGAL_VARIANTS, { domain: "item" }, regalWanted, []);
      // A Regal that misses leaves a junk mod that needs removing later, unless both sides have room for it.
      if (c && annulCost !== null) c.missCost = junkMustGo("prefix") || junkMustGo("suffix") ? annulCost : 0;
      if (c) candidates.push(c);
    }
    candidates.push(...fluxCandidates(data, base, item, missing, bad));
    return pick(candidates, cmp, "add_target");
  }

  // ---- Rare: remove first if a needed side is blocked by unwanted mods
  const needsSide = (side: Side) =>
    (missing[side].length > 0 && (side === "prefix" ? cmp.openPrefixes : cmp.openSuffixes) === 0) ||
    cmp.lowTier.some((m) => m.side === side);
  for (const side of ["prefix", "suffix"] as Side[]) {
    if (!needsSide(side)) continue;
    const wantedHere = [...missing.prefix, ...missing.suffix, ...cmp.progress.filter((p) => p.status === "low_tier").map((p) => p.mod)];
    // Mods the player bought on the base must never be put at risk by a random removal.
    const protect = cmp.progress.filter((p) => p.status === "hit" && p.mod.start && p.itemMod).map((p) => p.itemMod!);
    const removal = bestRemoval(data, base, item, bad, side, wantedHere, protect, target.basePrice, hitModValues(data, base, item, cmp));
    if (removal) candidates.push({ ...removal, why: removal.why ?? "remove_bad" });
  }
  const crafts = craftCandidates(data, base, item, cmp, [...wantedAll, ...cmp.progress.filter((p) => p.status === "low_tier").map((p) => p.mod)]);
  // Removal no longer short-circuits: it competes with adding on open slots (cheapest expected cost wins).
  candidates.push(...crafts);

  // ---- Rare: add a missing target on an open side
  // A missed Exalt leaves junk in a slot. That is free while the side keeps room for its required mods;
  // otherwise the fix is a side Annulment that picks 1 of the side's mods at random (n tries on average).
  const junkCost = (side: Side): number => {
    const open = side === "prefix" ? cmp.openPrefixes : cmp.openSuffixes;
    if (!activePrices || open - 1 >= missing[side].filter((w) => w.required).length) return 0;
    const fix = costOfSteps([{ key: "annul", omens: [sideOmen("annul", side)] }], activePrices).divine;
    return fix === null ? 0 : fix * (item.explicits.filter((m) => m.side === side && !m.fractured).length + 1);
  };
  for (const side of ["prefix", "suffix"] as Side[]) {
    const open = side === "prefix" ? cmp.openPrefixes : cmp.openSuffixes;
    if (!open || !missing[side].length) continue;
    const omens = [sideOmen("exalt", side)];
    const c = bestAddVariant(data, base, item, EXALT_VARIANTS, { domain: "item", side }, missing[side], omens, activePrices ? junkCost(side) : undefined);
    if (c) candidates.push(c);
    if (open >= 2) {
      const g = bestAddVariant(data, base, item, EXALT_VARIANTS, { domain: "item", side }, missing[side], [RULES.omens.greaterExaltation, ...omens]);
      if (g) candidates.push({ ...g, chance: 1 - (1 - g.chance) ** 2 });
    }
  }
  if ((cmp.openPrefixes || cmp.openSuffixes) && wantedAll.length) {
    let miss: number | undefined;
    if (activePrices) {
      // Without a side omen the junk lands on either side, in proportion to each side's pool.
      const pool = buildPool(data, base, item, { domain: "item" });
      const share = (s: Side) => pool.entries.filter((e) => !e.excluded && e.mod.side === s).reduce((t, e) => t + (e.probability ?? 0), 0);
      miss = share("prefix") * junkCost("prefix") + share("suffix") * junkCost("suffix");
    }
    const c = bestAddVariant(data, base, item, EXALT_VARIANTS, { domain: "item" }, wantedAll, [], miss);
    if (c) candidates.push(c);
  }
  candidates.push(...catalystCandidates(data, base, item, cmp, missing));
  candidates.push(...fluxCandidates(data, base, item, missing, bad));

  // ---- Bones: Preserved, Gnawed (item level 64 or lower) and Ancient (mod level 40+). Without prices
  // only Preserved: unpriced ranking is by chance alone and would always pick the dearer grade.
  const bones = boneVariants(base.itemClass).filter(
    (b) => (activePrices || b.grade === "preserved") && (b.maxItemLevel === undefined || (item.itemLevel ?? 0) <= b.maxItemLevel),
  );
  const boneSteps = (key: string, side: Side, echoes: boolean): StepItem[] => [
    { key, omens: [sideOmen("necro", side), ...(echoes ? [RULES.omens.abyssalEchoes] : [])] },
    { key: "reveal", omens: [] },
  ];
  const bonePool = (b: (typeof bones)[number], side: Side) =>
    buildPool(data, base, item, { domain: "desecrated", side, ...(b.minModLevel ? { minModLevel: b.minModLevel } : {}) });

  // Desecrated targets: bone + Necromancy (+ Abyssal Echoes).
  if (desecratedMissing.length && !item.explicits.some((m) => m.desecrated)) {
    for (const side of ["prefix", "suffix"] as Side[]) {
      const want = desecratedMissing.filter((w) => w.side === side);
      if (!want.length) continue;
      for (const b of bones) {
        const pool = bonePool(b, side);
        const p1 = hitChance(pool, want);
        if (!pool.check.legal || p1 <= 0) continue;
        // 3 options, rerolled once with Echoes (assumed equal draw).
        candidates.push({ steps: boneSteps(b.key, side, true), chance: 1 - (1 - p1) ** 6, estimated: true, aim: want });
      }
    }
  }

  // Regular targets from a bone: the reveal also offers the base's regular mods (1 of 3 per reveal,
  // Echoes rerolls once). Only on a side with room: on a full side the bone replaces a mod.
  // Only with prices: a bone (+ omens) costs far more than an Exalt.
  if (activePrices && RULES.desecratedIncludesBase && item.rarity === "Rare" && !item.explicits.some((m) => m.desecrated)) {
    for (const side of ["prefix", "suffix"] as Side[]) {
      const want = missing[side];
      if (!want.length || (side === "prefix" ? cmp.openPrefixes : cmp.openSuffixes) <= 0) continue;
      for (const b of bones) {
        const pool = bonePool(b, side);
        const p1 = hitChance(pool, want);
        if (!pool.check.legal || p1 <= 0) continue;
        // A reveal that misses still fills the slot, like a missed Exalt.
        const boneMiss = junkCost(side);
        candidates.push({ steps: boneSteps(b.key, side, false), chance: 1 - (1 - p1) ** 3, estimated: true, aim: want, missCost: boneMiss });
        candidates.push({ steps: boneSteps(b.key, side, true), chance: 1 - (1 - p1) ** 6, estimated: true, aim: want, missCost: boneMiss });
        // Desecrate, then Forgemark a bad reveal: pick the least bad option and mark it at the end, in the same
        // Reforge as any other marks. Two looks at the slot for about the price of a bone plus a mark.
        const fallback = desecrateMarkFallback(data, base, item, side, want);
        if (fallback) {
          const pBone = 1 - (1 - p1) ** 3;
          candidates.push({
            steps: boneSteps(b.key, side, false),
            chance: 1 - (1 - pBone) * (1 - fallback.p),
            estimated: true,
            aim: want,
            why: "desecrate_mark",
            extraCost: (1 - pBone) * fallback.cost,
            missCost: FORGEMARK_MISS_DIVINE,
            notes: [{ key: "desecrate_then_mark", vars: { mark: fallback.name, odds: String(fallback.p), side } }],
          });
        }
      }
    }
  }

  const league = leagueMarkCandidates(data, base, item, cmp, missing, bad);
  const bloodNow = league.filter((c) => c.why === "bloodmark" && c.steps.length === 2);
  if (bloodNow.length && activeOpts.bloodmarkFirst !== false) return pick(bloodNow, cmp, "bloodmark");
  candidates.push(...league);

  if (!candidates.length) {
    if (cmp.requiredDone) return empty("done", "done", cmp);
    return empty("check", "no_action", cmp);
  }
  return pick(candidates, cmp, "add_target");
}

function hasOpenOptional(cmp: ItemVsTarget): boolean {
  return cmp.progress.some((p) => !p.mod.required && p.status !== "hit") && (cmp.openPrefixes > 0 || cmp.openSuffixes > 0);
}

function boneFor(base: BaseItem): string {
  return boneForClass(base.itemClass);
}

/**
 * Fixing a blocked side. Every option is scored by its chance to put a wanted mod on the
 * item, so one-step rerolls (Chaos) and two-step paths (Annul, then Exalt) compare fairly:
 *  - Omen of Light + Annul removes only desecrated mods.
 *  - Omen of Whittling + Chaos removes the lowest-level mod, then adds a random one.
 *  - Sinistral/Dextral Erasure + Chaos removes a random mod on that side, then adds one.
 *  - Sinistral/Dextral Annulment + Annul removes a random mod on that side; then Exalt with a side omen.
 */
/**
 * Divine counted for a Forgemark that reveals a wrong mod: the junk mod is Fractured (permanent), so the
 * base is lost. Without a base price this is a modest default so Forgemarks don't look free.
 * Tested with live prices (Dec 12): pricing the miss as rebuilding the item's progress made the bow and
 * ring routes 2-3× more expensive in the simulator (Forgemarks were dropped), so the small default stays.
 */
const FORGEMARK_MISS_DIVINE = 0.5;

/**
 * Divine to get back each wanted mod already on the item (prices only): a crafted mod costs its craft item,
 * a rolled one a side-omen Exalt divided by its chance (capped). Bought mods are priced separately.
 */
function hitModValues(data: GameData, base: BaseItem, item: ItemState, cmp: ItemVsTarget): Map<ItemMod, number> | undefined {
  if (!activePrices) return undefined;
  const out = new Map<ItemMod, number>();
  for (const p of cmp.progress) {
    if (p.status !== "hit" || p.mod.start || !p.itemMod || p.itemMod.fractured) continue;
    const m = p.itemMod;
    const craft = m.crafted ? data.craftsForBase(base).find((c) => c.mod.id === m.modId) : undefined;
    let v: number | null = null;
    if (craft) v = costOfSteps([{ key: `item:${craft.item}`, omens: [] }], activePrices).divine;
    else {
      const without: ItemState = { ...item, explicits: item.explicits.filter((x) => x !== m) };
      const chance = hitChance(buildPool(data, base, without, { domain: "item", side: p.mod.side }), [p.mod]);
      const step = costOfSteps([{ key: "exalt", omens: [sideOmen("exalt", p.mod.side)] }], activePrices).divine;
      if (step !== null && chance > 0) v = Math.min(step / chance, 20);
    }
    if (v !== null && v > 0) out.set(m, v);
  }
  return out;
}

function bestRemoval(
  data: GameData,
  base: BaseItem,
  item: ItemState,
  bad: ItemMod[],
  side: Side,
  wanted: TargetMod[],
  protect: ItemMod[] = [],
  protectValue?: number,
  /** Divine to get back each wanted mod the item already has (not bought ones: see `protect`). */
  values?: Map<ItemMod, number>,
): Candidate | null {
  const onSide = item.explicits.filter((m) => m.side === side && !m.fractured);
  const badOnSide = bad.filter((m) => m.side === side && !m.fractured);
  if (!badOnSide.length || !onSide.length) return null;

  const without = (m: ItemMod): ItemState => ({ ...item, explicits: item.explicits.filter((x) => x !== m) });
  /** Chance a plain random addition (Chaos re-add) lands a wanted mod after removing `m`. */
  const reAdd = (m: ItemMod, min = 0) => hitChance(buildPool(data, base, without(m), { domain: "item", ...(min ? { minModLevel: min } : {}) }), wanted);
  // Greater/Perfect Chaos re-add at a minimum mod level (better tiers, fewer low rolls).
  const chaosVariants = CHAOS_VARIANTS.filter((v) => (item.itemLevel ?? 0) >= v.min);
  /** Best side-steered Exalt after removing `m` (second step of the Annul path). */
  const exaltAfter = (m: ItemMod) =>
    bestAddVariant(data, base, without(m), EXALT_VARIANTS, { domain: "item", side }, wanted.filter((w) => w.side === side), [sideOmen("exalt", side)]);
  const removalTargets = (pool: ItemMod[]) => pool.map((m) => ({ m, isBad: bad.includes(m) }));

  const options: Candidate[] = [];
  const estimated = !buildPool(data, base, item, { domain: "item" }).weightsKnown;

  // Omen of Light: deterministic removal of the desecrated mod.
  const desecBad = badOnSide.find((m) => m.desecrated);
  if (desecBad) {
    const next = exaltAfter(desecBad);
    options.push({
      steps: [{ key: "annul", omens: [RULES.omens.light] }, ...(next?.steps ?? [])],
      chance: next?.chance ?? 0,
      estimated,
      aim: wanted.filter((w) => w.side === side),
    });
  }

  // Whittling + Chaos: removes the lowest-level mod (ties random), then adds a random mod.
  const levels = item.explicits.filter((m) => !m.fractured && m.modId).map((m) => ({ m, level: data.modsById.get(m.modId!)!.level }));
  if (levels.length) {
    const min = Math.min(...levels.map((l) => l.level));
    const lowest = levels.filter((l) => l.level === min).map((l) => l.m);
    for (const v of chaosVariants) {
      const chance = lowest.reduce((s, m) => s + (bad.includes(m) ? reAdd(m, v.min) : 0), 0) / lowest.length;
      if (chance > 0) options.push({ steps: [{ key: v.key, omens: [RULES.omens.whittling] }], chance, estimated, aim: wanted });
    }
  }

  // Side Erasure + Chaos: removes a random mod on that side, then adds a random mod.
  {
    for (const v of chaosVariants) {
      const chance = removalTargets(onSide).reduce((s, r) => s + (r.isBad ? reAdd(r.m, v.min) : 0), 0) / onSide.length;
      if (chance > 0) options.push({ steps: [{ key: v.key, omens: [sideOmen("erasure", side)] }], chance, estimated, aim: wanted });
    }
  }

  // Plain Chaos / plain Annulment (no omen): cheaper, removal from any side.
  {
    const all = item.explicits.filter((m) => !m.fractured && !m.unrevealed);
    for (const v of chaosVariants) {
      const chaos = all.reduce((acc, m) => acc + (bad.includes(m) ? reAdd(m, v.min) : 0), 0) / Math.max(1, all.length);
      if (chaos > 0) options.push({ steps: [{ key: v.key, omens: [] }], chance: chaos, estimated, aim: wanted });
    }
    let annul = 0;
    let steps: StepItem[] = [];
    for (const m of all) {
      if (!bad.includes(m) || m.side !== side) continue;
      const next = exaltAfter(m);
      annul += (next?.chance ?? 0) / all.length;
      if (next && !steps.length) steps = next.steps;
    }
    if (annul > 0) options.push({ steps: [{ key: "annul", omens: [] }, ...steps], chance: annul, estimated, aim: wanted.filter((w) => w.side === side) });
  }

  // Side Annulment, then side Exaltation (two steps).
  {
    let chance = 0;
    let steps: StepItem[] = [];
    for (const r of removalTargets(onSide)) {
      if (!r.isBad) continue;
      const next = exaltAfter(r.m);
      chance += (next?.chance ?? 0) / onSide.length;
      if (next && !steps.length) steps = next.steps;
    }
    if (chance > 0) {
      options.push({ steps: [{ key: "annul", omens: [sideOmen("annul", side)] }, ...steps], chance, estimated, aim: wanted.filter((w) => w.side === side) });
    }
  }
  // Forgemark (1.0): replaces the chosen bad mod; Reforging turns it into a random Fractured mod of that
  // side (min level by tier). A miss leaves a junk mod that can never be removed: priced as losing the base.
  if (canForgemark(item) && !bloodforgedPending(item, wanted)) {
    const wantHere = wanted.filter((w) => w.side === side);
    for (const tier of ["normal", "greater", "perfect"] as ForgemarkTier[]) {
      const key = forgemarkStep(base.itemClass, tier, item.itemLevel ?? 0);
      const min = RULES.forgemark!.minModLevel[tier];
      if (!key || !wantHere.length) continue;
      let best: { m: ItemMod; p: number } | null = null;
      for (const m of badOnSide) {
        if (m.unrevealed) continue;
        const p = hitChance(buildPool(data, base, without(m), { domain: "item", side, ...(min ? { minModLevel: min } : {}) }), wantHere);
        if (!best || p > best.p) best = { m, p };
      }
      if (!best || best.p <= 0) continue;
      options.push({
        steps: [{ key, omens: [], on: { side, modId: best.m.modId, label: best.m.name ?? best.m.lines[0] ?? "?" } }, { key: "reforge", omens: [] }],
        chance: best.p,
        estimated,
        aim: wantHere,
        why: "forgemark",
        // A miss also makes the wanted mods already on the item worthless (the base is dropped).
        missCost: Math.max(protectValue ?? 0, FORGEMARK_MISS_DIVINE),
      });
    }
  }
  // Which mods the first (removal) step can take away; drop options that could hit a protected mod.
  const lowestMods = (() => {
    const lv = item.explicits.filter((m) => !m.fractured && m.modId).map((m) => ({ m, level: data.modsById.get(m.modId!)!.level }));
    const min = Math.min(...lv.map((l) => l.level));
    return lv.filter((l) => l.level === min).map((l) => l.m);
  })();
  const canRemove = (st: StepItem): ItemMod[] => {
    if (st.on) return []; // Forgemark: the player chooses the mod
    if (st.omens.includes(RULES.omens.light)) return item.explicits.filter((m) => m.desecrated);
    if (st.omens.includes(RULES.omens.whittling)) return lowestMods;
    if (st.omens.some((o) => /Erasure|Annulment/.test(o))) return onSide;
    return item.explicits.filter((m) => !m.fractured && !m.unrevealed);
  };
  // Risking a bought mod is allowed (it is part of the gamble) but priced: losing it costs a new base.
  for (const o of options) {
    const pool = canRemove(o.steps[0]!);
    const p = pool.length ? pool.filter((m) => protect.includes(m)).length / pool.length : 0;
    if (p > 0) o.missCost = (o.missCost ?? 0) + (p / Math.max(1 - o.chance, 0.01)) * (protectValue ?? 0.5);
    // Removing a wanted mod you crafted or rolled also costs: what it takes to get it back.
    const loss = pool.length && values ? pool.reduce((sum, m) => sum + (protect.includes(m) ? 0 : (values.get(m) ?? 0)), 0) / pool.length : 0;
    if (loss > 0) o.missCost = (o.missCost ?? 0) + loss / Math.max(1 - o.chance, 0.01);
  }
  return options.filter((o) => allowed(o.steps)).sort((a, b) => score(a) - score(b))[0] ?? null;
}

function finish(c: Candidate, cmp: ItemVsTarget, why: string): Advice {
  return {
    verdict: "go",
    why: c.why ?? why,
    steps: c.steps,
    aim: c.aim.map((a) => a.label),
    chance: c.chance,
    tries: c.chance > 0 ? 1 / c.chance : null,
    estimated: c.estimated,
    alternatives: [],
    comparison: cmp,
    ...(c.missCost !== undefined && activePrices ? { missCost: c.missCost } : {}),
    ...(c.notes ? { notes: [...c.notes] } : {}),
  };
}

/**
 * Forgemark fallback for a desecrated reveal that missed: the cheapest Forgemark tier and its chance to turn
 * the slot into a wanted mod. None when the item can't take a Forgemark (or they are switched off).
 * Assumes a Forgemark can go on a desecrated mod: the item text says "a modifier of your choice".
 */
function desecrateMarkFallback(data: GameData, base: BaseItem, item: ItemState, side: Side, want: TargetMod[]): { name: string; p: number; cost: number } | null {
  if (!activePrices || !canForgemark(item) || activeOpts.forgemark === false) return null;
  let best: { name: string; p: number; cost: number; score: number } | null = null;
  for (const tier of ["normal", "greater", "perfect"] as ForgemarkTier[]) {
    const key = forgemarkStep(base.itemClass, tier, item.itemLevel ?? 0);
    if (!key || !allowed([{ key, omens: [] }])) continue;
    const min = RULES.forgemark!.minModLevel[tier];
    const p = hitChance(buildPool(data, base, item, { domain: "item", side, ...(min ? { minModLevel: min } : {}) }), want);
    const cost = costOfSteps([{ key, omens: [] }, { key: "reforge", omens: [] }], activePrices).divine;
    if (p <= 0 || cost === null) continue;
    const score = cost / p;
    if (!best || score < best.score) best = { name: key.slice(5), p, cost, score };
  }
  return best && { name: best.name, p: best.p, cost: best.cost };
}

/** Steps that only chase optional mods rank behind required ones unless they are much cheaper. */
const OPTIONAL_ONLY_PENALTY = 3;

function rank(c: Candidate): number {
  const s = score(c);
  const optionalOnly = c.aim.length > 0 && c.aim.every((a) => !a.required);
  return optionalOnly && s > 0 ? s * OPTIONAL_ONLY_PENALTY : s;
}

function pick(cands: Candidate[], cmp: ItemVsTarget, why: string): Advice {
  const sorted = cands.filter((c) => c.chance > 0 && allowed(c.steps)).sort((a, b) => rank(a) - rank(b));
  const best = sorted[0];
  if (!best) {
    return { verdict: "check", why: "no_action", steps: [], aim: [], chance: null, tries: null, estimated: false, alternatives: [], comparison: cmp };
  }
  const adv = finish(best, cmp, why);
  adv.alternatives = sorted.slice(1, 4).map((c) => ({ steps: c.steps, chance: c.chance }));
  return adv;
}

/**
 * Omen of Putrefaction flow (XTheFarmerX bulk method, docs/reports/Video recipes addendum.md):
 * prepare (rare, 20% quality, sockets) → Putrefaction + Preserved bone → reveal 6 mods one by
 * one at the Well of Souls (prefixes first) → keep or dump. The item is corrupted after the
 * bone, so the usual "corrupted = stop" rule does not apply here.
 */
function putrefactionGuide(data: GameData, base: BaseItem, item: ItemState, target: Target): Advice {
  const cmpItem = { ...item, corrupted: false };
  const cmp = compareToTarget(data, base, cmpItem, target);
  const make = (verdict: Verdict, why: string, steps: StepItem[] = [], aim: TargetMod[] = []): Advice => ({
    verdict, why, steps, aim: aim.map((a) => a.label), chance: null, tries: null, estimated: true, alternatives: [], comparison: cmp,
  });
  const unrevealed = item.explicits.filter((m) => m.unrevealed);
  if (!item.corrupted && unrevealed.length === 0) {
    if (item.explicits.some((m) => m.desecrated)) return make("restart", "putrefaction_has_desecrated");
    if (itemLevelBlocks(data, base, item.itemLevel ?? 0, target)) return make("restart", "item_level_too_low");
    if (item.rarity !== "Rare") return make("go", "putrefaction_prepare_rare", [{ key: "alch", omens: [] }]);
    if ((item.quality ?? 0) < 20 && allowed([{ key: "scrap", omens: [] }])) return make("go", "putrefaction_prepare_quality", [{ key: "scrap", omens: [] }]);
    return make("go", "putrefaction_apply", [{ key: boneFor(base), omens: [RULES.omens.putrefaction] }], target.mods);
  }
  if (unrevealed.length > 0) {
    // Reveal prefixes first. Echoes only when the item is still on track (creator's "raw dog" rule).
    const side = unrevealed.some((m) => m.side === "prefix") ? "prefix" : "suffix";
    const wanted = cmp.progress.filter((p) => p.status !== "hit" && p.mod.side === side).map((p) => p.mod);
    const prefixGood = cmp.progress.filter((p) => p.mod.side === "prefix" && p.mod.required).every((p) => p.status === "hit");
    const anyHit = cmp.progress.some((p) => p.status === "hit");
    const useEchoes = wanted.some((w) => w.required) && (side === "prefix" ? anyHit || unrevealed.length >= 6 : prefixGood);
    return make("go", useEchoes ? "putrefaction_reveal_echoes" : "putrefaction_reveal", [{ key: "reveal", omens: useEchoes ? [RULES.omens.abyssalEchoes] : [] }], wanted);
  }
  // Corrupted and fully revealed: nothing more to craft.
  return cmp.requiredDone ? make("done", "putrefaction_done") : make("restart", "putrefaction_dump");
}

const RISKY = new Set(["annul", "chaos"]);

function fractureOption(item: ItemState, adv: Advice): { chance: number } | undefined {
  if (adv.verdict !== "go" || item.rarity !== "Rare") return undefined;
  const risky = adv.steps.some((s) => RISKY.has(s.key) || s.key.startsWith("chaos") || s.key.startsWith("item:Perfect") || s.key.includes("Alloy"));
  if (!risky) return undefined;
  // Mod-count rule is patch dependent (rules.canFracture); only revealed non-desecrated mods can be chosen.
  if (!canFracture(item)) return undefined;
  const eligible = item.explicits.filter((m) => !m.unrevealed && !m.desecrated);
  const hits = adv.comparison.progress.filter((p) => p.status === "hit" && p.itemMod && eligible.includes(p.itemMod)).length;
  if (!hits || !eligible.length) return undefined;
  return { chance: hits / eligible.length };
}

/**
 * Guidance a careful crafter would add to the bare step: what a miss costs and how to fix it, that a
 * side omen must be active before the orb, and which mod Whittling will take.
 */
function addGuidance(data: GameData, item: ItemState, adv: Advice): void {
  const first = adv.steps[0];
  const base = item.baseId ? data.basesById.get(item.baseId) : undefined;
  if (adv.verdict !== "go" || !first || !base) return;
  const notes: AdviceNote[] = [...(adv.notes ?? [])];
  const max = (s: Side) => (s === "prefix" ? base.maxPrefixes : base.maxSuffixes);
  const onSide = (s: Side) => item.explicits.filter((m) => m.side === s);
  const label = (m: ItemMod) => m.lines.join(" / ") || m.name || "?";
  const price = (steps: StepItem[]) => (activePrices ? costOfSteps(steps, activePrices).divine : null);
  const fixCost = (s: Side) => price([{ key: "annul", omens: [sideOmen("annul", s)] }]);
  const wantedHits = adv.comparison.progress.filter((p) => p.status === "hit" && p.itemMod).map((p) => ({ m: p.itemMod!, bought: !!p.mod.start }));

  // Single-try additions.
  if (/^aug/.test(first.key) && item.rarity === "Magic") {
    adv.oneShot = true;
    for (const s of ["prefix", "suffix"] as Side[]) {
      // Only when something worth keeping sits on the other side: else a fresh base is the fix.
      if (onSide(s).length || !wantedHits.length) continue;
      const cost = fixCost(s);
      notes.push({ key: "miss_fix_now", vars: { side: s, omen: sideOmen("annul", s), n: String(max(s)), ...(cost !== null ? { cost: String(cost) } : {}) } });
    }
  }
  if (/^(exalt|bone_)/.test(first.key) && item.rarity === "Rare") {
    const s = sideOfOmens(first.omens);
    const adds = first.omens.includes(RULES.omens.greaterExaltation) ? 2 : 1;
    if (s && onSide(s).length + adds >= max(s)) {
      adv.oneShot = true;
      notes.push({ key: "last_slot", vars: { side: s, omen: sideOmen("annul", s), n: String(max(s)) } });
    }
  }
  if (adv.steps.some((st) => st.key.startsWith("mark:") || st.key.startsWith("blood:"))) {
    adv.oneShot = true;
    notes.push({ key: "mark_permanent", vars: {} });
  }

  // Side omens must be active before the orb, or the orb can hit the other side.
  for (const st of adv.steps) {
    const s = sideOfOmens(st.omens.filter((o) => /Annulment|Erasure/.test(o)));
    if (!s) continue;
    const risk = wantedHits.filter((h) => h.m.side !== s && !h.m.fractured).sort((a, b) => Number(b.bought) - Number(a.bought))[0];
    if (risk) notes.push({ key: "omen_first", vars: { omen: st.omens.find((o) => /Annulment|Erasure/.test(o))!, mod: label(risk.m) } });
    break;
  }

  // Whittling takes the lowest-level mod: name it, so the player can check before clicking.
  if (adv.steps.some((st) => st.omens.includes(RULES.omens.whittling))) {
    const lv = item.explicits.filter((m) => !m.fractured && m.modId).map((m) => ({ m, level: data.modsById.get(m.modId!)?.level ?? 0 }));
    const min = Math.min(...lv.map((l) => l.level));
    const low = lv.filter((l) => l.level === min).map((l) => label(l.m));
    if (low.length) notes.push({ key: "whittle_removes", vars: { mod: low.join(" | ") } });
  }
  if (notes.length) adv.notes = notes;
}

export { tierOfItemMod };

// ---- 1.0 league crafting: Bloodmarks and several marks in one Reforge ---------------------

const isBloodforged = (tm: TargetMod) => tm.family.startsWith("conquerors|");

/**
 * True while a Bloodforged target is still to do and a Bloodmark is still possible: a Reforge of
 * Forgemarks alone would make the item Fractured, and Fractured items can't take a Bloodmark.
 */
function bloodforgedPending(item: ItemState, wanted: TargetMod[]): boolean {
  return canBloodmark(item) && wanted.some(isBloodforged) && activeOpts.bloodmark !== false;
}

/** Best mod to Forgemark on a side and the chance its reveal is wanted (per tier's min level). */
function bestMark(data: GameData, base: BaseItem, item: ItemState, bad: ItemMod[], side: Side, min: number, want: TargetMod[]): { m: ItemMod; p: number } | null {
  let best: { m: ItemMod; p: number } | null = null;
  for (const m of bad) {
    if (m.side !== side || m.fractured || m.unrevealed) continue;
    const rest: ItemState = { ...item, explicits: item.explicits.filter((x) => x !== m) };
    const p = hitChance(buildPool(data, base, rest, { domain: "item", side, ...(min ? { minModLevel: min } : {}) }), want);
    if (!best || p > best.p) best = { m, p };
  }
  return best && best.p > 0 ? best : null;
}

const markOn = (m: ItemMod, side: Side) => ({ side, modId: m.modId, label: m.name ?? m.lines[0] ?? "?" });

/**
 * Bloodforged targets: Bloodmark a bad suffix (Bloodvial), optionally with Forgemarks on bad mods,
 * then one Reforge reveals them all (Fractured). And, without Bloodforged targets, a Forgemark on a bad
 * prefix and a bad suffix together (one Reforge): both must hit, a miss leaves Fractured junk.
 */
function leagueMarkCandidates(
  data: GameData, base: BaseItem, item: ItemState, cmp: ItemVsTarget, missing: Record<Side, TargetMod[]>, bad: ItemMod[],
): Candidate[] {
  const out: Candidate[] = [];
  const wanted = [...missing.prefix, ...missing.suffix];
  const blood = wanted.filter(isBloodforged);
  const normal = { prefix: missing.prefix.filter((w) => !isBloodforged(w)), suffix: missing.suffix.filter((w) => !isBloodforged(w)) };
  const tiers = (["normal", "greater", "perfect"] as ForgemarkTier[]).filter((t) => {
    return !!forgemarkStep(base.itemClass, t, item.itemLevel ?? 0);
  });
  const missCost = FORGEMARK_MISS_DIVINE;

  if (blood.length && canBloodmark(item) && activeOpts.bloodmark !== false) {
    const suffixBad = bad.filter((m) => m.side === "suffix" && !m.fractured && !m.unrevealed);
    // Amulets take two Bloodvials (Rithva, Sevira), each with its own Bloodforged mods.
    for (const vial of bloodvialsFor(base.itemClass))
    for (const target of suffixBad) {
      const key = `blood:${vial.name}`;
      const rest: ItemState = { ...item, explicits: item.explicits.filter((x) => x !== target) };
      const pool = buildPool(data, base, rest, { domain: "conquerors", side: "suffix", lordTag: vial.tag });
      const p = pool.check.legal ? hitChance(pool, blood) : 0;
      if (p <= 0) break;
      const bloodStep: StepItem = { key, omens: [], on: markOn(target, "suffix") };
      out.push({ steps: [bloodStep, { key: "reforge", omens: [] }], chance: p, estimated: false, aim: blood, why: "bloodmark", missCost });
      // The same Reforge can also reveal Forgemarks on the other bad mods (the only chance: no marks after it).
      if (canForgemark(item)) {
        for (const tier of tiers) {
          const fk = forgemarkStep(base.itemClass, tier, item.itemLevel ?? 0)!;
          const min = RULES.forgemark!.minModLevel[tier];
          const extra: StepItem[] = [];
          let chance = p;
          const aim = [...blood];
          for (const side of ["prefix", "suffix"] as Side[]) {
            const others = bad.filter((m) => m !== target);
            const best = bestMark(data, base, rest, others, side, min, normal[side]);
            if (!best) continue;
            extra.push({ key: fk, omens: [], on: markOn(best.m, side) });
            chance *= best.p;
            aim.push(...normal[side]);
          }
          if (extra.length) {
            out.push({ steps: [...extra, bloodStep, { key: "reforge", omens: [] }], chance, estimated: false, aim, why: "bloodmark", missCost });
          }
        }
      }
      break; // one Bloodmark per item: the first bad suffix is as good as another for the reveal
    }
  }

  // Forgemarks on a bad prefix AND a bad suffix, one Reforge (no Bloodforged target pending).
  if (activeOpts.multiMark !== false && canForgemark(item) && !bloodforgedPending(item, wanted) && normal.prefix.length && normal.suffix.length) {
    for (const tier of tiers) {
      const fk = forgemarkStep(base.itemClass, tier, item.itemLevel ?? 0)!;
      const min = RULES.forgemark!.minModLevel[tier];
      const bp = bestMark(data, base, item, bad, "prefix", min, normal.prefix);
      const bs = bp && bestMark(data, base, { ...item, explicits: item.explicits.filter((x) => x !== bp.m) }, bad, "suffix", min, normal.suffix);
      if (!bp || !bs) continue;
      out.push({
        steps: [{ key: fk, omens: [], on: markOn(bp.m, "prefix") }, { key: fk, omens: [], on: markOn(bs.m, "suffix") }, { key: "reforge", omens: [] }],
        chance: bp.p * bs.p, estimated: false, aim: [...normal.prefix, ...normal.suffix], why: "forgemark", missCost,
      });
    }
  }
  void cmp;
  return out.filter((c) => allowed(c.steps));
}
