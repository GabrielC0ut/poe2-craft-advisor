/**
 * Official trade site lookups from the player's PC (the site blocks cloud servers).
 * Only on a button press, one search + one fetch, spaced out and following the
 * site's rate-limit headers (docs/PROFIT_FINDER.md §4). Prices are ASKING prices.
 */
import type { PriceSnapshot } from "../engine/prices";
import { buildStatIndex, matchTradeStat, toListingItem, type ListingItem } from "../engine/tradeQuery";

const UA = "OAuth poe2-craft-advisor/0.1 (contact: github.com/GabrielC0ut/poe2-craft-advisor)";
const BASE = "https://www.pathofexile.com";
let nextAllowed = 0;
/** Seconds to wait from the site's x-rate-limit headers (rules like "8:10:60", state "3:10:0"). */
function waitFromHeaders(h: Headers): number {
  const rules = h.get("x-rate-limit-rules");
  if (!rules) return 0;
  let wait = 0;
  for (const rule of rules.split(",")) {
    const limits = (h.get(`x-rate-limit-${rule.trim()}`) ?? "").split(",");
    const states = (h.get(`x-rate-limit-${rule.trim()}-state`) ?? "").split(",");
    limits.forEach((l, i) => {
      const [max, period] = l.split(":").map(Number);
      const [count, , timeout] = (states[i] ?? "").split(":").map(Number);
      if (timeout) wait = Math.max(wait, timeout);
      else if (max && count !== undefined && count >= max - 1) wait = Math.max(wait, period ?? 0); // one away from the cap: wait out the window
    });
  }
  return wait;
}

async function throttled(url: string, init: RequestInit = {}): Promise<Response> {
  const wait = nextAllowed - Date.now();
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  const res = await fetch(url, { ...init, headers: { "User-Agent": UA, "Content-Type": "application/json", ...(init.headers ?? {}) } });
  // At least 2 s between calls; follow Retry-After and the rate-limit state headers.
  const retry = Number(res.headers.get("retry-after") ?? 0);
  nextAllowed = Date.now() + Math.max(2000, retry * 1000, waitFromHeaders(res.headers) * 1000);
  return res;
}

/** Readable trade errors: the site now asks for a signed-in account for some searches. */
function httpError(what: string, status: number): string {
  if (status === 429) return "rate-limited";
  if (status === 401 || status === 403) return `${what}: HTTP ${status} — the trade site asked for a sign-in. Open the trade link in your browser (signed in) instead.`;
  return `${what}: HTTP ${status}`;
}

/** Seconds until the next trade request may go out (for the UI). */
export function tradeCooldown(): number {
  return Math.max(0, Math.ceil((nextAllowed - Date.now()) / 1000));
}

let statIndex: Map<string, string> | null = null;
let pseudoIndex: Map<string, string> | null = null;

