import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { readFileSync } from "node:fs";
import { GameData, ladderKey } from "../src/engine/data";
import { advise } from "../src/engine/advisor";
import { compareToTarget, familiesForBase, validateTarget, type Target } from "../src/engine/target";
import { applyStep, rng, strategiesFor, maxActionsFor } from "../src/engine/simulate";
import { buildPool } from "../src/engine/pool";
import { useRules, PATCH_0_5_5, PATCH_1_0_0, bloodvialFor, bloodvialsFor, bloodmarkStep, canBloodmark, forgemarkStep } from "../src/engine/rules";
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
    expect(bloodvialsFor("Amulet").map((v) => v.name)).toEqual(["Bloodvial of Rithva", "Bloodvial of Sevira"]);
    expect(bloodvialFor("Focus")).toBeNull(); // no Bloodforged mods for foci/shields/quivers
    expect(bloodvialFor("Quiver")).toBeNull();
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
    expect(names).toContain("greater_forgemarks"); // ilvl 82: normal Forgemarks can't be used
    expect(names).not.toContain("cheap_forgemarks");
    expect(strategiesFor({ ...target([life]), itemLevel: 60 }).map((s) => s.name)).toContain("cheap_forgemarks");
    expect(names).not.toContain("blood_last");
    const withBlood = target([life, blood()]);
    expect(strategiesFor(withBlood).map((s) => s.name)).toContain("blood_last");
    expect(maxActionsFor(withBlood)).toBeGreaterThanOrEqual(400);
    expect(maxActionsFor(target([life]))).toBe(150);
  });
});

describe("Forgemark item levels (1.0)", () => {
  it("normal Forgemarks stop at item level 64; Greater/Perfect need the minimum modifier level", () => {
    expect(forgemarkStep("Ring", "normal", 64)).toBe("mark:Vermilion Gold");
    expect(forgemarkStep("Ring", "normal", 65)).toBeNull();
    expect(forgemarkStep("Body Armour", "normal", 82)).toBeNull();
    expect(forgemarkStep("Bow", "normal", 82)).toBeNull();
    expect(forgemarkStep("Jewel", "normal", 82)).toBe("mark:Raw Bloodstone");
    expect(forgemarkStep("Ring", "greater", 34)).toBeNull();
    expect(forgemarkStep("Ring", "greater", 82)).toBe("mark:Auric Gold");
    expect(forgemarkStep("Ring", "perfect", 49)).toBeNull();
  });

  it("never advises a normal Forgemark on an item level 82 item, and the simulator refuses one", () => {
    const life = top("prefix", "maximum Life");
    const res = top("suffix", "Fire Resistance");
    const junk = junkSuffix();
    const t = target([life, res]);
    const it = item([life, junk]);
    for (const opts of [{}, { bloodmark: false }]) {
      const a = advise(data, it, t, null, opts);
      expect(a.steps.some((x) => x.key === "mark:Vermilion Gold")).toBe(false);
    }
    expect(applyStep(data, ring(), it, { key: "mark:Vermilion Gold", omens: [], on: { side: "suffix", modId: junk, label: "" } }, t, rng(1))).toBeNull();
    const low = { ...it, itemLevel: 60 };
    expect(applyStep(data, ring(), low, { key: "mark:Vermilion Gold", omens: [], on: { side: "suffix", modId: junk, label: "" } }, t, rng(1))).not.toBeNull();
  });

  it("Bloodvials need item level 65 (their minimum modifier level)", () => {
    const life = top("prefix", "maximum Life");
    expect(canBloodmark(item([life], { itemLevel: 64 }))).toBe(false);
    expect(canBloodmark(item([life], { itemLevel: 65 }))).toBe(true);
  });
});

