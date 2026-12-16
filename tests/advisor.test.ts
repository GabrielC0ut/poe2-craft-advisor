import { describe, it, expect, beforeAll } from "vitest";
import { readFileSync } from "node:fs";
import { GameData, ladderKey } from "../src/engine/data";
import { advise, skipName } from "../src/engine/advisor";
import { compareToTarget, familiesForBase, validateTarget, type Target } from "../src/engine/target";
import type { EngineData, ItemMod, ItemState } from "../src/engine/types";

let data: GameData;
beforeAll(() => {
  data = new GameData(JSON.parse(readFileSync("data/generated/engine-data.json", "utf8")) as EngineData);
});

const BASE = "Ancestral Tiara";

function item(rarity: ItemState["rarity"], modIds: string[], extra: Partial<ItemMod> = {}): ItemState {
  const base = data.findBase(BASE)!;
  return {
    itemClass: base.itemClass, rarity, name: null, baseName: BASE, baseId: base.id, itemLevel: 82, quality: 20,
    sockets: 0, corrupted: false, doubleCorrupted: false, sanctified: false, mirrored: false, fracturedItem: false,
    unidentified: false, implicits: [], enchants: [], runeLines: [], advanced: true, warnings: [],
    explicits: modIds.map((id) => {
      const d = data.modsById.get(id)!;
      return { modId: id, side: d.side, name: d.name, tier: data.tierOf(d, base), tags: [], lines: [], values: [], fractured: false, desecrated: false, crafted: false, unrevealed: false, ...extra };
    }),
  };
}

/** Builds a target from mod ids: each wants that family at that mod's tier or better. */
function target(modIds: string[]): Target {
  const base = data.findBase(BASE)!;
  return {
    name: "test", baseId: base.id, itemLevel: 82,
    mods: modIds.map((id) => {
      const d = data.modsById.get(id)!;
      return { family: ladderKey(d), side: d.side, maxTier: data.tierOf(d, base)!, required: true, label: d.text };
    }),
  };
}

// Pick real families for the helmet from the data instead of hard-coding ids.
function topMod(side: "prefix" | "suffix", textIncludes: string): string {
  const base = data.findBase(BASE)!;
  const fam = familiesForBase(data, base, 82).find((f) => f.side === side && f.label.includes(textIncludes))!;
  return fam.tiers[0]!.id;
}

describe("target", () => {
  it("lists families for the builder and validates conflicts", () => {
    const base = data.findBase(BASE)!;
    const fams = familiesForBase(data, base, 82);
    expect(fams.some((f) => f.side === "prefix")).toBe(true);
    const life = topMod("prefix", "maximum Life");
    const t = target([life, life]);
    expect(validateTarget(data, base, t).some((p) => p.startsWith("group_conflict"))).toBe(true);
  });

  it("reports hit, low tier and missing", () => {
    const base = data.findBase(BASE)!;
    const life = topMod("prefix", "maximum Life");
    const fire = topMod("suffix", "Fire Resistance");
    const lowLife = data.ladders(base).get(ladderKey(data.modsById.get(life)!))!.at(-1)!.id;
    const cmp = compareToTarget(data, base, item("Rare", [lowLife]), target([life, fire]));
    expect(cmp.progress.map((p) => p.status)).toEqual(["low_tier", "missing"]);
  });
});