/** Maps stat shapes ("+# to maximum life") to explicit trade stat ids. */
async function stats(): Promise<Map<string, string>> {
  if (statIndex) return statIndex;
  const res = await throttled(`${BASE}/api/trade2/data/stats`);
  if (!res.ok) throw new Error(`stats: HTTP ${res.status}`);
  const d = (await res.json()) as { result: Array<{ id: string; entries: Array<{ id: string; text: string }> }> };
  statIndex = buildStatIndex(d.result.find((g) => g.id === "explicit")?.entries ?? []);
  pseudoIndex = new Map();
  for (const group of d.result) {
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
    const min = f.min !== null && similar ? Math.floor(f.min * 0.95) : f.min; // filtersForItem already uses 90%
    const m = matchTradeStat(index, f.line, min);
    if (!m) {
      unmatched.push(f.line);
      continue;
    }
    statFilters.push({ ...m, disabled: false });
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
  if (!s.ok) throw new Error(httpError("search", s.status));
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

// ---------------------------------------------------------------------------------------------
// Full price check (like Exiled Exchange 2): editable filters, listing details, cached results.

export interface PriceCheckStat {
  line: string;
  min: number | null;
  max: number | null;
  enabled: boolean;
}

export interface PriceCheckRequest {
  baseName: string;
  stats: PriceCheckStat[];
  /** "securable" = instant buyout only; "online" = sellers online; "any". */
  listing: "securable" | "online" | "any";
  itemLevelMin: number | null;
  corrupted: "any" | "false";
  /** Allow this many enabled mods to be missing (count group); 0 = all required. */
  missing: number;
  /** Sum resistances into pseudo totals. */
  pseudoRes: boolean;
}

export interface Listing {
  amount: number;
  currency: string;
  divine: number | null;
  indexed: string;
  instant: boolean;
  online: "online" | "afk" | "offline";
  itemLevel: number | null;
  /** The listed item, for the hover preview. */
  item: ListingItem | null;
}

export interface PriceCheckResult {
  total: number;
  listings: Listing[];
  median: number | null;
  url: string;
  unmatched: string[];
  cached: boolean;
}

const cache = new Map<string, { at: number; res: PriceCheckResult }>();
const CACHE_MS = 5 * 60_000;

export async function priceCheck(league: string, req: PriceCheckRequest, prices: PriceSnapshot | null): Promise<PriceCheckResult> {
  const key = JSON.stringify([league, req]);
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < CACHE_MS) return { ...hit.res, cached: true };

  const index = await stats();
  const unmatched: string[] = [];
  const filters: Array<{ id: string; value: { min?: number; max?: number }; disabled: boolean }> = [];
  let ele = 0;
  let chaos = 0;
  const eleLines: PriceCheckStat[] = [];
  const chaosLines: PriceCheckStat[] = [];
  for (const st of req.stats.filter((x) => x.enabled)) {
    const clean = st.line.replace(/\([^)]*\)/g, "").trim();
    const r = req.pseudoRes ? RES.exec(clean) : null;
    const a = req.pseudoRes ? ALL_RES.exec(clean) : null;
    if (r && st.min !== null) {
      if (r[2]!.toLowerCase() === "chaos") {
        chaos += st.min;
        chaosLines.push(st);
      } else {
        ele += st.min;
        eleLines.push(st);
      }
      continue;
    }
    if (a && st.min !== null) {
      ele += 3 * st.min;
      eleLines.push(st);
      continue;
    }
    const m = matchTradeStat(index, st.line, st.min, st.max);
    if (!m) {
      unmatched.push(st.line);
      continue;
    }
    filters.push({ ...m, disabled: false });
  }
  const eleId = ele ? findPseudo(["total", "elemental resistance"]) : null;
  const chaosId = chaos ? findPseudo(["total", "chaos resistance"]) : null;
  // Use the summed pseudo filter when the site offers it; otherwise search each resistance line
  // on its own. A selected resistance is never dropped silently.
  const addLines = (lines: PriceCheckStat[]) => {
    for (const st of lines) {
      const m = matchTradeStat(index, st.line, st.min);
      if (m) filters.push({ ...m, disabled: false });
      else unmatched.push(st.line);
    }
  };
  if (ele) {
    if (eleId) filters.push({ id: eleId, value: { min: ele }, disabled: false });
    else addLines(eleLines);
  }
  if (chaos) {
    if (chaosId) filters.push({ id: chaosId, value: { min: chaos }, disabled: false });
    else addLines(chaosLines);
  }

  const statsGroup =
    req.missing > 0 && filters.length > req.missing
      ? [{ type: "count", value: { min: filters.length - req.missing }, filters }]
      : [{ type: "and", filters }];
  const misc: Record<string, unknown> = {};
  if (req.corrupted === "false") misc.corrupted = { option: "false" };
  if (req.itemLevelMin) misc.ilvl = { min: req.itemLevelMin };
  const query = {
    query: {
      status: { option: req.listing === "any" ? "any" : req.listing === "online" ? "online" : "securable" },
      type: req.baseName,
      stats: statsGroup,
      filters: { type_filters: { filters: { rarity: { option: "nonunique" } } }, misc_filters: { filters: misc } },
    },
    sort: { price: "asc" },
  };
  const lg = encodeURIComponent(league);
  const s = await throttled(`${BASE}/api/trade2/search/poe2/${lg}`, { method: "POST", body: JSON.stringify(query) });
  if (!s.ok) throw new Error(httpError("search", s.status));
  const sr = (await s.json()) as { id: string; result: string[]; total: number };
  const url = `${BASE}/trade2/search/poe2/${lg}/${sr.id}`;
  const listings: Listing[] = [];
  const ids = sr.result.slice(0, 20);
  for (let i = 0; i < ids.length; i += 10) {
    const f = await throttled(`${BASE}/api/trade2/fetch/${ids.slice(i, i + 10).join(",")}?query=${sr.id}`);
    // A failed fetch must not look like an empty market (and must not be cached).
    if (!f.ok) throw new Error(httpError("fetch", f.status));
    const fr = (await f.json()) as {
      result: Array<{
        listing?: { indexed: string; fee?: number; price?: { amount: number; currency: string }; account?: { online?: { status?: string } | null } };
        item?: Record<string, unknown> & { ilvl?: number };
      } | null>;
    };
    for (const r of fr.result) {
      const p = r?.listing?.price;
      if (!r || !p) continue;
      const name = CURRENCY_NAMES[p.currency];
      const unit = p.currency === "divine" ? 1 : name ? prices?.items[name]?.divine : undefined;
      listings.push({
        amount: p.amount,
        currency: name ?? p.currency,
        divine: unit ? p.amount * unit : null,
        indexed: r.listing!.indexed,
        instant: r.listing!.fee != null,
        online: r.listing!.account?.online ? (r.listing!.account.online.status === "afk" ? "afk" : "online") : "offline",
        itemLevel: r.item?.ilvl ?? null,
        item: toListingItem(r.item),
      });
    }
  }
  const priced = listings.map((l) => l.divine).filter((x): x is number => x !== null).sort((a, b) => a - b);
  const pool = priced.length > 3 ? priced.slice(1, 11) : priced;
  const median = pool.length ? pool[Math.floor(pool.length / 2)]! : null;
  const res: PriceCheckResult = { total: sr.total, listings, median, url, unmatched, cached: false };
  cache.set(key, { at: Date.now(), res });
  return res;
}
