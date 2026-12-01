import { describe, it, expect, vi, afterEach } from "vitest";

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
