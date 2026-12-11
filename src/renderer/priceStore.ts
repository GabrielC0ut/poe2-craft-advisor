import { useEffect, useState } from "react";
import type { PriceSnapshot } from "../engine";

const LEAGUE_KEY = "league";
const DEFAULT_LEAGUE = "Conquerors of Wraeclast";

export function savedLeague(): string {
  try {
    return localStorage.getItem(LEAGUE_KEY) || DEFAULT_LEAGUE;
  } catch {
    return DEFAULT_LEAGUE;
  }
}

/** The current softcore challenge league in poe.ninja's list (not Standard, Hardcore or old Early Access). */
export function currentChallengeLeague(leagues: string[]): string | null {
  return leagues.find((l) => !/^(HC |Hardcore|SSF|Standard|Early Access)/i.test(l) && !/Hardcore|HC\b|SSF/i.test(l)) ?? null;
}

/**
 * When the saved league has ended (it is no longer listed by poe.ninja), move to the current
 * challenge league, so prices don't stay on a dead league after a new one starts.
 */
export async function followCurrentLeague(): Promise<string> {
  const saved = savedLeague();
  const leagues = (await window.advisor?.getLeagues().catch(() => [])) ?? [];
  if (!leagues.length || leagues.includes(saved)) return saved;
  const next = currentChallengeLeague(leagues);
  if (next) chooseLeague(next);
  return next ?? saved;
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
    void followCurrentLeague();
    void api.getPrices().then((s) => s && setSnap(s));
    return api.onPrices(setSnap);
  }, []);
  return snap;
}
