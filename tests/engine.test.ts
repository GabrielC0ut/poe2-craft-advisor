import { describe, it, expect, beforeAll } from "vitest";
import { readFileSync } from "node:fs";
import { GameData } from "../src/engine/data";
import { parseItemText } from "../src/engine/parser";
import { buildPool, chanceToHit, checkAction } from "../src/engine/pool";
import { displayModText } from "../src/engine/text";
import type { EngineData, ItemState } from "../src/engine/types";
import * as ee2 from "./fixtures/ee2-items";

let data: GameData;
beforeAll(() => {
  data = new GameData(JSON.parse(readFileSync("data/generated/engine-data.json", "utf8")) as EngineData);
});

function emptyRare(baseName: string, itemLevel: number): ItemState {
  const base = data.findBase(baseName)!;
  return {
    itemClass: base.itemClass, rarity: "Rare", name: "Test", baseName, baseId: base.id, itemLevel, quality: 0,
    sockets: 0, corrupted: false, doubleCorrupted: false, sanctified: false, mirrored: false, fracturedItem: false,
    unidentified: false, implicits: [], enchants: [], runeLines: [], explicits: [], advanced: true, warnings: [],
  };
}

describe("parser", () => {
  it("reads a rare bow with tiers, sides and mod ids", () => {
    const item = parseItemText(ee2.RareItem, data);
    expect(item.rarity).toBe("Rare");
    expect(item.name).toBe("Oblivion Strike");
    expect(item.baseName).toBe("Rider Bow");
    expect(item.itemLevel).toBe(80);
    expect(item.advanced).toBe(true);
    expect(item.explicits.filter((m) => m.side === "prefix")).toHaveLength(3);
    expect(item.explicits.filter((m) => m.side === "suffix")).toHaveLength(1);
    const shocking = item.explicits.find((m) => m.name === "Shocking")!;
    expect(shocking.tier).toBe(4);
    expect(shocking.values).toEqual([5, 82]);
    expect(shocking.modId).not.toBeNull();
    const radiance = item.explicits.find((m) => m.name === "of Radiance")!;
    expect(radiance.lines).toHaveLength(2); // hybrid mod: two lines, one slot
  });

  it("reads a magic item and finds the base inside its name", () => {
    const item = parseItemText(ee2.MagicItem, data);
    expect(item.baseName).toBe("Temple Maul");
    expect(item.explicits).toHaveLength(2);
    expect(item.explicits[1]!.values).toEqual([8]);
  });

  it("reads a normal item with a 'Superior' prefix", () => {
    const item = parseItemText(ee2.NormalItem, data);
    expect(item.baseName).toBe("Divine Crown");
    expect(item.quality).toBe(9);
    expect(item.explicits).toHaveLength(0);
  });

  it("reads fractured, desecrated, rune, implicit and socket details", () => {
    const item = parseItemText(ee2.HighDamageRareItem, data);
    expect(item.sockets).toBe(2);
    expect(item.fracturedItem).toBe(true);
    expect(item.runeLines).toHaveLength(1);
    expect(item.implicits).toHaveLength(1);
    expect(item.explicits.find((m) => m.name === "Flaring")!.desecrated).toBe(true);
    expect(item.explicits.find((m) => m.name === "of Infamy")!.fractured).toBe(true);
  });

  it("reads header-style fractured/desecrated/crafted mods and unrevealed lines", () => {
    const text = `Item Class: Helmets
Rarity: Rare
Doom Spiral
Ancestral Tiara
--------
Item Level: 82
--------
{ Fractured Prefix Modifier "Seraphim's" (Tier: 2) — Defences }
+68(60-70) to maximum Energy Shield
{ Crafted Suffix Modifier "of the Essence" — Resistance }
+30% to Fire Resistance
Desecrated Suffix
--------
Corrupted
`;
    const item = parseItemText(text);
    expect(item.corrupted).toBe(true);
    expect(item.explicits[0]!.fractured).toBe(true);
    expect(item.explicits[0]!.tier).toBe(2);
    expect(item.explicits[1]!.crafted).toBe(true);
    expect(item.explicits[2]!.unrevealed).toBe(true);
    expect(item.explicits[2]!.side).toBe("suffix");
  });

  it("warns when the copy has no advanced mod descriptions", () => {
    const text = `Item Class: Rings
Rarity: Rare
Grim Coil
Gold Ring
--------
Item Level: 80
--------
+45 to maximum Life
+30% to Fire Resistance
`;
    const item = parseItemText(text, data);
    expect(item.advanced).toBe(false);
    expect(item.warnings).toContain("not_advanced_copy");
  });
});

