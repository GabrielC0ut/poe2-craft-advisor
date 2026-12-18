import { craftOptions } from "./advisor";
import { BONE_GRADES, boneGradeOf, bloodmarkStep, bloodvialTag, forgemarkUsable, canBloodmark, canForgemark, canFracture, minModLevelOf, RULES, sideOfOmens } from "./rules";
import { catalystOf } from "./prices";
import { applyFlux, canFlux, isFlux } from "./flux";
/**
 * Route optimizer: simulates crafting a target many times, following the guide's advice
 * under different strategies, and ranks the strategies by cost and luck.
 *
 * Every random outcome is drawn from the same mod pools and community weight estimates
 * the guide uses (docs/CRAFTING_RULES.md); unknown odds use the same assumptions, so
 * results are estimates.
 */
import { advise, type AdviseOptions, type StepItem } from "./advisor";
import { GameData } from "./data";
import { buildPool, type AddAction } from "./pool";
import { costOfSteps, type PriceSnapshot } from "./prices";
import { compareToTarget, type Target } from "./target";
import type { BaseItem, ItemMod, ItemState, ModDef } from "./types";

/** Small seeded RNG (mulberry32) so results are repeatable. */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const minLevelOf = minModLevelOf;

function toItemMod(data: GameData, base: BaseItem, mod: ModDef, flags: Partial<ItemMod> = {}): ItemMod {
  return {
    modId: mod.id, side: mod.side, name: mod.name, tier: data.tierOf(mod, base), tags: mod.tags, lines: [], values: [],
    fractured: false, desecrated: mod.domain === "desecrated", crafted: false, unrevealed: false, ...flags,
  };
}

/** Draws one mod from a pool (weights, equal if unknown); null if nothing can roll. */
function draw(data: GameData, base: BaseItem, item: ItemState, action: AddAction, r: () => number): ModDef | null {
  const pool = buildPool(data, base, item, action);
  if (!pool.check.legal) return null;
  let x = r();
  for (const e of pool.entries) {
    if (e.excluded || e.probability === null) continue;
    x -= e.probability;
    if (x <= 0) return e.mod;
  }
  const last = pool.entries.filter((e) => !e.excluded).at(-1);
  return last?.mod ?? null;
}

function removeRandom(item: ItemState, r: () => number, filter: (m: ItemMod) => boolean): ItemState {
  const cands = item.explicits.filter((m) => !m.fractured && !m.unrevealed && filter(m));
  if (!cands.length) return item;
  const pick = cands[Math.floor(r() * cands.length)]!;
  return { ...item, explicits: item.explicits.filter((m) => m !== pick) };
}

const sideOf = sideOfOmens;

/** The "add a random mod" part of a step (what pool it draws from), or null for other steps. */
/**
 * Desecrated reveal: three options from the desecrated pool on that side; pick like a player: the option
 * that meets a target's tier (best tier first), else one of a wanted family, else the first. Abyssal
 * Echoes rerolls the three once when nothing meets a target. Option weights are unknown: equal draw.
 */
function revealPick(
  data: GameData, base: BaseItem, it: ItemState, side: "prefix" | "suffix", echoes: boolean, target: Target, r: () => number,
  adjust: (a: AddAction) => AddAction,
): ModDef | undefined {
  const wantedFamilies = new Set(target.mods.map((m) => m.family));
  const offer = () => {
    const opts: ModDef[] = [];
    for (let i = 0; i < 3; i++) {
      const m = draw(data, base, it, adjust({ domain: "desecrated", side }), r);
      if (m) opts.push(m);
    }
    return opts;
  };
  const tierOk = (m: ModDef) =>
    target.mods.some((t) => t.family === `${m.domain}|${m.side}|${m.type}` && (data.tierOf(m, base) ?? 99) <= t.maxTier);
  const best = (o: ModDef[]) => o.filter(tierOk).sort((a, b) => (data.tierOf(a, base) ?? 99) - (data.tierOf(b, base) ?? 99))[0];
  let options = offer();
  if (!best(options) && echoes) options = offer();
  return best(options) ?? options.find((m) => wantedFamilies.has(`${m.domain}|${m.side}|${m.type}`)) ?? options[0];
}

