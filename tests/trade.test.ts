import { describe, it, expect, vi, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { buildStatIndex, matchTradeStat, sameStat, toListingItem } from "../src/engine/tradeQuery";

afterEach(() => vi.unstubAllGlobals());

function respond(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
}

describe("price check (QA fixes)", () => {
  it("keeps a selected resistance when no pseudo filter exists, and doesn't cache a failed fetch", async () => {
    const bodies: unknown[] = [];
    let fetchCalls = 0;
    vi.stubGlobal("fetch", vi.fn(async (url: string, init?: RequestInit) => {
      if (url.includes("/data/stats")) return respond({ result: [{ id: "explicit", entries: [{ id: "explicit.stat_fire", text: "+#% to Fire Resistance" }] }] });
      if (url.includes("/search/")) {
        bodies.push(JSON.parse(String(init?.body)));
        return respond({ id: "q1", result: ["a", "b"], total: 2 });
      }
      fetchCalls++;
      return fetchCalls === 1 ? respond({ error: "busy" }, 503) : respond({ result: [] });
    }));
    vi.useFakeTimers({ toFake: ["setTimeout"] });
    const { priceCheck } = await import("../src/main/trade");
    const req = { baseName: "Ancestral Tiara", stats: [{ line: "+35% to Fire Resistance", min: 35, max: null, enabled: true }], listing: "any" as const, itemLevelMin: null, corrupted: "any" as const, missing: 0, pseudoRes: true };
    const p1 = expect(priceCheck("Test", req, null)).rejects.toThrow(/503/);
    await vi.runAllTimersAsync();
    await p1;
    const filters = (bodies[0] as { query: { stats: Array<{ filters: unknown[] }> } }).query.stats[0]!.filters;
    expect(filters.length).toBe(1);
    const p2 = priceCheck("Test", req, null);
    await vi.runAllTimersAsync();
    const r2 = await p2;
    expect(r2.cached).toBe(false);
    vi.useRealTimers();
  });
});

describe("trade stat matching (real trade stat texts)", () => {
  const sample = JSON.parse(readFileSync("tests/fixtures/trade-stats-sample.json", "utf8")) as { entries: Array<{ id: string; text: string }> };
  const index = buildStatIndex(sample.entries);
  const id = (text: string) => sample.entries.find((e) => e.text === text)!.id;

  it("item lines with '+' match trade stats written without it", () => {
    expect(matchTradeStat(index, "+52(50-59) to maximum Life", 46)).toEqual({ id: id("# to maximum Life"), value: { min: 46 } });
    expect(matchTradeStat(index, "+12(9-12) to Strength", 10)!.id).toBe(id("# to Strength"));
    expect(matchTradeStat(index, "+30% to Critical Damage Bonus", 27)!.id).toBe(id("#% to Critical Damage Bonus"));
    expect(matchTradeStat(index, "+7 to Level of all Projectile Skills", 6)!.id).toBe(id("# to Level of all Projectile Skills"));
    // Stats the site does write with "+" still match.
    expect(matchTradeStat(index, "+20% Monster Elemental Resistances", 20)!.id).toBe(id("+#% Monster Elemental Resistances"));
  });

  it("'reduced' lines flip to the site's 'increased' stat with a negative bound", () => {
    expect(matchTradeStat(index, "41% reduced Duration of Bleeding on You", 36)).toEqual({ id: id("#% increased Duration of Bleeding on You"), value: { max: -36 } });
    // ...unless the site has the "reduced" stat itself.
    expect(matchTradeStat(index, "37% reduced Ignite Duration on you", 33)).toEqual({ id: id("#% reduced Ignite Duration on you"), value: { min: 33 } });
  });

  it("plural lines match the site's singular wording; radius-jewel stats don't steal plain ones", () => {
    expect(matchTradeStat(index, "Loads 2 additional bolts", 1)!.id).toBe(id("Loads an additional bolt"));
    expect(matchTradeStat(index, "+100 to maximum Life", 100)!.id).not.toBe(id("Small Passive Skills in Radius also grant # to maximum Life"));
    expect(matchTradeStat(index, "Adds 54(37-55) to 94(63-94) Physical Damage", 48)!.id).toBe(id("Adds # to # Physical Damage"));
    expect(matchTradeStat(index, "Something the site doesn't have", 1)).toBeNull();
  });
});

describe("listing hover preview", () => {
  const raw = {
    name: "Doom Stride", typeLine: "Vaal Greaves", rarity: "Rare", ilvl: 81, corrupted: false, icon: "https://web.poecdn.com/x.png",
    properties: [{ name: "Quality", values: [["+20%", 1]] }, { name: "[Armour|Armour]", values: [["412", 1]] }],
    explicitMods: ["30% increased [MovementSpeed|Movement Speed]", "+110 to maximum Life", "+38% to [Resistances|Fire Resistance]"],
    fracturedMods: ["+40% to [Resistances|Cold Resistance]"],
    desecratedMods: ["37% reduced Ignite Duration on you"],
  };
  it("reads the trade item (markup removed, properties as 'Name: value')", () => {
    const it = toListingItem(raw)!;
    expect(it.explicits).toEqual(["30% increased Movement Speed", "+110 to maximum Life", "+38% to Fire Resistance"]);
    expect(it.fractured).toEqual(["+40% to Cold Resistance"]);
    expect(it.properties).toEqual(["Quality: +20%", "Armour: 412"]);
    expect(it.ilvl).toBe(81);
    expect(toListingItem(undefined)).toBeNull();
  });
  it("pairs each listed stat with mine, values ignored", () => {
    const mine = ["20% increased Movement Speed", "+52(50-59) to maximum Life", "+10(9-12) to Strength"];
    expect(sameStat("30% increased Movement Speed", mine)).toBe("20% increased Movement Speed");
    expect(sameStat("+110 to maximum Life", mine)).toBe("+52(50-59) to maximum Life");
    expect(sameStat("+38% to Fire Resistance", mine)).toBeNull();
  });
});