describe("advisor", () => {
  it("says done when every target mod is hit", () => {
    const life = topMod("prefix", "maximum Life");
    const a = advise(data, item("Rare", [life]), target([life]));
    expect(a.verdict).toBe("done");
  });

  it("starts a normal item with a transmutation", () => {
    const life = topMod("prefix", "maximum Life");
    const a = advise(data, item("Normal", []), target([life]));
    expect(a.verdict).toBe("go");
    expect(a.steps[0]!.key).toMatch(/^transmute/);
    expect(a.chance).toBeGreaterThan(0);
  });

  it("steers exalts to the missing side with an omen", () => {
    const life = topMod("prefix", "maximum Life");
    const fire = topMod("suffix", "Fire Resistance");
    const a = advise(data, item("Rare", [life]), target([life, fire]));
    expect(a.verdict).toBe("go");
    expect(a.steps[0]!.key).toMatch(/^exalt/);
    expect(a.steps[0]!.omens.join(" ")).toContain("Dextral");
    expect(a.chance!).toBeGreaterThan(0.02);
  });

  it("removes an unwanted mod when the needed side is full", () => {
    const base = data.findBase(BASE)!;
    const wanted = ["maximum Life", "maximum Mana", "Rarity"].map((t) => topMod("prefix", t));
    const junk = familiesForBase(data, base, 82).filter((f) => f.side === "prefix" && f.label.includes("Accuracy"))[0]!.tiers[0]!.id;
    const a = advise(data, item("Rare", [wanted[0]!, wanted[1]!, junk]), target(wanted), null, { forgemark: false });
    expect(a.why).toBe("remove_bad");
    expect(["annul", "chaos"]).toContain(a.steps[0]!.key);
  });

  it("1.0: Essence of the Breach lands as a Fractured mod (0.5.5: a plain crafted mod)", () => {
    const ring = data.findBase("Gold Ring")!;
    const t = { ...target([]), baseId: ring.id };
    const rare: ItemState = { ...item("Rare", []), itemClass: ring.itemClass, baseId: ring.id, baseName: ring.name };
    const step = { key: "item:Essence of the Breach", omens: [] };
    const out = applyStep(data, ring, rare, step, t, rng(1))!;
    const breach = out.explicits.find((m) => m.modId === "EssenceBreach")!;
    expect(breach.fractured).toBe(true);
    expect(breach.crafted).toBe(true);
    setRules(P055);
    try {
      expect(applyStep(data, ring, rare, step, t, rng(1))!.explicits.find((m) => m.modId === "EssenceBreach")!.fractured).toBe(false);
    } finally {
      setRules(P100);
    }
  });

  it("1.0: the wand and caster ring recipes are live again and match 1.0 mods", () => {
    const live = liveRecipes().map((r) => r.id);
    for (const id of ["CW-wand-crit-cast", "BT-plus-levels-wand", "MB-caster-ring"]) {
      expect(live, id).toContain(id);
      const { target: rt, unmatched } = recipeToTarget(data, RECIPES.find((r) => r.id === id)!);
      expect(unmatched, id).toEqual([]);
      expect(rt, id).toBeTruthy();
    }
    const bt = recipeToTarget(data, RECIPES.find((r) => r.id === "BT-plus-levels-wand")!).target!;
    expect(bt.mods.find((m) => m.start === "bought")!.side).toBe("prefix");
  });

  it("1.0: a Flux turns the unwanted fire resistance into the missing cold resistance, same tier", () => {
    const base = data.findBase(BASE)!;
    const life = topMod("prefix", "maximum Life");
    const fire = data.modsById.get("FireResist8")!.id;
    const cold = data.modsById.get("ColdResist8")!.id;
    const light = data.modsById.get("LightningResist8")!.id;
    const t = target([life, cold, light]);
    const it = item("Rare", [life, fire, light]);
    const a = advise(data, it, t);
    const all = [a.steps, ...a.alternatives.map((x) => x.steps)];
    const flux = all.find((st) => st[0]?.key === "flux_cold");
    expect(flux).toBeTruthy();
    // One random source of fire + lightning: half the time it hits the junk fire res.
    const c = a.steps[0]!.key === "flux_cold" ? a.chance : a.alternatives.find((x) => x.steps[0]!.key === "flux_cold")!.chance;
    expect(c).toBeCloseTo(0.5, 5);
    let hit = 0;
    for (let i = 0; i < 40; i++) {
      const out = applyStep(data, base, it, { key: "flux_cold", omens: [] }, t, rng(i))!;
      expect(out.explicits.filter((m) => m.modId === cold)).toHaveLength(1);
      if (out.explicits.some((m) => m.modId === light)) hit++;
    }
    expect(hit).toBeGreaterThan(5);
    expect(hit).toBeLessThan(35);
    // Before 1.0 a flux transformed every matching mod.
    setRules(P055);
    try {
      const out = applyStep(data, base, it, { key: "flux_cold", omens: [] }, t, rng(1))!;
      expect(out.explicits.filter((m) => m.modId === cold)).toHaveLength(2);
    } finally {
      setRules(P100);
    }
  });

  it("1.0: Forgemarks the chosen junk mod, then Reforges it into a fractured mod of that side", () => {
    const base = data.findBase(BASE)!;
    const wanted = ["maximum Life", "maximum Mana", "Rarity"].map((t) => topMod("prefix", t));
    const junk = familiesForBase(data, base, 82).filter((f) => f.side === "prefix" && f.label.includes("Accuracy"))[0]!.tiers[0]!.id;
    const it = item("Rare", [wanted[0]!, wanted[1]!, junk]);
    const a = advise(data, it, target(wanted));
    expect(a.why).toBe("forgemark");
    expect(a.steps[0]!.key).toMatch(/^mark:/);
    expect(a.steps[0]!.on?.modId).toBe(junk);
    expect(a.steps[1]!.key).toBe("reforge");
    // Simulate: the junk mod is gone, a fractured prefix took its place, the wanted mods stay.
    const r = rng(7);
    let s = applyStep(data, base, it, a.steps[0]!, target(wanted), r)!;
    expect(s.explicits.some((m) => m.unrevealed && m.side === "prefix")).toBe(true);
    s = applyStep(data, base, s, a.steps[1]!, target(wanted), r)!;
    expect(s.explicits.some((m) => m.modId === junk && !m.fractured)).toBe(false);
    expect(s.explicits.filter((m) => m.fractured && m.side === "prefix")).toHaveLength(1);
    expect(s.explicits.filter((m) => m.modId === wanted[0] || m.modId === wanted[1])).toHaveLength(2);
    // No second Forgemark once the item has a fractured mod; none under 0.5.5 rules.
    expect(advise(data, s, target(wanted)).steps.some((x) => x.key.startsWith("mark:"))).toBe(false);
  });

  it("replaces a low-tier target mod with a path whose chance is the real chance to hit", () => {
    const base = data.findBase(BASE)!;
    const life = topMod("prefix", "maximum Life");
    const light = topMod("suffix", "Lightning Resistance");
    const lowLight = data.ladders(base).get(ladderKey(data.modsById.get(light)!))!.at(-1)!.id;
    const a = advise(data, item("Rare", [life, lowLight]), target([life, light]));
    expect(a.why).toBe("remove_bad");
    expect(a.chance!).toBeGreaterThan(0);
    expect(a.chance!).toBeLessThan(1);
  });

  it("refuses corrupted items", () => {
    const life = topMod("prefix", "maximum Life");
    const it2 = item("Rare", []);
    it2.corrupted = true;
    expect(advise(data, it2, target([life])).verdict).toBe("restart");
  });
});

