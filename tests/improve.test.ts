import { describe, it, expect, beforeAll } from "vitest";
import { readFileSync } from "node:fs";
import { GameData } from "../src/engine/data";
import { parseItemText } from "../src/engine/parser";
import { familyWeight, improveItem, itemGroup, valueStatsOf, worthOf, type ImproveOption } from "../src/engine/improve";
import { statShape } from "../src/engine/parser";
import { itemNameOfStep } from "../src/engine/rules";
import { applyStep, rng } from "../src/engine/simulate";
import type { EngineData, ItemState, ModDef } from "../src/engine/types";
import { RareItem, RareWithImplicit, HighDamageRareItem, MagicItem } from "./fixtures/ee2-items";

let data: GameData;
beforeAll(() => {
  data = new GameData(JSON.parse(readFileSync("data/generated/engine-data.json", "utf8")) as EngineData);
});

/** Rare boots, item level 60 (normal Forgemarks allowed): fast prefix, several weak mods, a desecrated suffix. */
const Boots = `Item Class: Boots
Rarity: Rare
Grim Track
Rough Greaves
--------
Item Level: 60
--------
{ Prefix Modifier "Fleet" (Tier: 3) — Speed }
20% increased Movement Speed
{ Prefix Modifier "Healthy" (Tier: 5) — Life }
+52(50-59) to maximum Life
{ Prefix Modifier "Reinforced" (Tier: 7) — Defences }
+20(18-29) to Armour
{ Suffix Modifier "of the Wrestler" (Tier: 7) — Attribute }
+10(9-12) to Strength
{ Desecrated Suffix Modifier "of Amanamu" — Elemental, Fire, Ailment }
37% reduced Ignite Duration on you
{ Suffix Modifier "of the Whelpling" (Tier: 5) — Elemental, Fire, Resistance }
+22(21-25)% to Fire Resistance
`;

const top = (type: string, itemClass: string): ModDef => {
  const base = [...data.basesById.values()].find((b) => b.itemClass === itemClass && b.allowedRarities.includes("Rare"))!;
  for (const [key, ladder] of data.ladders(base)) if (key.endsWith(`|${type}`)) return ladder[0]!;
  throw new Error(`${type} not on ${itemClass}`);
};

function checkStats(o: ImproveOption) {
  expect(o.pBetter).toBeGreaterThanOrEqual(0);
  expect(o.pWorse).toBeGreaterThanOrEqual(0);
  expect(o.pBetter + o.pWorse).toBeLessThanOrEqual(1.0001);
  expect(o.pGood).toBeGreaterThanOrEqual(0);
  expect(o.pGood).toBeLessThanOrEqual(1);
  if (o.expTier !== null) expect(o.expTier).toBeGreaterThanOrEqual(1);
  // Every step is a real item (or a bench action) the price feed and guide know.
  for (const s of o.steps) if (s.key !== "reforge" && s.key !== "reveal") expect(itemNameOfStep(s.key)).toBeTruthy();
  // Forgemark/Bloodmark results are fractured: must be flagged permanent.
  if (o.steps.some((s) => s.key.startsWith("mark:") || s.key.startsWith("blood:"))) expect(o.permanent).toBe(true);
}