export function addActionForStep(step: StepItem): AddAction | null {
  const side = sideOf(step.omens);
  const min = minLevelOf(step.key);
  const a = (x: AddAction): AddAction => (min ? { ...x, minModLevel: min } : x);
  const k = step.key;
  const catalyst = catalystOf(step.omens);
  if (catalyst && k.startsWith("exalt")) return a({ domain: "item", ...(side ? { side } : {}), catalyst });
  if (k.startsWith("transmute") || k.startsWith("aug")) return a({ domain: "item", resultRarity: "Magic" });
  if (k.startsWith("regal") || k.startsWith("exalt")) return a({ domain: "item", ...(side ? { side } : {}) });
  if (k.startsWith("chaos")) return a({ domain: "item" });
  return null;
}

/**
 * Applies one guide step to a simulated item. Returns null for steps the simulator
 * does not model (the run then stops as "unsupported").
 */
export function applyStep(data: GameData, base: BaseItem, item: ItemState, step: StepItem, target: Target, r: () => number): ItemState | null {
  const side = sideOf(step.omens);
  const key = step.key;
  const add = (it: ItemState, action: AddAction): ItemState => {
    const m = draw(data, base, it, action, r);
    return m ? { ...it, explicits: [...it.explicits, toItemMod(data, base, m)] } : it;
  };
  const min = minLevelOf(key);
  const withMin = (a: AddAction): AddAction => (min ? { ...a, minModLevel: min } : a);

  // Orb of Alchemy: normal/magic -> rare with 4 random mods (existing magic mods are rerolled).
  if (key === "alch") {
    let it: ItemState = { ...item, rarity: "Rare", explicits: item.explicits.filter((m) => m.fractured) };
    for (let i = it.explicits.length; i < 4; i++) it = add(it, { domain: "item" });
    return it;
  }
  // Armourer's Scrap etc.: quality only, no mod change.
  if (key === "scrap") return { ...item, quality: 20 };
  if (key.startsWith("transmute")) return add({ ...item, rarity: "Magic" }, withMin({ domain: "item", resultRarity: "Magic" }));
  if (key.startsWith("aug")) return add(item, withMin({ domain: "item", resultRarity: "Magic" }));
  if (key.startsWith("regal")) return add({ ...item, rarity: "Rare" }, withMin({ domain: "item", ...(side ? { side } : {}) }));
  if (key.startsWith("exalt")) {
    const catalyst = catalystOf(step.omens);
    let it = add(item, withMin({ domain: "item", ...(side ? { side } : {}), ...(catalyst ? { catalyst } : {}) }));
    if (step.omens.includes(RULES.omens.greaterExaltation)) it = add(it, withMin({ domain: "item", ...(side ? { side } : {}) }));
    return it;
  }
  if (key === "annul") {
    const keep = step.omens.includes(RULES.omens.light) ? (m: ItemMod) => m.desecrated : (m: ItemMod) => !side || m.side === side;
    const once = removeRandom(item, r, keep);
    // Omen of Greater Annulment: a second removal from the same mods (side or desecrated only).
    return step.omens.includes(RULES.omens.greaterAnnulment) ? removeRandom(once, r, keep) : once;
  }
  if (key.startsWith("chaos")) {
    let it: ItemState;
    if (step.omens.includes(RULES.omens.whittling)) {
      const live = item.explicits.filter((m) => !m.fractured && !m.unrevealed && m.modId);
      if (!live.length) return item;
      const lvl = (m: ItemMod) => data.modsById.get(m.modId!)?.level ?? 0;
      const min = Math.min(...live.map(lvl));
      const lowest = live.filter((m) => lvl(m) === min);
      const pick = lowest[Math.floor(r() * lowest.length)]!;
      it = { ...item, explicits: item.explicits.filter((m) => m !== pick) };
    } else it = removeRandom(item, r, (m) => !side || m.side === side);
    return add(it, withMin({ domain: "item" }));
  }
  if (key.startsWith("item:")) {
    const name = key.slice(5);
    // Some crafts have several outcomes ("+ to Strength, Dexterity or Intelligence", Abyss prefix or
    // suffix): one of the ones that fit is chosen at random.
    const options = craftOptions(data, base, item, name);
    if (!options.length) return null;
    const craft = options[Math.floor(r() * options.length)]!;
    let it = item;
    if (craft.removes) {
      const full = it.explicits.filter((m) => m.side === craft.side).length >= (craft.side === "prefix" ? base.maxPrefixes : base.maxSuffixes);
      const rmSide = full ? craft.side : side;
      it = removeRandom(it, r, (m) => !rmSide || m.side === rmSide);
    } else it = { ...it, rarity: "Rare" };
    const fractured = RULES.fracturedCrafts.includes(craft.mod.id);
    return {
      ...it,
      ...(fractured ? { fracturedItem: true } : {}),
      explicits: [...it.explicits, toItemMod(data, base, craft.mod, { side: craft.side, crafted: true, fractured })],
    };
  }
  if (key.startsWith("bone_")) {
    // Gnawed bones only work up to item level 64; Ancient ones roll mod level 40+ (minLevelOf).
    const grade = BONE_GRADES[boneGradeOf(key)];
    if (grade.maxItemLevel !== undefined && (item.itemLevel ?? 0) > grade.maxItemLevel) return null;
    // Desecrate + reveal: three options from the desecrated pool on that side (with the base's regular
    // mods when RULES.desecratedIncludesBase); pick a wanted one.
    // Abyssal Echoes rerolls the three options once. Option weights are unknown: equal draw.
    // Lands on an open slot; on a full side it replaces a random mod of that side. A Necromancy
    // omen picks the side (on a full item it replaces a mod of that side).
    const count = (sd: string) => item.explicits.filter((m) => m.side === sd).length;
    const open = (sd: "prefix" | "suffix") => count(sd) < (sd === "prefix" ? base.maxPrefixes : base.maxSuffixes);
    const dSide: "prefix" | "suffix" =
      side ?? (open("prefix") && !open("suffix") ? "prefix" : open("suffix") && !open("prefix") ? "suffix" : r() < 0.5 ? "prefix" : "suffix");
    let it = item;
    if (!open(dSide)) it = removeRandom(it, r, (m) => m.side === dSide);
    const chosen = revealPick(data, base, it, dSide, step.omens.includes(RULES.omens.abyssalEchoes), target, r, withMin);
    return chosen ? { ...it, explicits: [...it.explicits, toItemMod(data, base, chosen, { desecrated: true })] } : it;
  }
  if (key === "fracture") {
    // Fracturing Orb: one random revealed, non-desecrated mod becomes Fractured (permanent).
    if (!canFracture(item)) return null;
    const cands = item.explicits.filter((m) => !m.unrevealed && !m.desecrated && !m.fractured);
    if (!cands.length) return null;
    const pick = cands[Math.floor(r() * cands.length)]!;
    return { ...item, fracturedItem: true, explicits: item.explicits.map((m) => (m === pick ? { ...m, fractured: true } : m)) };
  }
  if (isFlux(key)) {
    if (!canFlux(data, item, key)) return null;
    return applyFlux(data, base, item, key, r, (m, from) => toItemMod(data, base, m, { crafted: from.crafted }));
  }
  if (key.startsWith("mark:")) {
    // Forgemark: replaces the chosen mod with an unfinished mod (revealed by "reforge").
    if (!canForgemark(item) || !step.on || !forgemarkUsable(key, base.itemClass, item.itemLevel)) return null;
    const cands = item.explicits.filter((m) => !m.fractured && !m.unrevealed && m.side === step.on!.side);
    const pick = cands.find((m) => m.modId === step.on!.modId) ?? cands[0];
    if (!pick) return null;
    const mark: ItemMod = {
      modId: null, side: pick.side, name: "Forgemark", tier: null, tags: [`forgemark:${min ?? 0}`], lines: [], values: [],
      fractured: false, desecrated: false, crafted: false, unrevealed: true,
    };
    return { ...item, explicits: item.explicits.map((m) => (m === pick ? mark : m)) };
  }
  if (key.startsWith("blood:")) {
    // Bloodmark: replaces the chosen suffix; Reforging turns it into a Bloodforged mod (one per item).
    const vialTag = bloodvialTag(key);
    if (!canBloodmark(item) || !step.on || step.on.side !== "suffix" || !vialTag || !bloodmarkStep(base.itemClass, key.slice(6))) return null;
    const cands = item.explicits.filter((m) => !m.fractured && !m.unrevealed && m.side === "suffix");
    const pick = cands.find((m) => m.modId === step.on!.modId) ?? cands[0];
    if (!pick) return null;
    const mark: ItemMod = {
      modId: null, side: "suffix", name: "Bloodmark", tier: null, tags: ["bloodmark", `vial:${vialTag}`], lines: [], values: [],
      fractured: false, desecrated: false, crafted: false, unrevealed: true,
    };
    return { ...item, explicits: item.explicits.map((m) => (m === pick ? mark : m)) };
  }
  if (key === "reforge") {
    // Reforging Bench: every Forgemark becomes a Fractured mod from the item's pool (its side, its min level).
    let it = item;
    for (const mark of item.explicits.filter((m) => m.tags.includes("bloodmark"))) {
      it = { ...it, explicits: it.explicits.filter((m) => m !== mark) };
      // Only the Bloodforged mods of the Bloodvial used (its tag).
      const tag = mark.tags.find((t) => t.startsWith("vial:"))?.slice(5);
      const m = draw(data, base, it, { domain: "conquerors", side: "suffix", ...(tag ? { lordTag: tag } : {}) }, r);
      if (m) it = { ...it, fracturedItem: true, explicits: [...it.explicits, toItemMod(data, base, m, { fractured: true })] };
    }
    for (const mark of item.explicits.filter((m) => m.tags.some((t) => t.startsWith("forgemark:")))) {
      const lvl = Number(mark.tags.find((t) => t.startsWith("forgemark:"))!.slice(10));
      it = { ...it, explicits: it.explicits.filter((m) => m !== mark) };
      const m = draw(data, base, it, { domain: "item", side: mark.side!, ...(lvl ? { minModLevel: lvl } : {}) }, r);
      if (m) it = { ...it, fracturedItem: true, explicits: [...it.explicits, toItemMod(data, base, m, { fractured: true })] };
    }
    return it;
  }
  if (key === "reveal") {
    // After a bone the reveal is done with it. A desecrated mod that came unrevealed on the item (not a
    // Forgemark/Bloodmark, those reveal at the Reforging Bench) is revealed the same way: three options.
    const hidden = item.explicits.find((m) => m.unrevealed && m.desecrated && !m.tags.some((t) => t.startsWith("forgemark") || t === "bloodmark"));
    if (!hidden || !hidden.side) return item;
    const rest = { ...item, explicits: item.explicits.filter((m) => m !== hidden) };
    const chosen = revealPick(data, base, rest, hidden.side as "prefix" | "suffix", step.omens.includes(RULES.omens.abyssalEchoes), target, r, (a) => a);
    return chosen ? { ...rest, explicits: [...rest.explicits, toItemMod(data, base, chosen, { desecrated: true })] } : item;
  }
  return null;
}

