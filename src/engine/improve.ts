/**
 * "Improve this item": no target needed. For an item found on the ground, rate each mod, find the bad
 * ones and simulate what league currency (Forgemarks, Bloodmarks) and open-slot crafts (Exalt, bones) do
 * to it, from the real item. Each option reports the chance the item gets better or worse, the average
 * change in item score and the cost.
 *
 * Item score: sum over mods of weight(family) x tier quality. Weights are a rough "does a buyer want it"
 * guess: families used by the app's recipes for this item class, damage / life / defences / resistances /
 * speed / crit / skill levels count fully; attributes, mana, accuracy half; the rest (life on kill, light
 * radius, stun, flask...) is filler. It is a guide, not a price: the Price check tab gives the market value.
 */
import { GameData, ladderKey } from "./data";
import type { BaseItem, ItemMod, ItemState, ModDef, Side } from "./types";
import type { StepItem } from "./advisor";
import type { Target, TargetMod } from "./target";
import { activeRecipes, recipeToTarget } from "./recipes";
import { applyStep, rng } from "./simulate";
import { costOfSteps, type PriceSnapshot } from "./prices";
import { bloodvialsFor, boneVariants, canBloodmark, canForgemark, forgemarkStep, orbVariants, sideOmen, type ForgemarkTier } from "./rules";
import { displayModText } from "./text";

export interface ModRating {
  mod: ItemMod;
  /** 0..1: weight x tier quality. */
  score: number;
  weight: number;
  bad: boolean;
  /** Why it counts as bad: "filler" (nobody pays for it) or "low_tier". */
  reason: "filler" | "low_tier" | null;
}

export interface ImproveOption {
  /** i18n key under "imp.kind.*". */
  kind: "forgemark_prefix" | "forgemark_suffix" | "forgemark_both" | "bloodmark" | "bloodmark_forgemark" | "exalt" | "bone" | "regal" | "aug";
  steps: StepItem[];
  /** Mods this option replaces (labels). */
  replaces: string[];
  pBetter: number;
  pWorse: number;
  /** Mean change in item score (sum of mod scores). */
  meanGain: number;
  /** Divine per try, null when a price is missing. */
  cost: number | null;
  /** Result is Fractured (permanent) and no further Forgemark/Bloodmark: Forgemark and Bloodmark reveals. */
  permanent: boolean;
  /** Most common new mods, with their share of runs. */
  outcomes: Array<{ label: string; share: number }>;
}

export interface ImproveReport {
  ratings: ModRating[];
  score: number;
  /** "good": several strong mods, check the price before risking it; "craft": options below; "none". */
  verdict: "good" | "craft" | "none" | "not_craftable";
  options: ImproveOption[];
}

const STRONG = /SkillGemLevel|SkillLevel|GemLevel|MovementVelocity|Spirit|AllResist/;
const FILLER = /EnemyDeath|PerTarget|LightRadius|AttributeRequirements|Stun|Flask|Rarity|Glory|Rage|ArmourBreak|Frenzy/;

/** How much a buyer cares about a mod family on this item class (0.15 filler .. 1 wanted). */
export function familyWeight(def: ModDef, valued: Set<string>): number {
  if (def.domain === "conquerors") return 1; // Bloodforged mods are the league's chase mods
  if (valued.has(ladderKey(def))) return 1;
  if (FILLER.test(def.type)) return 0.15;
  if (STRONG.test(def.type)) return 1;
  const t = new Set(def.tags);
  if (["damage", "defences", "resistance", "speed", "critical", "gem"].some((x) => t.has(x))) return 1;
  if (t.has("life")) return 0.9;
  if (["attribute", "mana", "attack", "ailment", "minion", "caster"].some((x) => t.has(x))) return 0.5;
  return def.domain === "desecrated" ? 0.5 : 0.15;
}

/** Families the app's recipes target on bases of this item class. */
function valuedFamilies(data: GameData, itemClass: string): Set<string> {
  const out = new Set<string>();
  for (const r of activeRecipes()) {
    const b = data.findBase(r.base);
    if (!b || b.itemClass !== itemClass) continue;
    for (const m of recipeToTarget(data, r).target?.mods ?? []) out.add(m.family);
  }
  return out;
}

