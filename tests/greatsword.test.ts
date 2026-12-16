import { describe, it, expect, beforeAll } from "vitest";
import { readFileSync } from "node:fs";
import { GameData } from "../src/engine/data";
import { buildPool } from "../src/engine/pool";
import { advise } from "../src/engine/advisor";
import { parseItemText } from "../src/engine";
import { applyStep, rng } from "../src/engine/simulate";
import { activeRecipes, recipeToTarget } from "../src/engine/recipes";
import { boneVariants, itemNameOfStep } from "../src/engine/rules";
import type { EngineData, ItemMod, ItemState } from "../src/engine/types";

let data: GameData;
beforeAll(() => {
  data = new GameData(JSON.parse(readFileSync("data/generated/engine-data.json", "utf8")) as EngineData);
});

function sword(rarity: ItemState["rarity"], modIds: string[], crafted: string[] = []): ItemState {
  const base = data.findBase("Greatsword")!;
  const mod = (id: string, isCrafted: boolean): ItemMod => {
    const d = data.modsById.get(id)!;
    return { modId: id, side: d.side, name: d.name, tier: data.tierOf(d, base), tags: [], lines: [], values: [], fractured: false, desecrated: false, crafted: isCrafted, unrevealed: false };
  };
  return {
    itemClass: base.itemClass, rarity, name: null, baseName: base.name, baseId: base.id, itemLevel: 82, quality: 20,
    sockets: 0, corrupted: false, doubleCorrupted: false, sanctified: false, mirrored: false, fracturedItem: false,
    unidentified: false, implicits: [], enchants: [], runeLines: [], advanced: true, warnings: [],
    explicits: [...modIds.map((id) => mod(id, false)), ...crafted.map((id) => mod(id, true))],
  };
}

const recipe = () => activeRecipes().find((r) => r.id === "MT-phys-greatsword")!;