/** Price assumed for an item missing from the price feed (it is listed in the result). */

export interface RouteResult {
  name: string;
  options: AdviseOptions;
  runs: number;
  successRate: number;
  /** Costs in Divine over successful runs. */
  meanCost: number | null;
  /** Everything spent over all runs (failed ones too) divided by finished items, in Divine. */
  costPerItem: number | null;
  p50: number | null;
  p90: number | null;
  meanActions: number;
  /** Most common first steps in order (typical route). */
  typical: StepItem[];
  luck: "deterministic" | "low" | "medium" | "gamble" | "lottery";
  unsupported: number;
  /** True when this kind of craft can't be simulated (e.g. Putrefaction reveals). */
  notModelled?: boolean;
  /** Items whose price was missing (counted at a small estimate, not as free). */
  missingPrices: string[];
}

export const STRATEGIES: Array<{ name: string; options: AdviseOptions }> = [
  { name: "best", options: {} },
  { name: "no_omens", options: { omens: false } },
  { name: "no_essences", options: { crafts: false } },
  { name: "no_desecration", options: { desecration: false } },
  { name: "plain_orbs", options: { orbs: "plain", omens: false } },
  { name: "no_perfect", options: { orbs: "no_perfect" } },
  { name: "budget", options: { noRemoval: true, orbs: "no_perfect" } },
  { name: "fracture", options: { fracture: true } },
];

