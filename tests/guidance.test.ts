import { describe, it, expect, beforeAll } from "vitest";
import { readFileSync } from "node:fs";
import { GameData } from "../src/engine/data";
import { advise } from "../src/engine/advisor";
import { parseItemText, resolveAgainstData } from "../src/engine/parser";
import { RECIPES, recipeToTarget } from "../src/engine/recipes";
import type { Target } from "../src/engine/target";
import type { EngineData, ItemState } from "../src/engine/types";
import type { PriceSnapshot } from "../src/engine/prices";

// A Greatsword crafted live on 21 Dec 2026: bought +5 melee, then Augment / Essence / Exalt steps.
let data: GameData;
let target: Target;
beforeAll(() => {
  data = new GameData(JSON.parse(readFileSync("data/generated/engine-data.json", "utf8")) as EngineData);
  target = { ...recipeToTarget(data, RECIPES.find((r) => r.id === "MT-plus5-melee-greatsword")!).target!, basePrice: 22 };
});

// poe.ninja, Conquerors of Wraeclast, 21 Dec 2026 (Divine).
const prices: PriceSnapshot = {
  league: "Test", fetchedAt: new Date().toISOString(), exaltedPerDivine: 301, source: "test",
  items: Object.fromEntries(
    [
      ["Orb of Transmutation", 0.0003], ["Orb of Augmentation", 0.0008], ["Greater Orb of Augmentation", 0.0009],
      ["Perfect Orb of Augmentation", 0.21], ["Regal Orb", 0.0021], ["Orb of Annulment", 0.385],
      ["Omen of Sinistral Annulment", 4.65], ["Omen of Dextral Annulment", 4.88], ["Exalted Orb", 0.0033],
      ["Greater Exalted Orb", 0.024], ["Perfect Exalted Orb", 2.2], ["Omen of Sinistral Exaltation", 0.037],
      ["Omen of Dextral Exaltation", 0.032], ["Omen of Whittling", 3.81], ["Chaos Orb", 0.038],
      ["Greater Essence of Abrasion", 0.012], ["Greater Essence of Seeking", 0.005], ["Greater Essence of Haste", 0.02],
    ].map(([n, d]) => [n, { divine: d as number, image: null }]),
  ),
};

function sword(rarity: "Magic" | "Rare", lines: string[]): ItemState {
  const it = parseItemText(`Item Class: Two Hand Swords\nRarity: ${rarity}\n${rarity === "Rare" ? "Carrion Hunger\n" : ""}Greatsword\n--------\nItem Level: 82\n--------\n${lines.join("\n")}`)!;
  resolveAgainstData(it, data);
  return it;
}
const NO_REGAL = ["Regal Orb", "Greater Regal Orb", "Perfect Regal Orb"];