describe("game data", () => {
  it("reads base affix capacity from implicits (Absent Amulet is 2+2)", () => {
    const b = data.findBase("Absent Amulet")!;
    expect([b.maxPrefixes, b.maxSuffixes]).toEqual([2, 2]);
    expect(data.findBase("Gold Ring")!.maxPrefixes).toBe(3);
    expect(data.findBase("Ruby")!.maxPrefixes).toBe(2);
  });

  it("flasks cannot be rare", () => {
    expect(data.findBase("Ultimate Life Flask")!.allowedRarities).not.toContain("Rare");
  });

  it("orders tiers best first: T1 life on body armour is the level-80 tier", () => {
    const chest = [...data.basesByName.values()].find((b) => b.itemClass === "Body Armour")!;
    const life13 = data.modsById.get("IncreasedLife13")!;
    expect(data.tierOf(life13, chest)).toBe(1);
    const helmet = data.findBase("Ancestral Tiara")!;
    expect(data.tierOf(life13, helmet)).toBeNull(); // T13 life only rolls on body armour
  });

  it("maps bases to poe2db weight pages", () => {
    expect(data.findBase("Ancestral Tiara")!.weightPage).toBe("Helmets_int");
    expect(data.findBase("Gold Ring")!.weightPage).toBe("Rings");
  });
});

describe("mod pool", () => {
  it("blocks every tier of a family once one is on the item", () => {
    const item = emptyRare("Ancestral Tiara", 82);
    const life = data.modsById.get("IncreasedLife7")!;
    item.explicits.push({ modId: life.id, side: "prefix", name: life.name, tier: null, tags: [], lines: [], values: [], fractured: false, desecrated: false, crafted: false, unrevealed: false });
    const pool = buildPool(data, data.findBase("Ancestral Tiara")!, item, { domain: "item" });
    const lifeEntries = pool.entries.filter((e) => e.mod.groups.includes("IncreasedLife"));
    expect(lifeEntries.length).toBeGreaterThan(0);
    expect(lifeEntries.every((e) => e.excluded === "group_taken")).toBe(true);
  });

  it("rejects Greater/Perfect currency below its minimum item level", () => {
    const item = emptyRare("Ancestral Tiara", 69);
    const check = checkAction(data.findBase("Ancestral Tiara")!, item, { domain: "item", minModLevel: 70 });
    expect(check.legal).toBe(false);
  });

  it("applies the minimum modifier level per family", () => {
    const base = data.findBase("Ancestral Tiara")!;
    const pool = buildPool(data, base, emptyRare("Ancestral Tiara", 82), { domain: "item", minModLevel: 50 });
    const eligible = pool.entries.filter((e) => !e.excluded);
    // Every eligible mod is either >= floor, or the best tier of a family that has nothing >= floor.
    for (const e of eligible) {
      if (e.mod.level < 50) expect(e.tier).toBe(1);
    }
    expect(pool.entries.some((e) => e.excluded === "below_min_mod_level")).toBe(true);
  });

  it("respects side omens and full sides", () => {
    const base = data.findBase("Ancestral Tiara")!;
    const pool = buildPool(data, base, emptyRare("Ancestral Tiara", 82), { domain: "item", side: "suffix" });
    expect(pool.entries.filter((e) => !e.excluded).every((e) => e.mod.side === "suffix")).toBe(true);
  });

  it("probabilities of eligible mods sum to 1", () => {
    const base = data.findBase("Gold Ring")!;
    const pool = buildPool(data, base, emptyRare("Gold Ring", 82), { domain: "item" });
    const sum = pool.entries.reduce((s, e) => s + (e.probability ?? 0), 0);
    expect(sum).toBeCloseTo(1, 6);
    const life = chanceToHit(pool, ["IncreasedLife"]);
    expect(life).toBeGreaterThan(0);
  });

  it("allows a desecration on a full item but not a second desecration", () => {
    const base = data.findBase("Ancestral Tiara")!;
    const item = emptyRare("Ancestral Tiara", 82);
    item.explicits.push({ modId: null, side: "suffix", name: null, tier: null, tags: [], lines: [], values: [], fractured: false, desecrated: true, crafted: false, unrevealed: true });
    expect(checkAction(base, item, { domain: "desecrated" }).reasons).toContain("already_desecrated");
  });
});

