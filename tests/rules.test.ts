import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { PATCH_0_5_5, PATCH_1_0_0, RULE_SETS, RULES, canFracture, canForgemark, forgemarkItem, forgemarkTierOf, useRules, allStepNames, boneFor, itemNameOfStep, minModLevelOf, orbVariants, sideOmen, type RuleSet } from "../src/engine/rules";
import { GameData } from "../src/engine/data";
import type { EngineData } from "../src/engine/types";

const data = new GameData(JSON.parse(readFileSync("data/generated/engine-data.json", "utf8")) as EngineData);

/** Every rule set must pass these checks (add new patches to RULE_SETS). */
function checkRuleSet(r: RuleSet) {
  // Orb tiers: lowest first, rising minimum mod level, unique keys and names.
  for (const [family, tiers] of Object.entries(r.orbs)) {
    expect(tiers.length, family).toBeGreaterThan(0);
    expect(tiers[0]!.minModLevel, family).toBe(0);
    for (let i = 1; i < tiers.length; i++) expect(tiers[i]!.minModLevel, family).toBeGreaterThan(tiers[i - 1]!.minModLevel);
  }
  const names = Object.values({ ...Object.fromEntries(Object.values(r.orbs).flat().map((t) => [t.key, t.name])), ...r.steps }).filter(Boolean);
  expect(new Set(names).size).toBe(names.length);
  // Catalysts point at tags that exist on real mods.
  const tags = new Set(data.raw.mods.flatMap((m) => m.tags));
  for (const [cat, ts] of Object.entries(r.catalysts.tags)) for (const t of ts) expect(tags.has(t), `${cat}: ${t}`).toBe(true);
  // Bone classes are real item classes (only checkable for the patch the game data is from).
  if (data.raw.gameVersion.startsWith(r.patch)) {
    const classes = new Set(data.raw.bases.map((b) => b.itemClass));
    for (const cls of Object.values(r.bones).flat()) expect(classes.has(cls), cls).toBe(true);
  }
  // Limits are sane.
  expect(r.limits.crafted).toBeLessThanOrEqual(r.limits.craftedWithExtraSocket);
  expect(r.limits.fractureMinMods).toBeGreaterThan(0);
}

describe("game rule sets", () => {
  it("are complete and consistent", () => {
    for (const r of RULE_SETS) checkRuleSet(r);
  });
  it("drive the engine helpers", () => {
    expect(RULES.patch).toBe(PATCH_1_0_0.patch);
    expect(orbVariants("exalt").map((v) => v.min)).toEqual([0, 35, 50]);
    expect(minModLevelOf("aug_perfect")).toBe(70);
    expect(itemNameOfStep("chaos_greater")).toBe("Greater Chaos Orb");
    expect(itemNameOfStep("item:Greater Essence of Haste")).toBe("Greater Essence of Haste");
    expect(allStepNames().fracture).toBe("Fracturing Orb");
    expect(sideOmen("exalt", "suffix")).toBe("Omen of Dextral Exaltation");
    expect(boneFor("Helmet")).toBe("bone_rib");
    expect(boneFor("Bow")).toBe("bone_jawbone");
  });
});

describe("1.0.0 rules (official notes)", () => {
  const mod = (desecrated: boolean) => ({ modId: null, side: "prefix" as const, name: null, tier: null, tags: [], lines: [], values: [], fractured: false, desecrated, crafted: false, unrevealed: false });
  const rare = (n: number, desecrated: number) => ({ rarity: "Rare", explicits: [...Array(n - desecrated)].map(() => mod(false)).concat([...Array(desecrated)].map(() => mod(true))) }) as never;
  it("fracture needs 4 splittable mods in 1.0, any 4 mods in 0.5.5", () => {
    try {
      useRules(PATCH_0_5_5);
      expect(canFracture(rare(4, 1))).toBe(true);
      useRules(PATCH_1_0_0);
      expect(canFracture(rare(4, 1))).toBe(false);
      expect(canFracture(rare(5, 1))).toBe(true);
    } finally {
      useRules(PATCH_1_0_0);
    }
  });
  it("Preserved Rib covers the new shield classes", () => {
    try {
      useRules(PATCH_1_0_0);
      for (const c of ["TowerShield", "CrestShield", "Targe", "Buckler"]) expect(boneFor(c)).toBe("bone_rib");
    } finally {
      useRules(PATCH_1_0_0);
    }
  });
  it("Forgemarks: item per slot group and tier, blocked by a fractured mod, absent in 0.5.5", () => {
    try {
      useRules(PATCH_1_0_0);
      expect(forgemarkItem("Bow", "perfect")).toBe("Sovereign Iron");
      expect(forgemarkItem("Quiver", "normal")).toBe("Crimson Iron");
      expect(forgemarkItem("Belt", "greater")).toBe("Incurable Hide");
      expect(forgemarkItem("Targe", "normal")).toBe("Scarlet Hide");
      expect(forgemarkItem("Ring", "perfect")).toBe("Eternal Gold");
      expect(forgemarkItem("Jewel", "normal")).toBe("Raw Bloodstone");
      expect(forgemarkItem("Jewel", "greater")).toBeNull();
      expect(forgemarkItem("LifeFlask", "normal")).toBeNull();
      expect(forgemarkTierOf("mark:Auric Gold")).toBe("greater");
      expect(minModLevelOf("mark:Undying Hide")).toBe(50);
      expect(minModLevelOf("mark:Scarlet Hide")).toBeUndefined();
      expect(itemNameOfStep("mark:Sanguine Iron")).toBe("Sanguine Iron");
      const it = rare(4, 0) as { explicits: ReturnType<typeof mod>[] };
      expect(canForgemark(it as never)).toBe(true);
      it.explicits[0] = { ...it.explicits[0]!, fractured: true };
      expect(canForgemark(it as never)).toBe(false);
      useRules(PATCH_0_5_5);
      expect(forgemarkItem("Bow", "normal")).toBeNull();
      expect(canForgemark(rare(4, 0))).toBe(false);
    } finally {
      useRules(PATCH_1_0_0);
    }
  });
});

import { applyInterim1_0 } from "../src/engine/interim1_0";
describe("interim 1.0 data patch (until 1.0 game data is published)", () => {
  const raw = JSON.parse(readFileSync("data/generated/engine-data.json", "utf8")) as EngineData;
  const patched = new GameData(applyInterim1_0(raw));
  const on = (cls: string, re: RegExp) => {
    const base = patched.raw.bases.find((b) => b.itemClass === cls)!;
    return patched.raw.mods.filter((m) => m.domain === "item" && re.test(m.text) && GameData.spawnsOn(m, base));
  };
  it("removes gloves crit damage and jewel crit chance", () => {
    expect(on("Gloves", /Critical Damage Bonus/)).toHaveLength(0);
    expect(on("Jewel", /increased \[Critical\|Critical Hit\] Chance$/)).toHaveLength(0);
  });
  it("moves wand +levels to prefixes, capped at +3 (all spells)", () => {
    const lv = on("Wand", /Level of all \[Spell\|Spell\] Skills/);
    expect(lv.length).toBeGreaterThan(0);
    expect(lv.every((m) => m.side === "prefix")).toBe(true);
    expect(Math.max(...lv.map((m) => m.stats[0]!.max))).toBe(3);
  });
  it("keeps amulet +levels as suffixes", () => {
    expect(on("Amulet", /Level of all \[Spell\|Spell\] Skills/).every((m) => m.side === "suffix")).toBe(true);
  });
});