describe("improve: value model", () => {
  it("knows the item groups", () => {
    expect(itemGroup("Bow")).toBe("attack");
    expect(itemGroup("Wand")).toBe("caster");
    expect(itemGroup("Boots")).toBe("armour");
    expect(itemGroup("Ring")).toBe("jewellery");
  });

  it("weights families by item class", () => {
    const none = new Set<string>();
    // Movement speed is a boots mod.
    expect(familyWeight(top("MovementVelocity", "Boots"), none, "Boots")).toBe(1);
    // Flat armour on armour is a defence, not "damage" (PhysicalDamageReductionRating).
    expect(familyWeight(top("LocalPhysicalDamageReductionRating", "Boots"), none, "Boots")).toBeGreaterThanOrEqual(0.9);
    // Caster weapons: spell damage and cast speed count fully; weapons: crit and attack speed.
    expect(familyWeight(top("WandMoreSpellDamage", "Wand"), none, "Wand")).toBe(1);
    expect(familyWeight(top("IncreasedCastSpeed", "Wand"), none, "Wand")).toBe(1);
    expect(familyWeight(top("LocalCriticalStrikeChance", "Bow"), none, "Bow")).toBe(1);
    expect(familyWeight(top("LocalIncreasedAttackSpeed", "Bow"), none, "Bow")).toBe(1);
    // Jewellery: life, resistances, spirit on amulets.
    expect(familyWeight(top("IncreasedLife", "Ring"), none, "Ring")).toBe(1);
    expect(familyWeight(top("AllResistances", "Amulet"), none, "Amulet")).toBeGreaterThanOrEqual(0.8);
    expect(familyWeight(top("BaseSpirit", "Amulet"), none, "Amulet")).toBe(1);
    // Guide-sourced (modValue.ts): boots need movement speed; gloves trade resistances for damage;
    // ES helmets with crit sell; regen / stun threshold / ailment duration are filler on armour.
    expect(familyWeight(top("MovementVelocity", "Boots"), none, "Boots")).toBe(1);
    expect(familyWeight(top("CriticalStrikeChance", "Helmet"), none, "Helmet")).toBe(1);
    expect(familyWeight(top("FireResistance", "Gloves"), none, "Gloves")).toBeLessThan(familyWeight(top("LightningDamage", "Gloves"), none, "Gloves"));
    expect(familyWeight(top("ChaosResistance", "Boots"), none, "Boots")).toBeGreaterThan(familyWeight(top("ColdResistance", "Boots"), none, "Boots"));
    for (const ty of ["LifeRegeneration", "StunThreshold"]) expect(familyWeight(top(ty, "Body Armour"), none, "Body Armour"), ty).toBeLessThan(0.3);
    // Filler stays filler.
    expect(familyWeight(top("LifeGainedFromEnemyDeath", "Bow"), none, "Bow")).toBeLessThan(0.3);
    expect(familyWeight(top("LocalLightRadiusAndAccuracy", "Bow"), none, "Bow")).toBeLessThan(0.3);
    // Crossbow ammo is a real mod, not filler.
    expect(familyWeight(top("AdditionalAmmo", "Crossbow"), none, "Crossbow")).toBeGreaterThanOrEqual(0.7);
  });
});

