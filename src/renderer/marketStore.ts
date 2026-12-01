import { useEffect, useState } from "react";
import type { StatFilterSpec } from "../engine";
import type { TradeAnswer } from "./main";
import { savedLeague } from "./priceStore";

/** Market lookups shared across tabs (key -> answer). Button-driven only. */
const cache = new Map<string, TradeAnswer>();
const checkedAt = new Map<string, number>();
const FRESH_MS = 10 * 60 * 1000;
const AUTO_GAP_MS = 15 * 1000;
let lastAuto = 0;
let autoQueue: Promise<unknown> = Promise.resolve();
const EVENT = "market-changed";

export function marketKey(baseName: string, filters: StatFilterSpec[]): string {
  return `${baseName}|${filters.map((f) => `${f.line}>${f.min}`).join(";")}`;
}

export async function checkMarket(baseName: string, filters: StatFilterSpec[]): Promise<TradeAnswer> {
  const key = marketKey(baseName, filters);
  const api = window.advisor;
  const ans: TradeAnswer = api
    ? await api.searchTrade(savedLeague(), baseName, filters)
    : { ok: false, error: "desktop-only" };
  cache.set(key, ans);
  checkedAt.set(key, Date.now());
  window.dispatchEvent(new Event(EVENT));
  return ans;
}

/**
 * Automatic lookups for the guide (desktop only): skipped when a fresh answer exists,
 * queued one at a time with at least 15 s between them, so the trade site's limits hold.
 */
export function autoCheck(baseName: string, filters: StatFilterSpec[]): void {
  if (!window.advisor || !filters.length) return;
  const key = marketKey(baseName, filters);
  if (Date.now() - (checkedAt.get(key) ?? 0) < FRESH_MS) return;
  checkedAt.set(key, Date.now()); // reserve: avoid duplicate queueing
  autoQueue = autoQueue.then(async () => {
    const wait = lastAuto + AUTO_GAP_MS - Date.now();
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    lastAuto = Date.now();
    await checkMarket(baseName, filters);
  });
}

export function useMarket(key: string): TradeAnswer | undefined {
  const [, bump] = useState(0);
  useEffect(() => {
    const on = () => bump((n) => n + 1);
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  return cache.get(key);
}