describe("Greatsword recipe and bone reveals", () => {
  it("resolves every target, including the essence-only +3 attack skills", () => {
    const { target, unmatched } = recipeToTarget(data, recipe());
    expect(unmatched).toEqual([]);
    expect(target!.mods.map((m) => m.family)).toContain("item|suffix|EssenceAttackSkillLevel");
  });

  it("a bone reveal can offer the base's regular mods (1.0 desecrated pool)", () => {
    const base = data.findBase("Greatsword")!;
    const pool = buildPool(data, base, sword("Rare", ["LocalIncreasedPhysicalDamagePercent7"]), { domain: "desecrated", side: "prefix" });
    const ids = pool.entries.filter((e) => !e.excluded).map((e) => e.mod.id);
    expect(ids).toContain("LocalAddedPhysicalDamageTwoHand9");
    expect(pool.entries.some((e) => !e.excluded && e.mod.domain === "desecrated")).toBe(true);
    // The held % physical family is never offered again.
    expect(ids.some((id) => id.startsWith("LocalIncreasedPhysicalDamagePercent") && !id.includes("Accuracy"))).toBe(false);
  });

  it("the simulated reveal picks a wanted option at the target tier", () => {
    const base = data.findBase("Greatsword")!;
    const { target } = recipeToTarget(data, recipe());
    const step = { key: "bone_jawbone", omens: ["Omen of Sinistral Necromancy"] };
    let hits = 0;
    for (let i = 0; i < 300; i++) {
      const out = applyStep(data, base, sword("Rare", ["LocalIncreasedPhysicalDamagePercent7"]), step, target!, rng(i))!;
      const added = out.explicits.find((m) => m.desecrated)!;
      expect(added.side).toBe("prefix");
      // No option at the target tier: it keeps the wanted family anyway (lower tier), like a player would.
      if (added.modId!.startsWith("LocalAddedPhysicalDamageTwoHand") && added.tier! <= 3) hits++;
    }
    expect(hits).toBeGreaterThan(0);
  });

  it("keeps the last crafted slot for +3 attack skills and applies that essence last", () => {
    const { target } = recipeToTarget(data, recipe());
    // Magic with only the % physical: no Greater Essence of Haste (it would take the only crafted slot).
    const magic = advise(data, sword("Magic", ["LocalIncreasedPhysicalDamagePercent7"]), target!);
    expect(magic.steps.some((s) => s.key.includes("Essence of Haste"))).toBe(false);
    // Rare missing flat physical: Perfect Essence of Battle waits.
    const early = advise(data, sword("Rare", ["LocalIncreasedPhysicalDamagePercent7", "LocalIncreasedAttackSpeed7", "Strength5"]), target!);
    expect(early.steps.some((s) => s.key.includes("Essence of Battle"))).toBe(false);
    // Everything else done and a junk suffix: Battle with Dextral Crystallisation.
    const late = advise(
      data,
      sword("Rare", ["LocalIncreasedPhysicalDamagePercent7", "LocalAddedPhysicalDamageTwoHand8", "LocalIncreasedAccuracy5", "LocalIncreasedAttackSpeed7", "Strength5", "Dexterity5"]),
      target!,
    );
    expect(late.steps[0]!.key).toBe("item:Perfect Essence of Battle");
    expect(late.steps[0]!.omens).toContain("Omen of Dextral Crystallisation");
  });

  it("bone grades: Gnawed needs item level 64 or lower, Ancient rolls mod level 40+", () => {
    const v = boneVariants("Two Hand Sword");
    expect(v.map((b) => itemNameOfStep(b.key))).toEqual(["Preserved Jawbone", "Gnawed Jawbone", "Ancient Jawbone"]);
    expect(boneVariants("Jewel").map((b) => b.key)).toEqual(["bone_cranium"]);
    const base = data.findBase("Greatsword")!;
    const { target } = recipeToTarget(data, recipe());
    const start = sword("Rare", ["LocalIncreasedPhysicalDamagePercent7"]);
    expect(applyStep(data, base, start, { key: "bone_jawbone_gnawed", omens: [] }, target!, rng(1))).toBeNull();
    expect(applyStep(data, base, { ...start, itemLevel: 60 }, { key: "bone_jawbone_gnawed", omens: [] }, target!, rng(1))).not.toBeNull();
    for (let i = 0; i < 200; i++) {
      const out = applyStep(data, base, start, { key: "bone_jawbone_ancient", omens: ["Omen of Sinistral Necromancy"] }, target!, rng(i))!;
      const d = data.modsById.get(out.explicits.find((m) => m.desecrated)!.modId!)!;
      // A family with no tier at 40+ keeps only its best tier (Minimum Modifier Level rule).
      const ladder = data.ladders(base).get(`${d.domain}|${d.side}|${d.type}`)!;
      expect(d.level >= 40 || ladder.every((m) => m.level < 40)).toBe(true);
    }
  });
});

describe("magic sword with an open suffix", () => {
  it("augments before regaling when a junk suffix still leaves room for the target", () => {
    const text = `Item Class: Two Hand Swords
Rarity: Magic
Tyrannical Holy Longsword
--------
Item Level: 82
--------
{ Prefix Modifier "Tyrannical" (Tier: 2) — Damage, Physical, Attack }
169(155-169)% increased Physical Damage
`;
    const item = parseItemText(text, data);
    const { target } = recipeToTarget(data, activeRecipes().find((r) => r.id === "MT-phys-greatsword")!);
    const prices = {
      league: "Test", fetchedAt: new Date().toISOString(), exaltedPerDivine: 400, source: "test",
      items: Object.fromEntries(
        [["Orb of Augmentation", 0.0005], ["Regal Orb", 0.003], ["Orb of Annulment", 0.17], ["Orb of Transmutation", 0.0003], ["Exalted Orb", 0.0025]]
          .map(([n, d]) => [n, { divine: d as number, image: null }]),
      ),
    };
    const a = advise(data, item, { ...target!, baseId: item.baseId! }, prices);
    expect(a.steps[0]?.key.startsWith("aug")).toBe(true);
  });
});
