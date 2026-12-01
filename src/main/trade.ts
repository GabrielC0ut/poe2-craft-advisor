/**
 * Official trade site lookups from the player's PC (the site blocks cloud servers).
 * Only on a button press, one search + one fetch, spaced out and following the
 * site's rate-limit headers (docs/PROFIT_FINDER.md §4). Prices are ASKING prices.
 */
import type { PriceSnapshot } from "../engine/prices";
import { statShape } from "../engine/parser";

const UA = "OAuth poe2-craft-advisor/0.1 (contact: github.com/GabrielC0ut/poe2-craft-advisor)";
const BASE = "https://www.pathofexile.com";
let nextAllowed = 0;

async function throttled(url: string, init: RequestInit = {}): Promise<Response> {
  const wait = nextAllowed - Date.now();
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  const res = await fetch(url, { ...init, headers: { "User-Agent": UA, "Content-Type": "application/json", ...(init.headers ?? {}) } });
  // Stay well under the limits: at least 2 s between calls; honour Retry-After.
  const retry = Number(res.headers.get("retry-after") ?? 0);
  nextAllowed = Date.now() + Math.max(2000, retry * 1000);
  return res;
}

let statIndex: Map<string, string> | null = null;
let pseudoIndex: Map<string, string> | null = null;

/** Maps stat shapes ("+# to maximum life") to explicit trade stat ids. */
async function stats(): Promise<Map<string, string>> {
  if (statIndex) return statIndex;
  const res = await throttled(`${BASE}/api/trade2/data/stats`);
  if (!res.ok) throw new Error(`stats: HTTP ${res.status}`);
  const d = (await res.json()) as { result: Array<{ id: string; entries: Array<{ id: string; text: string }> }> };
  statIndex = new Map();
  pseudoIndex = new Map();
  for (const group of d.result) {
    if (group.id === "explicit") for (const e of group.entries) statIndex.set(statShape(e.text), e.id);
    if (group.id === "pseudo") for (const e of group.entries) pseudoIndex.set(e.text.toLowerCase(), e.id);
  }
  return statIndex;
}

export interface StatFilter {
  line: string; // display text, e.g. "+(85-99) to maximum Life" or "+92 to maximum Life"
  min: number | null;
}

export interface TradeResult {
  total: number;
  prices: number[]; // in Divine, cheapest first
  median: number | null;
  url: string;
  unmatched: string[];
}

const CURRENCY_NAMES: Record<string, string> = {
  divine: "Divine Orb",
  exalted: "Exalted Orb",
  chaos: "Chaos Orb",
  regal: "Regal Orb",
  annul: "Orb of Annulment",
  alch: "Orb of Alchemy",
  aug: "Orb of Augmentation",
  transmute: "Orb of Transmutation",
  vaal: "Vaal Orb",
  mirror: "Mirror of Kalandra",
};

const RES = /^\+(\d+(?:\.\d+)?)%? to (Fire|Cold|Lightning|Chaos) Resistance$/i;
const ALL_RES = /^\+(\d+(?:\.\d+)?)%? to all Elemental Resistances$/i;

function findPseudo(words: string[]): string | null {
  if (!pseudoIndex) return null;
  for (const [text, id] of pseudoIndex) if (words.every((w) => text.includes(w))) return id;
  return null;
}

/**
 * "Similar items" search, like the popular overlays: resistances are summed into pseudo
 * totals, other mods use a lower minimum (85% of the roll), and an item may miss one of
 * the mods (count group), so the search finds comparable items, not exact copies.
 */
export async function searchTrade(
  league: string,
  baseName: string,
  filters: StatFilter[],
  prices: PriceSnapshot | null,
  similar = true,
): Promise<TradeResult> {
  const index = await stats();
  const unmatched: string[] = [];
  const statFilters: Array<{ id: string; value: { min?: number }; disabled: boolean }> = [];
  let ele = 0;
  let chaos = 0;
  const rest: StatFilter[] = [];
  for (const f of filters) {
    const clean = f.line.replace(/\([^)]*\)/g, "").trim();
    const r = similar ? RES.exec(clean) : null;
    const a = similar ? ALL_RES.exec(clean) : null;
    if (r) {
      if (r[2]!.toLowerCase() === "chaos") chaos += Number(r[1]);
      else ele += Number(r[1]);
    } else if (a) ele += 3 * Number(a[1]);
    else rest.push(f);
  }
  const eleId = ele ? findPseudo(["total", "elemental resistance"]) : null;
  const chaosId = chaos ? findPseudo(["total", "chaos resistance"]) : null;
  if (ele && eleId) statFilters.push({ id: eleId, value: { min: Math.floor(ele * 0.85) }, disabled: false });
  else if (ele) rest.push(...filters.filter((f) => RES.test(f.line.replace(/\([^)]*\)/g, "").trim()) && !/chaos/i.test(f.line)));
  if (chaos && chaosId) statFilters.push({ id: chaosId, value: { min: Math.floor(chaos * 0.85) }, disabled: false });
  else if (chaos) rest.push(...filters.filter((f) => /chaos resistance/i.test(f.line)));
  filters = rest;
  for (const f of filters) {
    const id = index.get(statShape(f.line));
    if (!id) {
      unmatched.push(f.line);
      continue;
    }
    const min = f.min !== null && similar ? Math.floor(f.min * 0.95) : f.min; // filtersForItem already uses 90%
    statFilters.push({ id, value: min !== null ? { min } : {}, disabled: false });
  }
  // Similar: allow one missing mod when there are 3+ filters.
  const stats2 =
    similar && statFilters.length >= 3
      ? [{ type: "count", value: { min: statFilters.length - 1 }, filters: statFilters }]
      : [{ type: "and", filters: statFilters }];
  const query = {
    query: {
      status: { option: "securable" },
      type: baseName,
      stats: stats2,
      filters: { type_filters: { filters: { rarity: { option: "nonunique" } } }, misc_filters: { filters: { corrupted: { option: "false" } } } },
    },
    sort: { price: "asc" },
  };
  const lg = encodeURIComponent(league);
  const s = await throttled(`${BASE}/api/trade2/search/poe2/${lg}`, { method: "POST", body: JSON.stringify(query) });
  if (!s.ok) throw new Error(`search: HTTP ${s.status}`);
  const sr = (await s.json()) as { id: string; result: string[]; total: number };
  const url = `${BASE}/trade2/search/poe2/${lg}/${sr.id}`;
  const ids = sr.result.slice(0, 10);
  const out: number[] = [];
  if (ids.length) {
    const f = await throttled(`${BASE}/api/trade2/fetch/${ids.join(",")}?query=${sr.id}`);
    if (f.ok) {
      const fr = (await f.json()) as { result: Array<{ listing?: { price?: { amount: number; currency: string } } }> };
      for (const r of fr.result) {
        const p = r.listing?.price;
        if (!p) continue;
        const name = CURRENCY_NAMES[p.currency];
        const unit = p.currency === "divine" ? 1 : name && prices?.items[name]?.divine;
        if (unit) out.push(p.amount * unit);
      }
    }
  }
  out.sort((a, b) => a - b);
  // Median of the cheapest listings, skipping the very cheapest as possible bait.
  const pool = out.length > 3 ? out.slice(1) : out;
  const median = pool.length ? pool[Math.floor(pool.length / 2)]! : null;
  return { total: sr.total, prices: out, median, url, unmatched };
}
