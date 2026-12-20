import { describe, expect, it } from "vitest";
import { FARMS, FARMS_UPDATED, FARM_BASICS, FARM_CHAIN, FARM_VIDEOS, farmDropValues } from "../src/engine/farms";

describe("farm guide data", () => {
  it("every farm names a mechanic with an icon and the update date is ISO", () => {
    const icons = ["expedition", "abyss", "boss", "ritual", "breach", "sekhemas", "delirium", "generic", "incursion", "conquerors"];
    for (const f of FARMS) expect(icons).toContain(f.mechanic);
    expect(FARMS_UPDATED).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("has unique ids, tiers in tier-list order and both languages filled", () => {
    expect(new Set(FARMS.map((f) => f.id)).size).toBe(FARMS.length);
    const order = "SABCD";
    const tiers = FARMS.map((f) => order.indexOf(f.tier));
    expect(tiers).toEqual([...tiers].sort((a, b) => a - b));
    const texts = [...FARM_BASICS, ...FARM_CHAIN, ...FARMS.flatMap((f) => [f.idea, ...f.setup, ...f.loop, ...(f.notes ?? [])])];
    for (const b of texts) {
      expect(b.en.trim()).not.toBe("");
      expect(b.pt.trim()).not.toBe("");
    }
  });

  it("links are https and every farm cites a source", () => {
    for (const f of FARMS) expect(f.sources.length).toBeGreaterThan(0);
    const urls = [...FARMS.flatMap((f) => [...f.sources, ...f.videos].map((l) => l.url)), ...FARM_VIDEOS.map((v) => v.url)];
    for (const u of urls) expect(u).toMatch(/^https:\/\//);
  });

  it("sorts drops by live value and keeps unpriced ones last", () => {
    const f = FARMS.find((x) => x.id === "citadels")!;
    const rows = farmDropValues(f, { "Origin Core": { divine: 3 }, "Weathered Crisis Fragment": { divine: 2 } });
    expect(rows[0]).toEqual({ name: "Origin Core", divine: 3 });
    expect(rows[1]?.name).toBe("Weathered Crisis Fragment");
    expect(rows.at(-1)!.divine).toBeNull();
  });
});
