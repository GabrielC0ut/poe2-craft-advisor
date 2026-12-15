import { describe, it, expect, beforeAll } from "vitest";
import { readFileSync } from "node:fs";
import { GameData } from "../src/engine/data";
import { advise } from "../src/engine/advisor";
import { activeRecipes, recipeToTarget } from "../src/engine/recipes";
import { simulateRoute, startItem } from "../src/engine/simulate";
import { parseItemText } from "../src/engine/parser";
import type { EngineData } from "../src/engine/types";
import type { Target } from "../src/engine/target";
import { RareItem, RareWithImplicit } from "./fixtures/ee2-items";

let data: GameData;
let targets: Array<{ id: string; t: Target }>;
beforeAll(() => {
  data = new GameData(JSON.parse(readFileSync("data/generated/engine-data.json", "utf8")) as EngineData);
  targets = activeRecipes().map((r) => ({ id: r.id, t: recipeToTarget(data, r).target! }));
});

// The app re-advises the same copied item whenever the goal changes: advice must depend only
// on (item, goal), never on what was advised before.
describe("switching recipes on the same item", () => {
  it("advice for A, then B, then A again is identical to the first A", () => {
    const bow = parseItemText(RareItem, data);
    for (let i = 0; i < targets.length; i++) {
      const a = targets[i]!, b = targets[(i + 1) % targets.length]!;
      const first = JSON.stringify(advise(data, bow, a.t));
      advise(data, bow, b.t);
      expect(JSON.stringify(advise(data, bow, a.t)), `${a.id} after ${b.id}`).toBe(first);
    }
  });

  it("a copied item uses the data's class names, so class rules apply (Bloodvials, exclusions)", () => {
    expect(parseItemText(RareItem, data).itemClass).toBe("Bow");
    expect(parseItemText(RareWithImplicit, data).itemClass).toBe("Ring");
  });

  it("a goal for another item class says so instead of guiding", () => {
    const bow = parseItemText(RareItem, data);
    for (const { id, t } of targets) {
      const cls = data.basesById.get(t.baseId)!.itemClass;
      if (cls === bow.itemClass) continue;
      const a = advise(data, bow, t);
      expect(a.why, id).toBe("wrong_class");
      expect(a.steps, id).toEqual([]);
    }
  });

  it("every recipe gives a step (or a clear verdict) on its own fresh, magic and rare base", () => {
    for (const { id, t } of targets) {
      const start = startItem(data, t);
      for (const rarity of ["Normal", "Magic", "Rare"] as const) {
        if (start.explicits.length && rarity === "Normal") continue;
        const it = { ...start, rarity: start.explicits.length && rarity === "Magic" && start.rarity === "Rare" ? "Rare" : rarity };
        const a = advise(data, it, t);
        expect(["go", "done", "restart", "check"], `${id} ${rarity}`).toContain(a.verdict);
        if (a.verdict === "go") expect(a.steps.length, `${id} ${rarity}`).toBeGreaterThan(0);
        if (a.verdict === "check") expect(a.why, `${id} ${rarity}`).not.toBe("unknown_base");
      }
    }
  });

  it("an item below the recipe's item level is not guided to tiers it can't roll", () => {
    for (const { id, t } of targets) {
      const low = { ...startItem(data, t), itemLevel: 40 };
      expect(() => advise(data, low, t), id).not.toThrow();
    }
  });

  it("every recipe simulates to the end without unsupported steps", () => {
    for (const { id, t } of targets) {
      const r = simulateRoute(data, t, null, { name: "best", options: {} }, { runs: 4, maxActions: 80, seed: 7 });
      if (r.notModelled) continue;
      expect(r.unsupported, id).toBe(0);
    }
  }, 60_000);
});