/** 1.0 league strategies (Forgemarks / Bloodmarks), added when the patch has them. */
/** League strategies: normal Forgemarks only fit items up to item level 64 ("Maximum Item Level"). */
function leagueStrategies(target: Target): Array<{ name: string; options: AdviseOptions }> {
  const lowLevel = target.itemLevel <= 64;
  return [
    { name: "no_league", options: { forgemark: false, bloodmark: false } },
    lowLevel ? { name: "cheap_forgemarks", options: { forgemarkTiers: ["normal"] } } : { name: "greater_forgemarks", options: { forgemarkTiers: ["greater"] } },
  ];
}

const hasBloodforged = (target: Target) => target.mods.some((m) => m.family.startsWith("conquerors|"));

/** Strategies worth comparing for a target (league ones only when the patch and target use them). */
export function strategiesFor(target: Target): Array<{ name: string; options: AdviseOptions }> {
  if (!RULES.forgemark) return STRATEGIES;
  const out = [...STRATEGIES, ...(hasBloodforged(target) ? [] : leagueStrategies(target))];
  // The Bloodmark gamble first (default) or last: which is cheaper depends on what it burns per try.
  if (hasBloodforged(target)) out.push({ name: "blood_last", options: { bloodmarkFirst: false } });
  return out;
}

