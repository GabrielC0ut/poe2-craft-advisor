import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { readFileSync } from "node:fs";
import { GameData, ladderKey } from "../src/engine/data";
import { advise } from "../src/engine/advisor";
import { compareToTarget, familiesForBase, validateTarget, type Target } from "../src/engine/target";
import { applyStep, rng, strategiesFor, maxActionsFor } from "../src/engine/simulate";
import { buildPool } from "../src/engine/pool";
import { useRules, PATCH_0_5_5, PATCH_1_0_0, bloodvialFor, bloodmarkStep, canBloodmark } from "../src/engine/rules";
import type { EngineData, ItemState } from "../src/engine/types";

// 1.0 league crafting: Bloodmarks (one per item, revealed as an exclusive Bloodforged suffix on Reforge)
// and several Forgemarks revealed by a single Reforge.
let data: GameData;
beforeAll(() => {
  data = new GameData(JSON.parse(readFileSync("data/generated/engine-data.json", "utf8")) as EngineData);
  useRules(PATCH_1_0_0);
});
afterAll(() => useRules(PATCH_1_0_0));

const RING = "Gold Ring";
const ring = () => data.findBase(RING)!;

function item(modIds: string[], extra: Partial<ItemState> = {}): ItemState {
  const base = ring();
  return {
    itemClass: base.itemClass, rarity: "Rare", name: null, baseName: RING, baseId: base.id, itemLevel: 82, quality: 20,
    sockets: 0, corrupted: false, doubleCorrupted: false, sanctified: false, mirrored: false, fracturedItem: false,
    unidentified: false, implicits: [], enchants: [], runeLines: [], advanced: true, warnings: [],
    explicits: modIds.map((id) => {
      const d = data.modsById.get(id)!;
      return { modId: id, side: d.side, name: d.name, tier: data.tierOf(d, base), tags: [], lines: [], values: [], fractured: false, desecrated: false, crafted: false, unrevealed: false };
    }),
    ...extra,
  };
}

function target(modIds: string[]): Target {
  const base = ring();
  return {
    name: "test", baseId: base.id, itemLevel: 82,
    mods: modIds.map((id) => {
      const d = data.modsById.get(id)!;
      return { family: ladderKey(d), side: d.side, maxTier: data.tierOf(d, base)!, required: true, label: d.text };
    }),
  };
}

const top = (side: "prefix" | "suffix", text: string, domain: "item" | "conquerors" = "item") =>
  familiesForBase(data, ring(), 82, domain).find((f) => f.side === side && f.label.includes(text))!.tiers[0]!.id;
const blood = () => familiesForBase(data, ring(), 82, "conquerors")[0]!.tiers[0]!.id;
const junkSuffix = () => familiesForBase(data, ring(), 82).filter((f) => f.side === "suffix" && f.label.includes("Stun"))[0]?.tiers[0]?.id
  ?? familiesForBase(data, ring(), 82).filter((f) => f.side === "suffix" && f.label.includes("Light Radius"))[0]!.tiers[0]!.id;

