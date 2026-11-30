import { useEffect, useState } from "react";
import type { PriceSnapshot } from "../engine";

const LEAGUE_KEY = "league";

export function savedLeague(): string {
  try {
    return localStorage.getItem(LEAGUE_KEY) || "Forbidden Rites";
  } catch {
    return "Forbidden Rites";
  }
}

export function chooseLeague(league: string): void {
  try {
    localStorage.setItem(LEAGUE_KEY, league);
  } catch {
    /* ignore */
  }
  void window.advisor?.setLeague(league);
}

/** Latest price snapshot from the main process (null in a plain browser or before the first fetch). */
export function usePrices(): PriceSnapshot | null {
  const [snap, setSnap] = useState<PriceSnapshot | null>(null);
  useEffect(() => {
    const api = window.advisor;
    if (!api) return;
    void api.setLeague(savedLeague());
    void api.getPrices().then((s) => s && setSnap(s));
    return api.onPrices(setSnap);
  }, []);
  return snap;
}