/** Actions per run: Bloodforged targets restart often (one Bloodmark try per base). */
export function maxActionsFor(target: Target, fallback = 150): number {
  return hasBloodforged(target) ? Math.max(fallback, 400) : fallback;
}

function quantile(sorted: number[], q: number): number | null {
  if (!sorted.length) return null;
  return sorted[Math.min(sorted.length - 1, Math.floor(q * sorted.length))]!;
}

/**
 * Fresh base for a run. Mods marked `start` are already on it (the meta: buy the hardest mod,
 * often fractured); they get the worst acceptable tier, to stay conservative.
 */
export function startItem(data: GameData, target: Target): ItemState {
  const base = data.basesById.get(target.baseId)!;
  const explicits: ItemMod[] = [];
  for (const tm of target.mods) {
    if (!tm.start) continue;
    // Worst acceptable tier (game tier numbers count from the top of the full ladder) that
    // can exist at this item level; if none can, the best tier that can.
    const full = data.ladders(base).get(tm.family) ?? [];
    const fits = full.filter((m) => m.level <= target.itemLevel);
    const ok = fits.filter((m) => (data.tierOf(m, base) ?? 99) <= tm.maxTier);
    const mod = ok.length ? ok[ok.length - 1] : fits[0];
    if (mod) explicits.push(toItemMod(data, base, mod, { fractured: tm.start === "fractured" }));
  }
  const fractured = explicits.some((m) => m.fractured);
  const needsRare = fractured || new Set(explicits.map((m) => m.side)).size < explicits.length;
  return {
    itemClass: base.itemClass, rarity: explicits.length === 0 ? "Normal" : needsRare ? "Rare" : "Magic",
    name: null, baseName: base.name, baseId: base.id, itemLevel: target.itemLevel,
    quality: 20, sockets: 0, corrupted: false, doubleCorrupted: false, sanctified: false, mirrored: false, fracturedItem: fractured,
    unidentified: false, implicits: [], enchants: [], runeLines: [...(target.runeLines ?? [])], explicits, advanced: true, warnings: [],
  };
}