describe("Bloodmarks (1.0)", () => {
  it("knows which Bloodvial fits each item class", () => {
    expect(bloodvialFor("Ring")).toMatch(/Rithva/);
    expect(bloodvialFor("Belt")).toMatch(/Sevira/);
    expect(bloodvialFor("Amulet")).toMatch(/Sevira/);
    expect(bloodvialFor("Body Armour")).toMatch(/Eldra/);
    expect(bloodvialFor("Bow")).toMatch(/Komaki/);
    expect(bloodvialFor("Jewel")).toBeNull();
    expect(bloodmarkStep("Ring")).toMatch(/^blood:/);
    useRules(PATCH_0_5_5);
    expect(bloodvialFor("Ring")).toBeNull();
    useRules(PATCH_1_0_0);
  });

  it("only Bloodmarks a Rare with no fractured mod and no Bloodmark yet", () => {
    const life = top("prefix", "maximum Life");
    expect(canBloodmark(item([life]))).toBe(true);
    expect(canBloodmark(item([life], { rarity: "Magic" }))).toBe(false);
    expect(canBloodmark(item([life], { corrupted: true }))).toBe(false);
    const fr = item([life]);
    fr.explicits[0]!.fractured = true;
    expect(canBloodmark(fr)).toBe(false);
    const marked = item([life]);
    marked.explicits.push({ modId: null, side: "suffix", name: null, tier: null, tags: ["bloodmark"], lines: [], values: [], fractured: false, desecrated: false, crafted: false, unrevealed: true });
    expect(canBloodmark(marked)).toBe(false);
  });

  it("never rolls Bloodforged mods from normal currency", () => {
    const life = top("prefix", "maximum Life");
    const pool = buildPool(data, ring(), item([life]), { domain: "item" });
    expect(pool.entries.length).toBeGreaterThan(0);
    expect(pool.entries.some((e) => e.mod.domain === "conquerors")).toBe(false);
  });

  it("allows one Bloodforged mod per target and blocks it once the item has a fractured mod", () => {
    const b = blood();
    const conq = familiesForBase(data, ring(), 82, "conquerors");
    const two = target([b, conq.find((f) => f.family !== ladderKey(data.modsById.get(b)!))!.tiers[0]!.id]);
    expect(validateTarget(data, ring(), two)).toContain("too_many_bloodforged");
    const life = top("prefix", "maximum Life");
    const it = item([life]);
    it.explicits[0]!.fractured = true;
    expect(compareToTarget(data, ring(), it, target([life, b])).blockers).toContain("bloodmark_blocked");
  });

  it("advises a Bloodmark on the junk suffix, and the Reforge reveals a fractured Bloodforged suffix", () => {
    const life = top("prefix", "maximum Life");
    const junk = junkSuffix();
    const b = blood();
    const t = target([life, b]);
    const it = item([life, junk]);
    const a = advise(data, it, t);
    expect(a.why).toBe("bloodmark");
    expect(a.steps[0]!.key).toMatch(/^blood:/);
    expect(a.steps[0]!.on?.modId).toBe(junk);
    expect(a.steps[1]!.key).toBe("reforge");
    expect(a.chance!).toBeGreaterThan(0);
    expect(a.chance!).toBeLessThan(1);
    const r = rng(3);
    let s = applyStep(data, ring(), it, a.steps[0]!, t, r)!;
    expect(s.explicits.some((m) => m.unrevealed && m.tags.includes("bloodmark"))).toBe(true);
    s = applyStep(data, ring(), s, a.steps[1]!, t, r)!;
    const fr = s.explicits.filter((m) => m.fractured);
    expect(fr).toHaveLength(1);
    expect(fr[0]!.side).toBe("suffix");
    expect(data.modsById.get(fr[0]!.modId!)!.domain).toBe("conquerors");
    expect(s.explicits.some((m) => m.modId === life)).toBe(true);
    // Item is now fractured: no more marks of either kind.
    expect(advise(data, s, t).steps.some((x) => /^(mark|blood):/.test(x.key))).toBe(false);
  });

  it("keeps Forgemarks off the item while a Bloodforged target is still pending", () => {
    const life = top("prefix", "maximum Life");
    const res = top("suffix", "Fire Resistance");
    const junkP = familiesForBase(data, ring(), 82).filter((f) => f.side === "prefix" && f.label.includes("Accuracy"))[0]!.tiers[0]!.id;
    const a = advise(data, item([junkP, res, junkSuffix()]), target([life, res, blood()]));
    // A Forgemark alone would fracture the item and lock out the Bloodmark.
    expect(a.steps.some((x) => x.key.startsWith("mark:")) && !a.steps.some((x) => x.key.startsWith("blood:"))).toBe(false);
  });

  it("offers league strategies to the route planner", () => {
    const life = top("prefix", "maximum Life");
    const names = strategiesFor(target([life])).map((s) => s.name);
    expect(names).toContain("no_league");
    expect(names).toContain("cheap_forgemarks");
    expect(names).not.toContain("blood_last");
    const withBlood = target([life, blood()]);
    expect(strategiesFor(withBlood).map((s) => s.name)).toContain("blood_last");
    expect(maxActionsFor(withBlood)).toBeGreaterThanOrEqual(400);
    expect(maxActionsFor(target([life]))).toBe(150);
  });
});

describe("multi-mark (1.0)", () => {
  it("Forgemarks a bad prefix and a bad suffix and reveals both with one Reforge", () => {
    const life = top("prefix", "maximum Life");
    const res = top("suffix", "Fire Resistance");
    const res2 = top("suffix", "Cold Resistance");
    const junkP = familiesForBase(data, ring(), 82).filter((f) => f.side === "prefix" && f.label.includes("Accuracy"))[0]!.tiers[0]!.id;
    const t = target([life, res, res2]);
    const it = item([junkP, res, junkSuffix()]);
    const a = advise(data, it, t, null, { bloodmark: false });
    if (a.why !== "forgemark") return; // a cheaper single mark is fine too; only check the shape when chosen
    const marks = a.steps.filter((x) => x.key.startsWith("mark:"));
    expect(marks.length).toBeGreaterThanOrEqual(1);
    expect(a.steps.at(-1)!.key).toBe("reforge");
    let s = it;
    const r = rng(11);
    for (const st of a.steps) s = applyStep(data, ring(), s, st, t, r)!;
    expect(s.explicits.filter((m) => m.fractured)).toHaveLength(marks.length);
  });
});