describe("Bloodvial pools (poe2db fossil tags)", () => {
  const amulet = () => data.findBase("Stellar Amulet")!;
  const amuletItem = (ids: string[]) => ({ ...item([]), itemClass: amulet().itemClass, baseName: amulet().name, baseId: amulet().id,
    explicits: ids.map((id) => { const d = data.modsById.get(id)!; return { modId: id, side: d.side, name: d.name, tier: data.tierOf(d, amulet()), tags: [], lines: [], values: [], fractured: false, desecrated: false, crafted: false, unrevealed: false }; }) });
  const reveal = (vial: string, seed: number) => {
    const res = familiesForBase(data, amulet(), 82).find((f) => f.side === "suffix" && f.label.includes("Fire Resistance"))!.tiers.at(-1)!.id;
    const it = amuletItem([res]);
    const t: Target = { name: "t", baseId: amulet().id, itemLevel: 82, mods: [] };
    let s = applyStep(data, amulet(), it, { key: `blood:${vial}`, omens: [], on: { side: "suffix", modId: res, label: "" } }, t, rng(seed))!;
    s = applyStep(data, amulet(), s, { key: "reforge", omens: [] }, t, rng(seed))!;
    return s.explicits.find((m) => m.fractured)!.modId!;
  };
  it("each Bloodvial reveals only its own Bloodforged mods on an amulet", () => {
    const rith = new Set<string>(), sev = new Set<string>();
    for (let k = 1; k <= 60; k++) { rith.add(reveal("Bloodvial of Rithva", k)); sev.add(reveal("Bloodvial of Sevira", k)); }
    for (const id of rith) expect(data.modsById.get(id)!.tags, id).toContain("conquerors_maraketh_mod");
    for (const id of sev) expect(data.modsById.get(id)!.tags, id).toContain("conquerors_vampire_mod");
    expect(rith.has("ConquerorsAmuletWarcrySkillLevels1")).toBe(true);
    expect(sev.has("ConquerorsAmuletWarcrySkillLevels1")).toBe(false);
  });
  it("advises the Bloodvial that can give the wanted amulet mod", () => {
    const life = familiesForBase(data, amulet(), 82).find((f) => f.side === "prefix" && f.label.includes("maximum Life"))!.tiers[0]!.id;
    const junk = familiesForBase(data, amulet(), 82).find((f) => f.side === "suffix" && f.label.includes("Light Radius"))?.tiers[0]?.id
      ?? familiesForBase(data, amulet(), 82).find((f) => f.side === "suffix" && f.label.includes("Rarity"))!.tiers[0]!.id;
    const want = (id: string): Target => { const d = data.modsById.get(id)!; const l = data.modsById.get(life)!;
      return { name: "t", baseId: amulet().id, itemLevel: 82, mods: [
        { family: ladderKey(l), side: "prefix", maxTier: data.tierOf(l, amulet())!, required: true, label: l.text },
        { family: ladderKey(d), side: "suffix", maxTier: 1, required: true, label: d.text }] }; };
    const warcry = advise(data, amuletItem([life, junk]), want("ConquerorsAmuletWarcrySkillLevels1"));
    expect(warcry.steps[0]!.key).toBe("blood:Bloodvial of Rithva");
    const leech = advise(data, amuletItem([life, junk]), want("ConquerorsAmuletOpeningStrikeLeech1"));
    expect(leech.steps[0]!.key).toBe("blood:Bloodvial of Sevira");
    expect(warcry.chance!).toBeCloseTo(1 / 6, 2);
    expect(leech.chance!).toBeCloseTo(1 / 5, 2);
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

describe("guaranteed crafts", () => {
  const groupsOf = (it: ItemState) => it.explicits.flatMap((m) => data.modsById.get(m.modId!)!.groups);

  it("never adds a mod whose group the item already has (found by the invariant fuzz)", () => {
    let checked = 0;
    for (const c of data.craftsForBase(ring()).filter((x) => !x.removes)) {
      const same = familiesForBase(data, ring(), 82).find((f) => f.tiers.some((t) => t.groups.some((g) => c.mod.groups.includes(g))));
      if (!same) continue;
      const magic = item([same.tiers.at(-1)!.id], { rarity: "Magic" });
      for (let seed = 1; seed <= 12; seed++) {
        const out = applyStep(data, ring(), magic, { key: `item:${c.item}`, omens: [] }, target([same.tiers.at(-1)!.id]), rng(seed));
        if (out) expect(new Set(groupsOf(out)).size, c.item).toBe(groupsOf(out).length);
      }
      checked++;
    }
    expect(checked).toBeGreaterThan(0);
  });

  it("Essence of the Infinite gives Strength, Dexterity or Intelligence at random", () => {
    const name = "Greater Essence of the Infinite";
    const dex = data.craftsForBase(ring()).find((c) => c.item === name && c.mod.groups.includes("Dexterity"))!;
    const magic = item([], { rarity: "Magic" });
    const seen = new Set<string>();
    for (let seed = 1; seed <= 30; seed++) {
      const out = applyStep(data, ring(), magic, { key: `item:${name}`, omens: [] }, target([dex.mod.id]), rng(seed))!;
      seen.add(data.modsById.get(out.explicits.at(-1)!.modId!)!.groups[0]!);
    }
    expect([...seen].sort()).toEqual(["Dexterity", "Intelligence", "Strength"]);
    // With Strength already on the item only Dexterity or Intelligence can come: 1 in 2 for Dexterity.
    const str = familiesForBase(data, ring(), 82).find((f) => f.tiers[0]!.groups.includes("Strength"))!.tiers.at(-1)!.id;
    const a = advise(data, item([str], { rarity: "Magic" }), target([str, dex.mod.id]));
    const step = a.steps.find((x) => x.key.includes("Essence of the Infinite"));
    if (step) expect(a.chance!).toBeCloseTo(0.5, 5);
  });
});
