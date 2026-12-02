import { RULES } from "./rules";
/**
 * Learning from the player's own crafts.
 *
 * Each Ctrl+D after using the advised currency is compared with the item before it. When a mod
 * was added, we know which pool it came from, so we record what rolled (observed) and how likely
 * each mod was (expected). Over many crafts, mods that roll more often than the community weights
 * say get a higher weight, and the advisor, route optimizer and chances follow.
 * The same log tracks spend and sales, so the app shows the player's real profit per craft.
 */
import type { GameData } from "./data";
import type { StepItem } from "./advisor";
import type { ItemState } from "./types";
import type { Target } from "./target";
import { buildPool } from "./pool";
import { addActionForStep } from "./simulate";
import { costOfSteps, type PriceSnapshot } from "./prices";

export interface CraftEvent {
  ts: number;
  baseId: string;
  weightPage: string | null;
  step: string;
  omens: string[];
  /** Mod ids added / removed by the action. */
  added: string[];
  removed: string[];
  /** Probability of each mod in the pool the action drew from (mod id -> p). Empty if unknown. */
  expected: Record<string, number>;
  /** The guide's predicted chance to hit a wanted mod, and whether it did. */
  predicted: number | null;
  hit: boolean;
  /** Cost of the action in Divine at the time, if prices were known. */
  cost: number | null;
}

const ids = (it: ItemState) => it.explicits.map((m) => m.modId).filter((x): x is string => !!x);

/** True when `next` looks like the same item as `prev` after one action. */
export function sameItem(prev: ItemState, next: ItemState): boolean {
  if (!prev.baseId || prev.baseId !== next.baseId || prev.itemLevel !== next.itemLevel) return false;
  const a = ids(prev);
  const b = new Set(ids(next));
  const kept = a.filter((x) => b.has(x)).length;
  return a.length - kept <= 2 && b.size - kept <= 2;
}

/** Builds a craft event from the item before and after following `step`, or null if unrelated. */
export function observeStep(
  data: GameData,
  prev: ItemState,
  next: ItemState,
  step: StepItem,
  target: Target | null,
  predicted: number | null,
  prices: PriceSnapshot | null,
): CraftEvent | null {
  if (!sameItem(prev, next)) return null;
  const before = ids(prev);
  const after = ids(next);
  const added = after.filter((x) => !before.includes(x));
  const removed = before.filter((x) => !after.includes(x));
  if (!added.length && !removed.length) return null;
  const base = data.basesById.get(prev.baseId!);
  if (!base) return null;

  const expected: Record<string, number> = {};
  const action = addActionForStep(step);
  // Only single-add actions without removal before the draw give a clean pool (chaos removes first).
  if (action && added.length === 1 && removed.length === 0 && !step.omens.includes(RULES.omens.greaterExaltation)) {
    const pool = buildPool(data, base, prev, action);
    for (const e of pool.entries) if (!e.excluded && e.probability) expected[e.mod.id] = e.probability;
  }
  const wanted = new Set(target?.mods.map((m) => m.family) ?? []);
  const hit = added.some((id) => {
    const m = data.modsById.get(id);
    return !!m && wanted.has(`${m.domain}|${m.side}|${m.type}`);
  });
  const cost = prices ? costOfSteps([step], prices).divine ?? null : null;
  return { ts: Date.now(), baseId: base.id, weightPage: base.weightPage ?? null, step: step.key, omens: step.omens, added, removed, expected, predicted, hit, cost };
}

export interface Learned {
  /** Weight multiplier per `${weightPage}|${modId}`. */
  adjust: Map<string, number>;
  /** Rolls with a known pool (the evidence behind the multipliers). */
  samples: number;
  /** Predicted vs actual hit rate over steps that had a prediction. */
  predictedHits: number;
  actualHits: number;
  judged: number;
  /** Mods with the largest corrections, for display. */
  top: Array<{ key: string; modId: string; mult: number; seen: number; expected: number }>;
}

/** Prior strength: corrections need several observations before they move far. */
const PRIOR = 3;

export function learnFrom(events: CraftEvent[]): Learned {
  const obs = new Map<string, number>();
  const exp = new Map<string, number>();
  let samples = 0, predictedHits = 0, actualHits = 0, judged = 0;
  for (const e of events) {
    if (e.predicted !== null) {
      judged++;
      predictedHits += e.predicted;
      if (e.hit) actualHits++;
    }
    const keys = Object.keys(e.expected);
    if (!keys.length || !e.weightPage) continue;
    samples++;
    for (const id of keys) exp.set(`${e.weightPage}|${id}`, (exp.get(`${e.weightPage}|${id}`) ?? 0) + e.expected[id]!);
    for (const id of e.added) obs.set(`${e.weightPage}|${id}`, (obs.get(`${e.weightPage}|${id}`) ?? 0) + 1);
  }
  const adjust = new Map<string, number>();
  const top: Learned["top"] = [];
  for (const [key, ex] of exp) {
    const ob = obs.get(key) ?? 0;
    const mult = Math.min(4, Math.max(0.25, (ob + PRIOR * 1) / (ex + PRIOR)));
    if (Math.abs(mult - 1) < 0.02) continue;
    adjust.set(key, mult);
    top.push({ key, modId: key.split("|")[1]!, mult, seen: ob, expected: ex });
  }
  top.sort((a, b) => Math.abs(Math.log(b.mult)) - Math.abs(Math.log(a.mult)));
  return { adjust, samples, predictedHits, actualHits, judged, top: top.slice(0, 8) };
}