function tierQuality(data: GameData, base: BaseItem, def: ModDef, ilvl: number): number {
  if (def.essenceOnly || def.domain !== "item") return 1;
  const ladder = (data.ladders(base).get(ladderKey(def)) ?? []).filter((m) => m.level <= Math.max(ilvl, def.level));
  const t = data.tierOf(def, base);
  if (!t || !ladder.length) return 0.5;
  const rank = ladder.findIndex((m) => m.id === def.id);
  const pos = rank < 0 ? t - 1 : rank;
  return ((ladder.length - pos) / ladder.length) ** 1.5;
}

function rate(data: GameData, base: BaseItem, item: ItemState, m: ItemMod, valued: Set<string>): ModRating {
  const def = m.modId ? data.modsById.get(m.modId) : undefined;
  if (!def || m.unrevealed) return { mod: m, score: 0.5, weight: 0.5, bad: false, reason: null };
  const weight = familyWeight(def, valued);
  const score = weight * tierQuality(data, base, def, item.itemLevel ?? 0);
  const bad = score < 0.4;
  return { mod: m, score, weight, bad, reason: bad ? (weight < 0.5 ? "filler" : "low_tier") : null };
}

function itemScore(data: GameData, base: BaseItem, item: ItemState, valued: Set<string>): number {
  return item.explicits.reduce((s, m) => s + rate(data, base, item, m, valued).score, 0);
}

const label = (m: ItemMod) => m.lines.join(" · ") || m.name || "?";
const markOn = (m: ItemMod, side: Side) => ({ side, modId: m.modId, label: label(m) });

/**
 * Rates the item's mods and simulates the options. `runs` per option (the overlay uses 200).
 */