describe("essences and alloys", () => {
  it("lists guaranteed crafts for a base", () => {
    const crafts = data.craftsForBase(data.findBase("Gold Ring")!);
    expect(crafts.some((c) => c.item === "Essence of the Breach" && c.side === "prefix")).toBe(true);
    expect(crafts.some((c) => c.item === "Essence of the Body")).toBe(true);
  });

  it("recommends an essence to regal a good magic item when it guarantees a target mod", () => {
    const base = data.findBase(BASE)!;
    const essenceLife = data.craftsForBase(base).find((c) => c.item === "Greater Essence of the Body")!;
    const res = topMod("suffix", "Fire Resistance");
    const t = target([res]);
    t.mods.push({ family: ladderKey(essenceLife.mod), side: "prefix", maxTier: data.tierOf(essenceLife.mod, base)!, required: true, label: essenceLife.mod.text });
    const a = advise(data, item("Magic", [res]), t);
    expect(a.steps[0]!.key).toBe("item:Greater Essence of the Body");
    expect(a.chance).toBe(1);
  });

  it("does not suggest a second crafted mod without Astrid's Creativity", () => {
    const base = data.findBase(BASE)!;
    const essenceLife = data.craftsForBase(base).find((c) => c.item === "Greater Essence of the Body")!;
    const res = topMod("suffix", "Fire Resistance");
    const t = target([res]);
    t.mods.push({ family: ladderKey(essenceLife.mod), side: "prefix", maxTier: 10, required: true, label: "life" });
    const it2 = item("Magic", [res], { crafted: true });
    const a = advise(data, it2, t);
    expect(a.steps.every((s) => !s.key.startsWith("item:"))).toBe(true);
  });
});