/** Simulates one strategy. `baseCost` (Divine) is paid for every fresh base. */
export function simulateRoute(
  data: GameData,
  target: Target,
  prices: PriceSnapshot | null,
  strategy: { name: string; options: AdviseOptions },
  { runs = 200, maxActions = 150, seed = 1, baseCost = target.basePrice ?? 0 } = {},
): RouteResult {
  const base = data.basesById.get(target.baseId)!;
  const r = rng(seed);
  const costs: number[] = [];
  let actions = 0;
  let unsupported = 0;
  let total = 0;
  const missingPrices = new Set<string>();
  // Putrefaction (six hidden mods, pick 1 of 3 at each reveal) is a gamble the simulator
  // doesn't model: report it as not simulated instead of a misleading 0%.
  if (target.mode === "putrefaction") {
    return { name: strategy.name, options: strategy.options, runs: 0, successRate: 0, meanCost: null, costPerItem: null, p50: null, p90: null, meanActions: 0, typical: [], luck: "gamble", unsupported: runs, missingPrices: [], notModelled: true };
  }
  /** Step cost in Divine; unpriced items count at a small estimate and are reported, never as free. */
  const stepCost = (steps: StepItem[]) => {
    if (!prices) return 0;
    const sc = costOfSteps(steps, prices);
    if (sc.divine !== null) return sc.divine;
    for (const n of sc.missing) missingPrices.add(n);
    const filled = { ...prices, items: { ...prices.items, ...Object.fromEntries(sc.missing.map((n) => [n, { divine: RULES.unknownItemDivine, image: null }])) } };
    return costOfSteps(steps, filled).divine ?? 0;
  };
  const firstSteps = new Map<string, { step: StepItem; count: number; order: number }>();

  for (let run = 0; run < runs; run++) {
    let item = startItem(data, target);
    let spent = baseCost;
    let done = false;
    let order = 0;
    let bestHits = 0;
    let sinceProgress = 0;
    for (let a = 0; a < maxActions; a++) {
      const adv = advise(data, item, target, prices, strategy.options);
      if (adv.verdict === "done") {
        done = true;
        break;
      }
      // Fracture strategy: lock a wanted mod as soon as fracturing is likely to hit one
      // (rare, 4+ mods, at least half of the visible ones wanted). A wrong lock ruins the base.
      if (strategy.options.fracture && canFracture(item)) {
        // Eligible for the fracture draw: revealed normal or crafted mods. Desecrated (bone) and
        // unrevealed mods count toward the 4-mod minimum but are never chosen (reported, §1 of the audit).
        const wantedMods = adv.comparison.progress.filter((p) => p.status === "hit" && p.itemMod && !p.itemMod.desecrated && !p.itemMod.unrevealed).map((p) => p.itemMod!);
        const visible = item.explicits.filter((m) => !m.unrevealed && !m.desecrated);
        if (wantedMods.length && wantedMods.length * 2 >= visible.length) {
          const pick = visible[Math.floor(r() * visible.length)]!;
          spent += stepCost([{ key: "fracture", omens: [] }]);
          actions++;
          if (!wantedMods.includes(pick)) {
            item = startItem(data, target);
            spent += baseCost;
            bestHits = 0;
            sinceProgress = 0;
            continue;
          }
          item = { ...item, fracturedItem: true, explicits: item.explicits.map((m) => (m === pick ? { ...m, fractured: true } : m)) };
          const k = "fracture|";
          const e = firstSteps.get(k);
          if (e) e.count++;
          else firstSteps.set(k, { step: { key: "fracture", omens: [] }, count: 1, order: order++ });
          continue;
        }
      }
      // Real crafters drop a base that stops progressing: no new target mod in 12 actions -> fresh base.
      const hits = adv.comparison.progress.filter((p) => p.status === "hit").length;
      if (hits > bestHits) {
        bestHits = hits;
        sinceProgress = 0;
      } else if (++sinceProgress > 12) {
        item = startItem(data, target);
        spent += baseCost;
        bestHits = 0;
        sinceProgress = 0;
        continue;
      }
      if (adv.verdict !== "go" || !adv.steps.length) {
        // Bricked or stuck: buy a fresh base and start over.
        item = startItem(data, target);
        spent += baseCost;
        continue;
      }
      let next: ItemState | null = item;
      for (const st of adv.steps) {
        if (!next) break;
        next = applyStep(data, base, next, st, target, r);
        const k = `${st.key}|${st.omens.join("+")}`;
        const e = firstSteps.get(k);
        if (e) e.count++;
        else firstSteps.set(k, { step: st, count: 1, order: order });
        order++;
      }
      spent += stepCost(adv.steps);
      actions++;
      if (!next) {
        unsupported++;
        break;
      }
      item = next;
    }
    // The last allowed action may have finished the item: check once more after the loop.
    if (!done && advise(data, item, target, prices, strategy.options).verdict === "done") done = true;
    total += spent;
    if (done) costs.push(spent);
  }
  costs.sort((a, b) => a - b);
  const successRate = costs.length / runs;
  const mean = prices && costs.length ? costs.reduce((s, c) => s + c, 0) / costs.length : null;
  const p50 = prices ? quantile(costs, 0.5) : null;
  const p90 = prices ? quantile(costs, 0.9) : null;
  const spread = p50 && p90 ? p90 / Math.max(p50, 1e-9) : Infinity;
  const luck: RouteResult["luck"] =
    successRate < 0.05 ? "lottery" : successRate < 0.5 || spread >= 3 ? "gamble" : spread >= 1.5 ? "medium" : actions / runs <= 6 ? "deterministic" : "low";
  const typical = [...firstSteps.values()]
    .filter((e) => e.count >= runs * 0.2)
    .sort((a, b) => a.order - b.order || b.count - a.count)
    .slice(0, 8)
    .map((e) => e.step);
  return { name: strategy.name, options: strategy.options, runs, successRate, meanCost: mean, costPerItem: prices && costs.length ? total / costs.length : null, p50, p90, meanActions: actions / runs, typical, luck, unsupported, missingPrices: [...missingPrices] };
}

/** Runs every strategy and ranks them: successful first, then by mean cost. */
export function optimizeRoute(data: GameData, target: Target, prices: PriceSnapshot | null, opts: { runs?: number; baseCost?: number } = {}): RouteResult[] {
  const results = strategiesFor(target).map((s, i) => simulateRoute(data, target, prices, s, { maxActions: maxActionsFor(target), ...opts, seed: 1 + i }));
  return results.sort(compareRoutes);
}

export function compareRoutes(a: RouteResult, b: RouteResult): number {
  if ((a.successRate >= 0.5) !== (b.successRate >= 0.5)) return b.successRate - a.successRate;
  const ac = a.costPerItem ?? Infinity;
  const bc = b.costPerItem ?? Infinity;
  if (ac !== bc) return ac - bc;
  return b.successRate - a.successRate || a.meanActions - b.meanActions;
}

export { compareToTarget };