export function improveItem(data: GameData, item: ItemState, prices: PriceSnapshot | null, runs = 200): ImproveReport {
  const base = item.baseId ? data.basesById.get(item.baseId) : undefined;
  if (!base || item.corrupted || item.mirrored || item.sanctified || (item.rarity !== "Rare" && item.rarity !== "Magic")) {
    return { ratings: [], score: 0, verdict: "not_craftable", options: [] };
  }
  const valued = valuedFamilies(data, base.itemClass);
  const ratings = item.explicits.map((m) => rate(data, base, item, m, valued));
  const score = ratings.reduce((s, r) => s + r.score, 0);

  // Synthetic target: every family worth having, any tier. The simulated bone reveal keeps the best of it.
  const wanted: TargetMod[] = [];
  for (const [key, ladder] of data.ladders(base)) {
    const top = ladder[0]!;
    if (top.domain === "item" && familyWeight(top, valued) >= 0.5) wanted.push({ family: key, side: top.side, maxTier: ladder.length, required: false, label: top.text });
  }
  const target: Target = { name: "improve", baseId: base.id, itemLevel: item.itemLevel ?? 0, mods: wanted };

  const sides = (side: Side) => item.explicits.filter((m) => m.side === side).length;
  const open = (side: Side) => sides(side) < (item.rarity === "Magic" ? 1 : side === "prefix" ? base.maxPrefixes : base.maxSuffixes);
  const worst = (side: Side) =>
    ratings.filter((r) => r.bad && r.mod.side === side && !r.mod.fractured && !r.mod.unrevealed).sort((a, b) => a.score - b.score)[0]?.mod;

  const plans: Array<{ kind: ImproveOption["kind"]; steps: StepItem[]; replaces: ItemMod[]; permanent: boolean }> = [];
  if (item.rarity === "Rare") {
    const wp = worst("prefix");
    const ws = worst("suffix");
    if (canForgemark(item)) {
      for (const tier of ["normal", "greater", "perfect"] as ForgemarkTier[]) {
        const fk = forgemarkStep(base.itemClass, tier, item.itemLevel ?? 0);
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
      }
    }
    if (canBloodmark(item) && ws) {
      for (const vial of bloodvialsFor(base.itemClass)) {
        const blood: StepItem = { key: `blood:${vial.name}`, omens: [], on: markOn(ws, "suffix") };
        plans.push({ kind: "bloodmark", steps: [blood, { key: "reforge", omens: [] }], replaces: [ws], permanent: true });
        const fk = forgemarkStep(base.itemClass, "greater", item.itemLevel ?? 0) ?? forgemarkStep(base.itemClass, "normal", item.itemLevel ?? 0);
        if (wp && fk && canForgemark(item)) {
          plans.push({ kind: "bloodmark_forgemark", steps: [{ key: fk, omens: [], on: markOn(wp, "prefix") }, blood, { key: "reforge", omens: [] }], replaces: [wp, ws], permanent: true });
        }
      }
    }
    for (const side of ["prefix", "suffix"] as Side[]) {
      if (!open(side)) continue;
      const omen = open(side === "prefix" ? "suffix" : "prefix") ? [sideOmen("exalt", side)] : [];
      for (const v of orbVariants("exalt")) plans.push({ kind: "exalt", steps: [{ key: v.key, omens: omen }], replaces: [], permanent: false });
      if (!item.explicits.some((m) => m.desecrated)) {
        for (const b of boneVariants(base.itemClass)) {
          if (b.maxItemLevel !== undefined && (item.itemLevel ?? 0) > b.maxItemLevel) continue;
          plans.push({ kind: "bone", steps: [{ key: b.key, omens: [sideOmen("necro", side)] }, { key: "reveal", omens: [] }], replaces: [], permanent: false });
        }
      }
    }
  } else {
    for (const v of orbVariants("regal")) plans.push({ kind: "regal", steps: [{ key: v.key, omens: [] }], replaces: [], permanent: false });
    if (open("prefix") || open("suffix")) for (const v of orbVariants("aug")) plans.push({ kind: "aug", steps: [{ key: v.key, omens: [] }], replaces: [], permanent: false });
  }

  const before = new Set(item.explicits.map((m) => m.modId));
  const options: ImproveOption[] = [];
  for (const p of plans) {
    let better = 0, worse = 0, gain = 0, done = 0;
    const seen = new Map<string, number>();
    for (let i = 0; i < runs; i++) {
      const r = rng(1000 + i);
      let it: ItemState | null = item;
      for (const st of p.steps) {
        if (!it) break;
        it = applyStep(data, base, it, st, target, r);
      }
      if (!it) break; // the simulator refuses this step on this item
      done++;
      const d = itemScore(data, base, it, valued) - score;
      gain += d;
      if (d > 0.1) better++;
      else if (d < -0.1) worse++;
      for (const m of it.explicits) {
        if (before.has(m.modId) || !m.modId) continue;
        const def = data.modsById.get(m.modId)!;
        const key = `${displayModText(def.text).split("\n")[0]} (T${data.tierOf(def, base) ?? "?"})`;
        seen.set(key, (seen.get(key) ?? 0) + 1);
      }
    }
    if (!done) continue;
    options.push({
      kind: p.kind, steps: p.steps, replaces: p.replaces.map(label),
      pBetter: better / done, pWorse: worse / done, meanGain: gain / done,
      cost: costOfSteps(p.steps, prices).divine, permanent: p.permanent,
      outcomes: [...seen.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([l, n]) => ({ label: l, share: n / done })),
    });
  }

  // Keep the best of each kind (cheapest per expected gain), then rank by gain per Divine.
  const value = (o: ImproveOption) => (o.meanGain <= 0 ? -1 : o.cost ? o.meanGain / Math.max(o.cost, 0.01) : o.meanGain);
  const bestByKind = new Map<string, ImproveOption>();
  for (const o of options) {
    const k = o.kind + o.replaces.join("|");
    const prev = bestByKind.get(k);
    if (!prev || value(o) > value(prev)) bestByKind.set(k, o);
  }
  const ranked = [...bestByKind.values()].filter((o) => o.meanGain > 0 && o.pBetter > 0).sort((a, b) => value(b) - value(a)).slice(0, 5);
  const strong = ratings.filter((r) => r.score >= 0.7).length;
  const verdict = strong >= 4 ? "good" : ranked.length ? "craft" : "none";
  return { ratings, score, verdict, options: ranked };
}
