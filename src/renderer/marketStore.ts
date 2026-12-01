import { useEffect, useState } from "react";
import type { StatFilterSpec } from "../engine";
import type { TradeAnswer } from "./main";
import { savedLeague } from "./priceStore";

/** Market lookups shared across tabs (key -> answer). Button-driven only. */
const cache = new Map<string, TradeAnswer>();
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
  window.dispatchEvent(new Event(EVENT));
  return ans;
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