describe("price-aware choices", () => {
  it("avoids an expensive omen when a cheap path has a similar expected cost", () => {
    const base = data.findBase(BASE)!;
    const life = topMod("prefix", "maximum Life");
    const light = topMod("suffix", "Lightning Resistance");
    const lowLight = data.ladders(base).get(ladderKey(data.modsById.get(light)!))!.at(-1)!.id;
    const prices = {
      league: "Test", fetchedAt: new Date().toISOString(), exaltedPerDivine: 400, source: "test",
      items: Object.fromEntries(
        [
          ["Orb of Annulment", 0.2], ["Chaos Orb", 0.07], ["Exalted Orb", 0.0025], ["Greater Exalted Orb", 0.04],
          ["Perfect Exalted Orb", 2.4], ["Omen of Dextral Annulment", 28], ["Omen of Dextral Exaltation", 0.09],
          ["Omen of Dextral Erasure", 20], ["Omen of Whittling", 15], ["Omen of Light", 13], ["Omen of Sinistral Exaltation", 0.09],
        ].map(([n, d]) => [n, { divine: d as number, image: null }]),
      ),
    };
    const a = advise(data, item("Rare", [life, lowLight]), target([life, light]), prices);
    const omens = a.steps.flatMap((s) => s.omens);
    expect(omens).not.toContain("Omen of Dextral Annulment");
    expect(omens).not.toContain("Omen of Whittling");
  });
});

import { RECIPES, activeRecipes as liveRecipes, recipeToTarget } from "../src/engine/recipes";
describe("recipe library", () => {
  it("every recipe resolves to a target on its base", () => {
    for (const r of liveRecipes()) {
      const { target, unmatched } = recipeToTarget(data, r);
      expect(target, r.id).not.toBeNull();
      expect(unmatched, `${r.id}: ${unmatched.join(", ")}`).toEqual([]);
    }
  });
});

import { filtersForItem, filtersForTarget } from "../src/engine/tradeQuery";
describe("trade filters", () => {
  it("item filters use 90% of rolled values", () => {
    const life = topMod("prefix", "maximum Life");
    const it2 = item("Rare", [life]);
    it2.explicits[0]!.lines = ["+160(150-174) to maximum Life"];
    expect(filtersForItem(it2)).toEqual([{ line: "+160(150-174) to maximum Life", min: 144 }]);
  });
  it("target filters use the worst acceptable tier's minimum", () => {
    const life = topMod("prefix", "maximum Life");
    const f = filtersForTarget(data, target([life]));
    expect(f).toHaveLength(1);
    expect(f[0]!.min).toBeGreaterThan(100);
  });
});

describe("putrefaction recipe flow", () => {
  const putre = () => recipeToTarget(data, RECIPES.find((r) => r.mode === "putrefaction")!).target!;
  it("prepares the base, then applies the omen", () => {
    expect(advise(data, item("Magic", []), putre()).steps[0]!.key).toBe("alch");
    const low = item("Rare", []);
    low.quality = 5;
    expect(advise(data, low, putre()).steps[0]!.key).toBe("scrap");
    const a = advise(data, item("Rare", []), putre());
    expect(a.steps[0]!.omens).toContain("Omen of Putrefaction");
  });
  it("skips the quality step when the player has no Armourer's Scrap", () => {
    const low = item("Rare", []);
    low.quality = 5;
    const a = advise(data, low, putre(), null, { avoid: ["Armourer's Scrap"] });
    expect(a.steps[0]!.key).not.toBe("scrap");
    expect(a.steps[0]!.omens).toContain("Omen of Putrefaction");
  });
  it("guides reveals on the corrupted item instead of refusing it", () => {
    const it2 = item("Rare", []);
    it2.corrupted = true;
    it2.explicits = Array.from({ length: 6 }, (_, i) => ({ modId: null, side: i < 3 ? "prefix" : "suffix", name: null, tier: null, tags: [], lines: [], values: [], fractured: false, desecrated: true, crafted: false, unrevealed: true }));
    const a = advise(data, it2, putre());
    expect(a.verdict).toBe("go");
    expect(a.steps[0]!.key).toBe("reveal");
  });
  it("says dump when fully revealed without the key mods", () => {
    const it2 = item("Rare", [topMod("prefix", "maximum Life")]);
    it2.corrupted = true;
    expect(advise(data, it2, putre()).verdict).toBe("restart");
  });
});

