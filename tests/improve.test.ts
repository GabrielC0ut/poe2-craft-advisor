import { describe, it, expect, beforeAll } from "vitest";
import { readFileSync } from "node:fs";
import { GameData } from "../src/engine/data";
import { parseItemText } from "../src/engine/parser";
import { improveItem } from "../src/engine/improve";
import type { EngineData } from "../src/engine/types";
import { RareItem, RareWithImplicit, HighDamageRareItem } from "./fixtures/ee2-items";

let data: GameData;
beforeAll(() => {
  data = new GameData(JSON.parse(readFileSync("data/generated/engine-data.json", "utf8")) as EngineData);
});

describe("improve mode (no goal)", () => {
  it("flags filler and low-tier mods on a ground rare and offers fixes", () => {
    const rep = improveItem(data, parseItemText(RareItem, data), null, 60);
    const bad = rep.ratings.filter((r) => r.bad).map((r) => r.mod.lines.join(" "));
    expect(bad.some((l) => /Light Radius/.test(l))).toBe(true); // accuracy + light radius suffix
    expect(bad.some((l) => /Cold Damage/.test(l))).toBe(true); // T8 flat cold
    expect(rep.verdict).toBe("craft");
    expect(rep.options.length).toBeGreaterThan(0);
    for (const o of rep.options) {
      expect(o.meanGain).toBeGreaterThan(0);
      expect(o.pBetter).toBeGreaterThanOrEqual(0);
      expect(o.pBetter + o.pWorse).toBeLessThanOrEqual(1.0001);
      // Forgemark/Bloodmark results are fractured: must be flagged permanent.
      if (o.steps.some((s) => s.key.startsWith("mark:") || s.key.startsWith("blood:"))) expect(o.permanent).toBe(true);
    }
    // The Forgemark option targets the weak mod, never the best one.
    const fm = rep.options.find((o) => o.kind === "forgemark_prefix");
    if (fm) expect(fm.replaces.join(" ")).not.toMatch(/Lightning/);
  });

  it("leaves a strong item alone", () => {
    const rep = improveItem(data, parseItemText(HighDamageRareItem, data), null, 60);
    expect(rep.verdict).toBe("good");
    expect(rep.options).toHaveLength(0);
  });

  it("refuses corrupted items", () => {
    const item = { ...parseItemText(RareWithImplicit, data), corrupted: true };
    expect(improveItem(data, item, null, 20).verdict).toBe("not_craftable");
  });
});