describe("guidance for single tries", () => {
  it("a magic +5 sword gets the Essence (guaranteed flat physical), not a gamble on the prefix", () => {
    const a = advise(data, sword("Magic", ["+5 to Level of all Melee Skills"]), target, prices);
    expect(a.steps[0]!.key).toBe("item:Greater Essence of Abrasion");
  });

  it("when augmenting, prices the miss and picks the Perfect Augmentation", () => {
    const a = advise(data, sword("Magic", ["+5 to Level of all Melee Skills"]), target, prices, { crafts: false, avoid: NO_REGAL });
    expect(a.steps[0]!.key).toBe("aug_perfect");
    expect(a.oneShot).toBe(true);
    expect(a.missCost).toBeCloseTo(4.65 + 0.385, 2);
    const note = a.notes?.find((n) => n.key === "miss_fix_now");
    expect(note?.vars.side).toBe("prefix");
    expect(note?.vars.omen).toBe("Omen of Sinistral Annulment");
  });

  it("removes a junk prefix with the side omen, never a plain Annulment that can take the bought +5", () => {
    const a = advise(data, sword("Magic", ["Adds 130 to 200 Fire Damage", "+5 to Level of all Melee Skills"]), target, prices, { crafts: false });
    expect(a.steps[0]).toMatchObject({ key: "annul", omens: ["Omen of Sinistral Annulment"] });
    expect(a.notes?.find((n) => n.key === "omen_first")?.vars.mod).toContain("+5 to Level of all Melee Skills");
  });

  it("names the mod Whittling will remove", () => {
    const it = sword("Rare", [
      "Adds 70 to 98 Cold Damage", "Adds 24 to 41 Physical Damage", "71% increased Physical Damage",
      "+5 to Level of all Melee Skills", "Gain 49 Life per enemy killed",
    ]);
    const sideOmens = ["Omen of Sinistral Erasure", "Omen of Dextral Erasure", "Omen of Sinistral Annulment", "Omen of Dextral Annulment"];
    const a = advise(data, it, target, prices, { desecration: false, forgemark: false, bloodmark: false, crafts: false, avoid: sideOmens });
    expect(a.steps[0]!.omens).toContain("Omen of Whittling");
    const lowest = it.explicits.map((m) => ({ m, l: data.modsById.get(m.modId!)!.level })).sort((x, y) => x.l - y.l)[0]!.m;
    expect(a.notes?.find((n) => n.key === "whittle_removes")?.vars.mod).toContain(lowest.lines[0]!);
  });

  it("warns that an Exalt on the last open slot is a single try", () => {
    const it = sword("Rare", ["Adds 24 to 41 Physical Damage", "171% increased Physical Damage", "+5 to Level of all Melee Skills", "Gain 49 Life per enemy killed"]);
    const removal = ["Omen of Whittling", "Omen of Sinistral Erasure", "Omen of Dextral Erasure", "Omen of Sinistral Annulment", "Omen of Dextral Annulment"];
    const a = advise(data, it, target, prices, { desecration: false, forgemark: false, bloodmark: false, crafts: false, avoid: [...removal, "Omen of Greater Exaltation"] });
    expect(a.steps[0]!.omens).toContain("Omen of Dextral Exaltation");
    expect(a.oneShot).toBe(true);
    expect(a.notes?.find((n) => n.key === "last_slot")?.vars).toMatchObject({ side: "suffix", omen: "Omen of Dextral Annulment" });
  });
});

describe("desecrate, then Forgemark a bad reveal", () => {
  it("picks the bone with a Forgemark fallback for the last open prefix", () => {
    // Hybrid %phys/accuracy (T2) + flat physical + +5 melee: one prefix left for pure % physical.
    const it = sword("Rare", ["74% increased Physical Damage", "+159 to Accuracy Rating", "Adds 22 to 50 Physical Damage", "+5 to Level of all Melee Skills"]);
    const hybrid = it.explicits.find((m) => m.modId?.startsWith("LocalIncreasedPhysicalDamagePercent"))!;
    hybrid.modId = "LocalIncreasedPhysicalDamagePercentAndAccuracyRating7";
    it.explicits = it.explicits.filter((m) => !m.modId?.startsWith("LocalIncreasedAccuracy"));
    const p: PriceSnapshot = {
      ...prices,
      items: {
        ...prices.items,
        "Preserved Jawbone": { divine: 0.011, image: null }, "Ancient Jawbone": { divine: 4.9, image: null },
        "Omen of Sinistral Necromancy": { divine: 0.31, image: null }, "Omen of Abyssal Echoes": { divine: 2.38, image: null },
        "Crimson Iron": { divine: 0.004, image: null }, "Sanguine Iron": { divine: 0.78, image: null }, "Sovereign Iron": { divine: 4.35, image: null },
      },
    };
    const suffixWork = ["Omen of Dextral Exaltation", "Omen of Greater Exaltation", "Omen of Dextral Necromancy", "Exalted Orb", "Greater Exalted Orb", "Perfect Exalted Orb"];
    const a = advise(data, it, target, p, { avoid: suffixWork });
    expect(a.why).toBe("desecrate_mark");
    expect(a.steps[0]!.omens).toContain("Omen of Sinistral Necromancy");
    const note = a.notes?.find((n) => n.key === "desecrate_then_mark");
    expect(note?.vars).toMatchObject({ side: "prefix", mark: "Sanguine Iron" });
    expect(Number(note!.vars.odds)).toBeGreaterThan(0);
  });
});