import { simulateRoute, compareRoutes, startItem, applyStep, rng } from "../src/engine/simulate";
describe("route simulator", () => {
  it("simulates a simple target to completion most of the time", () => {
    const life = topMod("prefix", "maximum Life");
    const res = simulateRoute(data, target([life]), null, { name: "best", options: {} }, { runs: 20, maxActions: 40 });
    expect(res.successRate).toBeGreaterThan(0.5);
    expect(res.unsupported).toBe(0);
    expect([res.costPerItem, res.meanCost, res.p50, res.p90]).toEqual([null, null, null, null]);
  });
  it("starts two purchased prefixes on a rare and a prefix/suffix pair on magic", () => {
    const life = topMod("prefix", "maximum Life");
    const mana = topMod("prefix", "maximum Mana");
    const fire = topMod("suffix", "Fire Resistance");
    for (const [second, rarity] of [[mana, "Rare"], [fire, "Magic"]] as const) {
      const t = target([life, second]);
      t.mods.forEach((m) => { m.start = "bought"; });
      expect(startItem(data, t).rarity).toBe(rarity);
    }
  });
  it("includes the retained fracture in the four Alchemy affixes", () => {
    const life = topMod("prefix", "maximum Life");
    const magic = item("Magic", [life], { fractured: true });
    const upgraded = applyStep(data, data.findBase(BASE)!, magic, { key: "alch", omens: [] }, target([]), rng(1))!;
    expect(upgraded.explicits).toHaveLength(4);
    expect(upgraded.explicits).toContain(magic.explicits[0]);
  });

  it("ranks by all spending per finished item, including failed attempts", () => {
    const life = topMod("prefix", "maximum Life");
    const route = simulateRoute(data, target([life]), null, { name: "test", options: {} }, { runs: 1 });
    const expensiveFailures = { ...route, successRate: 0.6, meanCost: 1, costPerItem: 10 };
    const cheaperOverall = { ...route, successRate: 0.7, meanCost: 3, costPerItem: 5 };
    expect(compareRoutes(cheaperOverall, expensiveFailures)).toBeLessThan(0);
  });
  it("an exalt with a suffix omen adds a suffix", () => {
    const base = data.findBase(BASE)!;
    const r = rng(7);
    const out = applyStep(data, base, item("Rare", []), { key: "exalt", omens: ["Omen of Dextral Exaltation"] }, target([]), r)!;
    expect(out.explicits).toHaveLength(1);
    expect(out.explicits[0]!.side).toBe("suffix");
  });
  it("a bone with Dextral Necromancy on a full item replaces a suffix (XTheFarmerX beginner guide)", () => {
    const base = data.findBase(BASE)!;
    const full = item("Rare", [topMod("prefix", "maximum Life"), topMod("prefix", "maximum Mana"), topMod("prefix", "to maximum [EnergyShield"),
      topMod("suffix", "Fire Resistance"), topMod("suffix", "Cold Resistance"), topMod("suffix", "Lightning Resistance")]);
    for (let seed = 1; seed <= 10; seed++) {
      const out = applyStep(data, base, full, { key: "bone_rib", omens: ["Omen of Dextral Necromancy"] }, target([]), rng(seed))!;
      expect(out.explicits.filter((m) => m.side === "prefix")).toHaveLength(3);
      expect(out.explicits.filter((m) => m.side === "suffix")).toHaveLength(3);
      expect(out.explicits.some((m) => m.desecrated && m.side === "suffix")).toBe(true);
    }
  });
});

import { observeStep, learnFrom } from "../src/engine/learn";
import { buildPool } from "../src/engine/pool";
import { addActionForStep } from "../src/engine/simulate";