describe("magic capacity", () => {
  it("augmentation cannot add a second prefix to a magic item", () => {
    const base = data.findBase("Gold Ring")!;
    const item = emptyRare("Gold Ring", 82);
    item.rarity = "Magic";
    const life = data.modsById.get("IncreasedLife7")!;
    item.explicits.push({ modId: life.id, side: "prefix", name: life.name, tier: null, tags: [], lines: [], values: [], fractured: false, desecrated: false, crafted: false, unrevealed: false });
    const pool = buildPool(data, base, item, { domain: "item", resultRarity: "Magic" });
    expect(pool.entries.filter((e) => !e.excluded).every((e) => e.mod.side === "suffix")).toBe(true);
  });
});

describe("matching by stat text", () => {
  it("matches a mod with an unknown affix name by its stat line", () => {
    const text = `Item Class: Helmets
Rarity: Rare
Doom Spiral
Ancestral Tiara
--------
Item Level: 82
--------
{ Prefix Modifier "Made Up Name" (Tier: 2) — Defences }
+65(61-73) to maximum Energy Shield
`;
    const item = parseItemText(text, data);
    const m = item.explicits[0]!;
    expect(m.modId).not.toBeNull();
    expect(item.warnings.some((w) => w.startsWith("unmatched_mod"))).toBe(false);
    const pool = buildPool(data, data.findBase("Ancestral Tiara")!, item, { domain: "item" });
    const flatEs = pool.entries.filter((e) => e.mod.groups.some((g) => data.modsById.get(m.modId!)!.groups.includes(g)));
    expect(flatEs.every((e) => e.excluded === "group_taken")).toBe(true);
  });

  it("matches plain Ctrl+C lines (no headers) and finds their side", () => {
    const text = `Item Class: Rings
Rarity: Rare
Grim Coil
Gold Ring
--------
Item Level: 80
--------
+45 to maximum Life
+30% to Fire Resistance
`;
    const item = parseItemText(text, data);
    expect(item.explicits.map((m) => m.side)).toEqual(["prefix", "suffix"]);
    expect(item.explicits.every((m) => m.modId)).toBe(true);
  });
});

describe("jewels", () => {
  it("jewel mods (misc domain) appear in the pool", () => {
    const base = data.findBase("Emerald")!;
    const pool = buildPool(data, base, emptyRare("Emerald", 82), { domain: "item" });
    expect(pool.eligibleCount).toBeGreaterThan(10);
  });
});

import { parseCurrencyStack } from "../src/engine/currencyStack";
describe("currency stacks", () => {
  it("reads name and stack size from a copied currency stack", () => {
    const txt = "Item Class: Stackable Currency\nRarity: Currency\nExalted Orb\n--------\nStack Size: 1,234/5,000\n--------\nAugments a Rare item with a new random modifier";
    expect(parseCurrencyStack(txt)).toEqual({ name: "Exalted Orb", qty: 1234 });
    expect(parseCurrencyStack("Item Class: Helmets\nRarity: Rare\nDoom Spiral\nAncestral Tiara")).toBeNull();
  });
});

describe("mod domains follow the base", () => {
  it("flask mods (spawn tag 'default') never roll on equipment; flasks keep theirs", () => {
    for (const n of ["Gold Ring", "Withered Wand", "Vile Robe", "Vaal Greaves"]) {
      const mods = data.modsForBase(data.findBase(n)!);
      expect(mods.filter((m) => m.domain === "flask" || m.domain === "misc")).toEqual([]);
      expect(mods.some((m) => /Charges (gained|per use)/.test(m.text))).toBe(false);
    }
    const flask = [...data.basesById.values()].find((b) => /Flask$/.test(b.itemClass))!;
    const fm = data.modsForBase(flask);
    expect(fm.length).toBeGreaterThan(0);
    expect(fm.every((m) => m.domain === "flask")).toBe(true);
  });

  it("reversed 'reduced' ranges display low-high like the game", () => {
    expect(displayModText("(45-41)% reduced Duration of [Bleeding] on You")).toBe("(41-45)% reduced Duration of Bleeding on You");
    expect(displayModText("+(41-45)% to [Resistances|Fire Resistance]")).toBe("+(41-45)% to Fire Resistance");
  });
});
