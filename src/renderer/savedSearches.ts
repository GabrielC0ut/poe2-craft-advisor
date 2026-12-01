/**
 * Saved price checks with optional price alerts. Re-checked while the app is open
 * (one search at a time, every 20 minutes at most, the trade site's limits respected in main).
 */
import { useEffect, useState } from "react";
import { savedLeague } from "./priceStore";

export interface SavedSearch {
  id: string;
  name: string;
  baseName: string;
  req: unknown; // PriceCheckRequest sent to main
  alertBelow: number | null; // Divine
  last: { cheapest: number | null; typical: number | null; total: number; at: string } | null;
  alerted?: string; // ISO time of the last alert
}

const KEY = "savedSearches";
const EVENT = "saved-searches-changed";

export function loadSaved(): SavedSearch[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]") as SavedSearch[];
  } catch {
    return [];
  }
}
function store(list: SavedSearch[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event(EVENT));
}
export function saveSearch(s: Omit<SavedSearch, "id" | "last" | "alertBelow">) {
  store([{ ...s, id: `s${Date.now()}`, last: null, alertBelow: null }, ...loadSaved()]);
}
export function updateSaved(id: string, patch: Partial<SavedSearch>) {
  store(loadSaved().map((x) => (x.id === id ? { ...x, ...patch } : x)));
}
export function deleteSaved(id: string) {
  store(loadSaved().filter((x) => x.id !== id));
}
export function useSaved(): SavedSearch[] {
  const [list, setList] = useState(loadSaved);
  useEffect(() => {
    const on = () => setList(loadSaved());
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  return list;
}

interface Ans {
  ok: boolean;
  total?: number;
  median?: number | null;
  listings?: Array<{ divine: number | null }>;
}

/** Runs one saved search and stores the result; fires a desktop notification on an alert hit. */
export async function runSaved(s: SavedSearch): Promise<void> {
  const api = window.advisor;
  if (!api?.priceCheck) return;
  const a = (await api.priceCheck(savedLeague(), s.req)) as Ans;
  if (!a.ok) return;
  const cheapest = a.listings?.map((l) => l.divine).find((x): x is number => x !== null) ?? null;
  const last = { cheapest, typical: a.median ?? null, total: a.total ?? 0, at: new Date().toISOString() };
  const hit = s.alertBelow !== null && cheapest !== null && cheapest <= s.alertBelow;
  updateSaved(s.id, { last, ...(hit ? { alerted: last.at } : {}) });
  if (hit && "Notification" in window) {
    try {
      new Notification("PoE2 Craft Advisor", { body: `${s.name}: ${cheapest!.toFixed(2)} div ≤ ${s.alertBelow} div` });
    } catch {
      /* notifications unavailable */
    }
  }
}

const EVERY_MS = 20 * 60_000;
let started = false;
/** Background re-checks while the app runs: the stalest saved search, one at a time. */
export function startSavedChecks() {
  if (started || !window.advisor?.priceCheck) return;
  started = true;
  const tick = async () => {
    const due = loadSaved()
      .filter((s) => !s.last || Date.now() - Date.parse(s.last.at) > EVERY_MS)
      .sort((a, b) => Date.parse(a.last?.at ?? "0") - Date.parse(b.last?.at ?? "0"))[0];
    if (due) await runSaved(due).catch(() => undefined);
  };
  setInterval(() => void tick(), 60_000);
}