describe("learning from real crafts", () => {
  it("records an exalt result and raises the weight of mods that keep rolling", () => {
    const base = data.findBase(BASE)!;
    const step = { key: "exalt", omens: [] };
    const prev = item("Rare", []);
    const pool = buildPool(data, base, prev, addActionForStep(step)!);
    const pick = pool.entries.find((e) => !e.excluded && e.probability && e.probability < 0.05)!;
    const next = item("Rare", [pick.mod.id]);
    const ev = observeStep(data, prev, next, step, null, null, null)!;
    expect(ev.added).toEqual([pick.mod.id]);
    expect(Object.keys(ev.expected).length).toBeGreaterThan(5);
    const learned = learnFrom(Array.from({ length: 10 }, () => ev));
    const key = `${base.weightPage}|${pick.mod.id}`;
    expect(learned.adjust.get(key)!).toBeGreaterThan(1.5);
    const before = data.weightOf(pick.mod, base)!;
    data.setWeightAdjust(learned.adjust);
    expect(data.weightOf(pick.mod, base)!).toBeGreaterThan(before);
    data.setWeightAdjust(new Map());
  });
  it("ignores a different item", () => {
    const prev = item("Rare", []);
    const other = { ...item("Rare", []), itemLevel: 50 };
    expect(observeStep(data, prev, other, { key: "exalt", omens: [] }, null, null, null)).toBeNull();
  });
});

describe("budget route", () => {
  it("never uses Chaos or Annulment and reports cost per finished item", () => {
    const life = topMod("prefix", "maximum Life");
    const res = simulateRoute(data, target([life]), null, { name: "budget", options: { noRemoval: true } }, { runs: 10, maxActions: 60 });
    expect(res.typical.every((s) => s.key !== "chaos" && s.key !== "annul")).toBe(true);
    expect(res.successRate).toBeGreaterThan(0);
    expect(res.costPerItem).not.toBeUndefined();
  });
});

describe("catalysing exaltation", () => {
  it("raises the chance of mods with the catalyst's tag", () => {
    const ring = data.findBase("Gold Ring")!;
    const it0 = { ...item("Rare", []), baseName: ring.name, baseId: ring.id, itemClass: ring.itemClass };
    const plain = buildPool(data, ring, it0, { domain: "item", side: "prefix" });
    const cat = buildPool(data, ring, it0, { domain: "item", side: "prefix", catalyst: { tags: ["life"], mult: 2 } });
    const life = (p: typeof plain) => p.entries.filter((e) => e.mod.tags.includes("life") && e.probability).reduce((s, e) => s + e.probability!, 0);
    expect(life(cat)).toBeGreaterThan(life(plain));
  });
});

describe("impossible targets", () => {
  it("flags two fractured mods, a tier above the item level and recipes stay valid", () => {
    const base = data.findBase(BASE)!;
    const life = topMod("prefix", "maximum Life");
    const fire = topMod("suffix", "Fire Resistance");
    const t = target([life, fire]);
    t.mods = t.mods.map((m) => ({ ...m, start: "fractured" as const }));
    setRules(P055);
    expect(validateTarget(data, base, t)).toContain("one_fracture");
    setRules(P100); // 1.0: Forgemarks reveal any number of fractured mods
    expect(validateTarget(data, base, t)).not.toContain("one_fracture");
    const low = { ...target([life]), itemLevel: 10 };
    low.mods = low.mods.map((m) => ({ ...m, maxTier: 1 }));
    expect(validateTarget(data, base, low).some((p) => p.startsWith("ilvl_too_low"))).toBe(true);
    for (const r of liveRecipes()) {
      const rt = recipeToTarget(data, r).target!;
      expect(validateTarget(data, data.basesById.get(rt.baseId)!, rt), r.id).toEqual([]);
    }
  });
});

describe("item level vs goal", () => {
  it("accepts a lower item level when the wanted tiers still unlock", () => {
    const r = RECIPES.find((x) => x.id === "AR-putrefaction-es-helmet")!;
    const t = { ...recipeToTarget(data, r).target!, itemLevel: 82 };
    const base = data.basesById.get(t.baseId)!;
    const it80 = { ...item("Rare", []), itemLevel: 80, quality: 20 };
    expect(advise(data, it80, t).why).not.toBe("item_level_too_low");
    expect(compareToTarget(data, base, it80, t).blockers).not.toContain("item_level_too_low");
  });
});