describe("improve mode (no goal)", () => {
  it("flags filler and low-tier mods on a ground rare and offers fixes", () => {
    const rep = improveItem(data, parseItemText(RareItem, data), null, 60);
    const bad = rep.ratings.filter((r) => r.bad).map((r) => r.mod.lines.join(" "));
    expect(bad.some((l) => /Light Radius/.test(l))).toBe(true); // accuracy + light radius suffix
    expect(bad.some((l) => /Cold Damage/.test(l))).toBe(true); // T8 flat cold
    expect(bad.some((l) => /Lightning/.test(l))).toBe(false); // T4 flat lightning is the good one
    expect(rep.verdict).toBe("craft");
    expect(rep.options.length).toBeGreaterThan(0);
    for (const o of rep.options) {
      expect(o.meanGain).toBeGreaterThan(0);
      checkStats(o);
    }
    // The Forgemark option targets the weak mod, never the best one.
    const all = improveItem(data, parseItemText(RareItem, data), null, 60, { top: 99 });
    const fm = all.options.find((o) => o.kind === "forgemark_prefix");
    if (fm) expect(fm.replaces.join(" ")).not.toMatch(/Lightning/);
  });

  it("boots without movement speed: flagged, and options that add it come first", () => {
    const noMs = parseItemText(Boots.replace(/\{ Prefix Modifier "Fleet"[^\n]*\n[^\n]*\n/, ""), data);
    const rep = improveItem(data, noMs, null, 120, { top: 99 });
    expect(rep.missingKey).toBe("Movement Speed");
    expect(rep.verdict).not.toBe("good");
    expect(rep.options.some((o) => o.outcomes.some((x) => /Movement Speed/.test(x.label)))).toBe(true);
    expect(improveItem(data, parseItemText(Boots, data), null, 20).missingKey).toBeNull();
  });

  it("rerolls and annulments can make the item worse", () => {
    const rep = improveItem(data, parseItemText(Boots, data), null, 120, { top: 99 });
    const rerolls = rep.options.filter((o) => ["chaos", "chaos_erasure", "annul_exalt"].includes(o.kind));
    expect(rerolls.length).toBeGreaterThan(0);
    // A random removal on an item with a good mod (movement speed) must sometimes hit it.
    expect(rerolls.some((o) => o.pWorse > 0)).toBe(true);
    for (const o of rep.options) checkStats(o);
    // Forgemarks on the weak mods (armour pieces use Hides).
    expect(rep.options.some((o) => o.steps.some((s) => s.key.startsWith("mark:") && s.key.endsWith("Hide")))).toBe(true);
  });

  it("offers Omen of Light + Exalt only for a weak desecrated mod", () => {
    const boots = parseItemText(Boots, data);
    const plain = improveItem(data, boots, null, 40, { top: 99 });
    // "Reduced ignite duration on you" is filler (guide S1 19:42): Omen of Light removes just that one.
    const lightPlain = plain.options.find((o) => o.kind === "light_exalt");
    if (lightPlain) expect(lightPlain.replaces.join(" ")).toMatch(/Ignite/);
    // Mark the weak Strength suffix as the desecrated one (and drop the other desecrated mod).
    const item = {
      ...boots,
      explicits: boots.explicits
        .filter((m) => !m.desecrated)
        .map((m) => (/Strength/.test(m.lines.join(" ")) ? { ...m, desecrated: true } : m)),
    };
    const rep = improveItem(data, item, null, 40, { top: 99 });
    const light = rep.options.find((o) => o.kind === "light_exalt");
    expect(light).toBeDefined();
    expect(light!.steps[0]!.omens).toContain("Omen of Light");
    expect(light!.replaces.join(" ")).toMatch(/Strength/);
  });

  it("magic items: essences and orbs the item level allows", () => {
    const item = parseItemText(MagicItem, data); // item level 32
    const rep = improveItem(data, item, null, 40, { top: 99 });
    expect(rep.options.some((o) => o.kind === "essence")).toBe(true);
    // Perfect Regal (min mod level 50) cannot be used on item level 32.
    expect(rep.options.some((o) => o.steps.some((s) => s.key === "regal_perfect"))).toBe(false);
    for (const o of rep.options) checkStats(o);
  });

  it("rates a jewellery item with its class weights", () => {
    const rep = improveItem(data, parseItemText(RareWithImplicit, data), null, 60);
    const res = rep.ratings.find((r) => /Cold Resistance/.test(r.mod.lines.join(" ")))!;
    expect(res.weight).toBe(1); // resistances matter on rings (low tier here)
    expect(res.reason).toBe("low_tier");
    const filler = rep.ratings.find((r) => /Light Radius/.test(r.mod.lines.join(" ")))!;
    expect(filler.reason).toBe("filler");
    expect(rep.options.length).toBeGreaterThan(0);
  });

  it("leaves a strong item alone", () => {
    const rep = improveItem(data, parseItemText(HighDamageRareItem, data), null, 60);
    expect(rep.verdict).toBe("good");
    expect(rep.options).toHaveLength(0);
    // Crossbow "Loads 2 additional bolts" is not a bad mod.
    expect(rep.ratings.filter((r) => r.bad)).toHaveLength(0);
  });

  it("refuses corrupted items", () => {
    const item = { ...parseItemText(RareWithImplicit, data), corrupted: true };
    expect(improveItem(data, item, null, 20).verdict).toBe("not_craftable");
  });

  it("stays fast enough for the overlay", () => {
    const item = parseItemText(RareItem, data);
    improveItem(data, item, null); // warm caches
    const t0 = performance.now();
    improveItem(data, item, null);
    expect(performance.now() - t0).toBeLessThan(1000); // ~100 ms here; generous for slow CI
  });

  describe("items that already have a Fractured or unrevealed mod", () => {
    const fracture = (text: string, header: string) => text.replace(`{ ${header}`, `{ Fractured ${header}`);

    it("a good Fractured mod: crafting base, no Forgemark/Bloodmark offered", () => {
      const item = parseItemText(fracture(Boots, 'Prefix Modifier "Fleet"'), data);
      expect(item.explicits.find((m) => m.fractured)?.lines.join(" ")).toMatch(/Movement Speed/);
      const rep = improveItem(data, item, null, 60, { top: 99 });
      expect(rep.notes).toContain("fractured_good");
      expect(rep.notes).toContain("no_marks");
      expect(rep.options.some((o) => o.steps.some((s) => s.key.startsWith("mark:") || s.key.startsWith("blood:")))).toBe(false);
      expect(rep.options.length).toBeGreaterThan(0);
      expect(rep.options.every((o) => !o.replaces.join(" ").includes("Movement Speed"))).toBe(true);
      for (const o of rep.options) checkStats(o);
    });

    it("a weak Fractured mod: flagged as permanent, never offered for replacement", () => {
      const item = parseItemText(fracture(Boots, 'Suffix Modifier "of the Wrestler"'), data);
      const rep = improveItem(data, item, null, 60, { top: 99 });
      expect(rep.notes).toContain("fractured_bad");
      expect(rep.ratings.find((r) => r.mod.fractured)?.reason).toBe("fractured");
      for (const o of rep.options) expect(o.replaces.join(" ")).not.toMatch(/Strength/);
    });

    it("an unrevealed desecrated mod: reveal first (pinned, can't be 'worse')", () => {
      const text = Boots.replace(/\{ Desecrated Suffix Modifier "of Amanamu"[^\n]*\n[^\n]*\n/, "Desecrated Suffix\n");
      const item = parseItemText(text, data);
      expect(item.explicits.some((m) => m.unrevealed && m.desecrated)).toBe(true);
      const rep = improveItem(data, item, null, 60, { top: 99 });
      expect(rep.notes).toContain("unrevealed");
      expect(rep.options[0]!.kind).toBe("reveal");
      expect(rep.options[0]!.steps[0]!.omens).toEqual([]);
      expect(rep.options.filter((o) => o.kind === "reveal").every((o) => o.pWorse === 0)).toBe(true);
      expect(rep.options.some((o) => o.kind === "reveal" && o.steps[0]!.omens.includes("Omen of Abyssal Echoes"))).toBe(true);
    });
  });

  it("simulator: Fracturing Orb locks one revealed non-desecrated mod; reveal replaces the hidden mod", () => {
    const item = parseItemText(Boots, data);
    const base = data.basesById.get(item.baseId!)!;
    const target = { name: "t", baseId: base.id, itemLevel: 60, mods: [] };
    for (let i = 0; i < 20; i++) {
      const out = applyStep(data, base, item, { key: "fracture", omens: [] }, target, rng(i))!;
      const fr = out.explicits.filter((m) => m.fractured);
      expect(fr).toHaveLength(1);
      expect(fr[0]!.desecrated).toBe(false);
      // A second Fracturing Orb is refused.
      expect(applyStep(data, base, out, { key: "fracture", omens: [] }, target, rng(i))).toBeNull();
    }
    const hiddenText = Boots.replace(/\{ Desecrated Suffix Modifier "of Amanamu"[^\n]*\n[^\n]*\n/, "Desecrated Suffix\n");
    const hidden = parseItemText(hiddenText, data);
    const revealed = applyStep(data, base, hidden, { key: "reveal", omens: [] }, target, rng(3))!;
    expect(revealed.explicits.some((m) => m.unrevealed)).toBe(false);
    expect(revealed.explicits.filter((m) => m.desecrated && m.side === "suffix" && m.modId)).toHaveLength(1);
    expect(revealed.explicits).toHaveLength(hidden.explicits.length);
  });

  describe("money check (is it worth it?)", () => {
    it("worthOf: profit = pBetter x gain - pWorse x value now - cost; null without prices", () => {
      expect(worthOf({ pBetter: 0.5, pWorse: 0.1, cost: 0.2 }, 1, 3)!.ev).toBeCloseTo(0.5 * 2 - 0.1 * 1 - 0.2);
      expect(worthOf({ pBetter: 0.5, pWorse: 0.1, cost: 0.2 }, 1, 3)!.verdict).toBe("worth");
      expect(worthOf({ pBetter: 0.2, pWorse: 0.3, cost: 0.5 }, 2, 3)!.verdict).toBe("not_worth");
      expect(worthOf({ pBetter: 0.5, pWorse: 0, cost: null }, 1, 3)).toBeNull();
      expect(worthOf({ pBetter: 0.5, pWorse: 0, cost: 1 }, 1, null)).toBeNull();
    });

    it("value stats: the good mods only, trade-searchable lines (same shape as copied lines)", () => {
      const item = parseItemText(Boots, data);
      const rep = improveItem(data, item, null, 60);
      const lines = rep.valueStats.map((s) => s.line).join(" | ");
      expect(lines).toMatch(/Movement Speed/);
      expect(lines).not.toMatch(/Strength|Ignite/); // weak mods don't add value
      expect(rep.valueStats.find((s) => /Movement/.test(s.line))!.min).toBe(18); // 90% of 20
    });

    it("simulated mods: range replaced by its low end, shape matches the copied line", () => {
      const base = data.findBase("Rough Greaves")!;
      const life = [...data.ladders(base).values()].find((l) => l[0]!.type === "IncreasedLife")![0]!;
      const [st] = valueStatsOf(data, { modId: life.id, side: life.side, name: life.name, tier: 1, tags: [], lines: [], values: [], fractured: false, desecrated: false, crafted: false, unrevealed: false });
      expect(st!.line).not.toMatch(/[()[\]]/);
      expect(statShape(st!.line)).toBe(statShape("+52(50-59) to maximum Life"));
      expect(st!.min).toBe(life.stats[0]!.min);
    });

    it("options carry the likely better result to price", () => {
      const rep = improveItem(data, parseItemText(Boots, data), null, 60, { top: 99 });
      const o = rep.options.find((x) => x.pBetter > 0.2)!;
      expect(o.successStats?.length).toBeGreaterThan(rep.valueStats.length - 1);
      expect(o.successStats!.some((s) => /Movement Speed/.test(s.line))).toBe(true);
    });
  });
});

describe("Bloodforged mods", () => {
  it("count as neutral unless they are gem levels", () => {
    const amu = data.findBase("Gold Amulet")!;
    const cq = data.modsForBase(amu).filter((m) => m.domain === "conquerors");
    const blind = cq.find((m) => m.type === "BlindOnWarcry")!;
    const gems = cq.find((m) => m.type === "GlobalIncreaseWarcrySkillGemLevel")!;
    expect(familyWeight(blind, new Set(), "Amulet")).toBe(0.5);
    expect(familyWeight(gems, new Set(), "Amulet")).toBeGreaterThanOrEqual(0.7);
  });

  it("a Bloodmark is only 'better' when the Bloodforged mod is a good one", () => {
    // Rare ring: fire res and life, a Light Radius filler suffix to Bloodmark.
    const base = data.findBase("Gold Ring")!;
    const lad = [...data.ladders(base).values()];
    const pick = (type: string) => lad.find((l) => l[0]!.type === type && l[0]!.domain === "item")![0]!;
    const explicits = ["FireResistance", "IncreasedLife", "LightRadiusAndManaRegeneration"].map((ty) => {
      const d = pick(ty);
      return { modId: d.id, side: d.side, name: d.name, tier: 1, tags: d.tags, lines: [d.text], values: [], fractured: false, desecrated: false, crafted: false, unrevealed: false };
    });
    const ring = { itemClass: base.itemClass, rarity: "Rare", name: "T", baseName: base.name, baseId: base.id, itemLevel: 82, quality: 0, sockets: 0, corrupted: false, doubleCorrupted: false, sanctified: false, mirrored: false, fracturedItem: false, unidentified: false, implicits: [], enchants: [], runeLines: [], explicits, advanced: true, warnings: [] } as unknown as ItemState;
    const blood = improveItem(data, ring, null, 200, { top: 40 }).options.filter((o) => o.kind === "bloodmark");
    expect(blood.length).toBeGreaterThan(0);
    for (const o of blood) {
      expect(o.pBetter).toBeLessThan(1);
      expect(o.pBetter).toBeLessThanOrEqual(o.pGood + 1e-9);
    }
  });
});

describe("white bases", () => {
  it("points a normal base to the recipes instead of calling it unchangeable", () => {
    const white = `Item Class: Boots
Rarity: Normal
Vaal Greaves
--------
Item Level: 82
`;
    const rep = improveItem(data, parseItemText(white, data), null);
    expect(rep.verdict).toBe("not_craftable");
    expect(rep.notes).toEqual(["white_base"]);
  });
});

describe("option filters", () => {
  it("never suggests a try that is more likely to make the item worse", () => {
    for (const lvl of ["60", "80"]) {
      const rep = improveItem(data, parseItemText(Boots.replace("Item Level: 60", `Item Level: ${lvl}`), data), null, 200, { top: 40 });
      for (const o of rep.options) if (o.kind !== "reveal") expect(o.pBetter, o.kind).toBeGreaterThanOrEqual(o.pWorse);
    }
  });
});

describe("quality tip", () => {
  it("suggests the right quality currency below 20%", () => {
    const boots = parseItemText(Boots, data);
    expect(improveItem(data, { ...boots, quality: 0 }, null).quality).toEqual({ item: "Armourer's Scrap", now: 0, boosts: "defences" });
    expect(improveItem(data, { ...boots, quality: 20 }, null).quality).toBeNull();
    expect(improveItem(data, { ...boots, quality: 5, corrupted: true }, null).quality).toBeNull();
  });
});

describe("magic item with a weak mod", () => {
  it("offers Annul (side omen removes the weak mod) then Augment", () => {
    const base = data.findBase("Gold Ring")!;
    const lad = [...data.ladders(base).values()];
    const top = (type: string) => lad.find((l) => l[0]!.type === type && l[0]!.domain === "item")![0]!;
    const explicits = ["IncreasedLife", "LightRadiusAndManaRegeneration"].map((ty) => {
      const d = top(ty);
      return { modId: d.id, side: d.side, name: d.name, tier: 1, tags: d.tags, lines: [d.text], values: [], fractured: false, desecrated: false, crafted: false, unrevealed: false };
    });
    const ring = { itemClass: base.itemClass, rarity: "Magic", name: "T", baseName: base.name, baseId: base.id, itemLevel: 82, quality: 0, sockets: 0, corrupted: false, doubleCorrupted: false, sanctified: false, mirrored: false, fracturedItem: false, unidentified: false, implicits: [], enchants: [], runeLines: [], explicits, advanced: true, warnings: [] } as unknown as ItemState;
    const opts = improveItem(data, ring, null, 200, { top: 40 }).options.filter((o) => o.kind === "annul_aug");
    const sure = opts.find((o) => o.steps[0]!.omens.length);
    expect(sure?.replaces).toHaveLength(1);
    expect(sure!.pWorse).toBe(0);
  });
});

describe("catalyst tip", () => {
  it("picks the catalyst that matches the ring's good mods", () => {
    const base = data.findBase("Gold Ring")!;
    const lad = [...data.ladders(base).values()];
    const top = (type: string) => lad.find((l) => l[0]!.type === type && l[0]!.domain === "item")![0]!;
    const explicits = ["IncreasedLife", "FireResistance"].map((ty) => {
      const d = top(ty);
      return { modId: d.id, side: d.side, name: d.name, tier: 1, tags: d.tags, lines: [d.text], values: [], fractured: false, desecrated: false, crafted: false, unrevealed: false };
    });
    const ring = { itemClass: base.itemClass, rarity: "Rare", name: "T", baseName: base.name, baseId: base.id, itemLevel: 82, quality: 0, sockets: 0, corrupted: false, doubleCorrupted: false, sanctified: false, mirrored: false, fracturedItem: false, unidentified: false, implicits: [], enchants: [], runeLines: [], explicits, advanced: true, warnings: [] } as unknown as ItemState;
    const q = improveItem(data, ring, null).quality!;
    expect(q.boosts).toBe("mods");
    expect(q.item).toMatch(/Catalyst$/);
    expect(q.mods!.length).toBeGreaterThan(0);
  });
});

describe("mods the user keeps", () => {
  it("are not weak, not replaced, and options that remove them count as worse", () => {
    const boots = parseItemText(Boots, data);
    const str = improveItem(data, boots, null).ratings.find((r) => /Strength/.test(r.mod.lines.join(" ")))!;
    expect(str.bad).toBe(true);
    const rep = improveItem(data, boots, null, 200, { top: 40, keep: [str.family!] });
    const kept = rep.ratings.find((r) => r.family === str.family)!;
    expect(kept.kept).toBe(true);
    expect(kept.bad).toBe(false);
    expect(kept.score).toBe(str.score); // not upgraded to "good"
    for (const o of rep.options) expect(o.replaces.join(" ")).not.toMatch(/Strength/);
    // A random removal on the suffix side can now hit something the user wants.
    const erase = rep.options.find((o) => o.kind === "chaos_erasure" && o.steps[0]!.omens.some((x) => /Dextral/.test(x)));
    if (erase) expect(erase.pWorse).toBeGreaterThan(0);
  });
});

describe("unidentified items", () => {
  it("asks to identify first instead of treating the item as empty", () => {
    const text = `Item Class: Boots
Rarity: Rare
Vaal Greaves
--------
Item Level: 82
--------
Unidentified
`;
    const rep = improveItem(data, parseItemText(text, data), null);
    expect(rep.notes).toEqual(["unidentified"]);
    expect(rep.options).toEqual([]);
  });
});

describe("advanced copy with names that don't match the values", () => {
  it("resolves by stat text and rolled value, like a plain copy", () => {
    const adv = parseItemText(Boots, data);
    const plain = parseItemText(Boots.split("\n").filter((l) => !l.startsWith("{")).map((l) => l.replace(/\(\d+-\d+\)/g, "")).join("\n"), data);
    const ids = (it: typeof adv) => it.explicits.filter((m) => !m.desecrated).map((m) => m.modId).sort();
    expect(ids(adv).filter((x) => !/Abyss/.test(x ?? ""))).toEqual(ids(plain).filter((x) => !/Abyss/.test(x ?? "")));
    const armour = adv.explicits.find((m) => /to Armour/.test(m.lines[0] ?? ""))!;
    expect(data.modsById.get(armour.modId!)!.text).not.toMatch(/increased/);
  });
});

describe("Divine Orb tip", () => {
  it("reads where a roll sits in its range", async () => {
    const { rollPosition } = await import("../src/engine/improve");
    expect(rollPosition(["169(155-169)% increased Physical Damage"])).toBe(1);
    expect(rollPosition(["155(155-169)% increased Physical Damage"])).toBe(0);
    expect(rollPosition(["Adds 30(30-40) to 65(55-65) Physical Damage"])).toBeCloseTo(0.5);
    expect(rollPosition(["+52 to maximum Life"])).toBeNull();
  });
  it("lists good mods that rolled low", () => {
    const low = Boots.replace("20% increased Movement Speed", "20% increased Movement Speed").replace('{ Prefix Modifier "Fleet" (Tier: 3) — Speed }\n20% increased Movement Speed', '{ Prefix Modifier "Fleet" (Tier: 3) — Speed }\n20(20-25)% increased Movement Speed');
    const rep = improveItem(data, parseItemText(low, data), null);
    expect(rep.lowRolls.map((x) => x.label).join()).toMatch(/Movement Speed/);
  });
});

describe("improve: mods the user doesn't need", () => {
  const Doom = (last: string) => `Item Class: Amulets
Rarity: Rare
Doom Medallion
Lapis Amulet
--------
Item Level: 82
--------
+14 to Intelligence (implicit)
--------
45% increased maximum Energy Shield
+60 to maximum Mana
+50 to Spirit
+3 to Level of all Melee Skills
+32% to Fire Resistance
${last}
`;
  const keep = ["GlobalIncreaseMeleeSkillGemLevel", "BaseSpirit"];
  const drop = ["FireResistance", "GlobalEnergyShieldPercent"];

  it("rates dropped families as unwanted and marks every weak mod in one Reforge", () => {
    const item = parseItemText(Doom("12% of Damage taken Recouped as Mana"), data);
    const plain = improveItem(data, item, null, 400, { top: 99, keep });
    expect(plain.ratings.find((r) => r.family === "FireResistance")?.bad).toBe(false);
    const rep = improveItem(data, item, null, 400, { top: 99, keep, drop });
    for (const f of drop) {
      const r = rep.ratings.find((x) => x.family === f)!;
      expect(r.bad).toBe(true);
      expect(r.dropped).toBe(true);
      expect(r.reason).toBe("unwanted");
    }
    // Keep wins over drop.
    const both = improveItem(data, item, null, 400, { top: 99, keep, drop: [...drop, "BaseSpirit"] });
    expect(both.ratings.find((r) => r.family === "BaseSpirit")?.kept).toBe(true);
    const all = rep.options.find((o) => o.kind === "forgemark_all");
    expect(all).toBeTruthy();
    expect(all!.replaces!.length).toBeGreaterThanOrEqual(3);
    expect(all!.permanent).toBe(true);
    for (const o of rep.options) checkStats(o);
    // Brick risk: only on permanent options, and marking more weak mods risks more Fractured junk.
    for (const o of rep.options) {
      if (o.permanent) expect(o.brickRisk).toBeGreaterThanOrEqual(0);
      else expect(o.brickRisk).toBeUndefined();
    }
    const one = rep.options.find((o) => o.kind === "forgemark_prefix" || o.kind === "forgemark_suffix")!;
    expect(all!.brickRisk!).toBeGreaterThan(one.brickRisk!);
  });

  it("warns when another Chaos Whittling would remove a good mod", () => {
    const item = parseItemText(Doom("+30 to Strength"), data);
    const rep = improveItem(data, item, null, 400, { top: 99, keep, drop });
    const w = rep.options.find((o) => o.kind === "chaos_whittling");
    expect(w?.whittleNext).toBeTruthy();
  });

  it("says to exalt before the one-time Reforge while slots are open", () => {
    const item = parseItemText(Doom("").replace("+32% to Fire Resistance\n", ""), data);
    const rep = improveItem(data, item, null, 400, { top: 99, keep, drop });
    expect(rep.options.some((o) => o.kind.startsWith("forgemark"))).toBe(true);
    expect(rep.notes).toContain("exalt_before_forgemark");
  });

  it("offers Greater + side Annulment when two weak mods share a full side", () => {
    // Spirit fractured: the two other prefixes are the only removable ones, so both go for sure.
    const item = parseItemText(Doom("12% of Damage taken Recouped as Mana").replace("+50 to Spirit", "+50 to Spirit (fractured)"), data);
    const mana = improveItem(data, item, null, 50).ratings.find((r) => /maximum Mana/.test(r.mod.lines.join(" ")))!.family!;
    const rep = improveItem(data, item, null, 400, { top: 99, keep, drop: [...drop, mana] });
    const two = rep.options.find((o) => o.kind === "annul2_exalt2");
    expect(two).toBeDefined();
    expect(two!.steps[0]!.omens).toEqual(["Omen of Sinistral Annulment", "Omen of Greater Annulment"]);
    expect(two!.steps[1]!.omens).toEqual(["Omen of Sinistral Exaltation", "Omen of Greater Exaltation"]);
    expect(two!.replaces?.length).toBe(2);
  });

  it("Greater Annulment removes two mods of the chosen side only", () => {
    const item = parseItemText(Doom("12% of Damage taken Recouped as Mana"), data);
    const base = data.basesById.get(item.baseId!)!;
    for (let i = 1; i <= 20; i++) {
      const out = applyStep(data, base, item, { key: "annul", omens: ["Omen of Sinistral Annulment", "Omen of Greater Annulment"] }, null as never, rng(i))!;
      expect(out.explicits.filter((m) => m.side === "prefix").length).toBe(1);
      expect(out.explicits.filter((m) => m.side === "suffix").length).toBe(3);
    }
  });
});