describe("QA fixes (PR #3)", () => {
  it("never treats missing prices as free and reports them", () => {
    const life = topMod("prefix", "maximum Life");
    const empty = { league: "T", fetchedAt: new Date().toISOString(), exaltedPerDivine: 400, source: "t", items: {} };
    const r = simulateRoute(data, target([life]), empty, { name: "best", options: {} }, { runs: 6, maxActions: 60, seed: 2 });
    if (r.successRate > 0) expect(r.costPerItem!).toBeGreaterThan(0);
    expect(r.missingPrices.length).toBeGreaterThan(0);
  });
  it("a longer action limit never loses a success (same seed)", () => {
    const life = topMod("prefix", "maximum Life");
    let prev = 0;
    for (let limit = 1; limit <= 40; limit++) {
      const r = simulateRoute(data, target([life]), null, { name: "best", options: {} }, { runs: 1, maxActions: limit, seed: 5 });
      expect(r.successRate).toBeGreaterThanOrEqual(prev);
      prev = r.successRate;
    }
    expect(prev).toBe(1);
  });
  it("marks Putrefaction as not simulated instead of 0%", () => {
    const r = RECIPES.find((x) => x.id === "AR-putrefaction-es-helmet")!;
    const res = simulateRoute(data, recipeToTarget(data, r).target!, null, { name: "best", options: {} }, { runs: 3 });
    expect(res.notModelled).toBe(true);
  });
});

describe("I don't have this item", () => {
  it("normalises catalyst counts", () => {
    expect(skipName("20× Flesh Catalyst")).toBe("Flesh Catalyst");
    expect(skipName("Omen of Light")).toBe("Omen of Light");
  });
  it("never suggests a skipped item", () => {
    const t = target([topMod("prefix", "maximum Life"), topMod("suffix", "Fire Resistance")]);
    const a = advise(data, item("Rare", []), t);
    const used = a.steps.flatMap((s) => s.omens);
    for (const name of used) {
      const b = advise(data, item("Rare", []), t, null, { avoid: [skipName(name)] });
      expect([...b.steps, ...b.alternatives.flatMap((x) => x.steps)].flatMap((s) => s.omens).map(skipName)).not.toContain(skipName(name));
    }
  });
});

import { activeRecipes } from "../src/engine/recipes";
import { useRules as setRules, PATCH_0_5_5 as P055, PATCH_1_0_0 as P100 } from "../src/engine/rules";
describe("recipes per patch", () => {
  it("hides recipes retired in 1.0", () => {
    try {
      setRules(P100);
      expect(activeRecipes().some((r) => r.id === "JL-crit-jewel")).toBe(false);
      setRules(P055);
      expect(activeRecipes().some((r) => r.id === "JL-crit-jewel")).toBe(true);
    } finally {
      setRules(P100);
    }
  });
});

import { craftedHybridTier } from "../src/engine/target";
describe("crafted hybrids and Astrid's rune", () => {
  it("Transcendent Alloy counts as a cast speed tier on the CW wand", () => {
    const { target } = recipeToTarget(data, RECIPES.find((r) => r.id === "CW-wand-crit-cast")!);
    const base = data.basesById.get(target!.baseId)!;
    const cast = target!.mods.find((m) => /cast speed/i.test(m.label ?? ""))!;
    const alloy = data.craftsForBase(base).find((c) => c.item === "Transcendent Alloy");
    expect(alloy).toBeTruthy();
    expect(craftedHybridTier(data, base, alloy!.mod, cast)).toBeGreaterThan(0);
    // An unrelated craft never matches.
    const other = target!.mods.find((m) => m !== cast && m.side === cast.side)!;
    expect(craftedHybridTier(data, base, alloy!.mod, other)).toBeNull();
  });

  it("recipes that use Astrid's Creativity add its rune line", () => {
    const { target } = recipeToTarget(data, RECIPES.find((r) => r.id === "CW-wand-crit-cast")!);
    expect(target!.runeLines).toContain("Allows an additional Crafted Modifier");
  });
});

describe("unidentified item in the Craft tab", () => {
  it("says to identify it", () => {
    const it = { ...item("Rare", []), unidentified: true };
    const a = advise(data, it, target([topMod("prefix", "maximum Life")]));
    expect(a.why).toBe("unidentified");
    expect(a.steps).toEqual([]);
  });
});
