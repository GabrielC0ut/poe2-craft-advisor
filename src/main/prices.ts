/**
 * Fetches currency prices from poe.ninja on the player's PC (no server needed).
 * poe.ninja caches responses for 30 minutes, so refreshing faster gains nothing.
 */
import { app } from "electron";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { PriceSnapshot } from "../engine/prices";
import { fetchPrices } from "./priceFetch";
export { fetchLeagues } from "./priceFetch";

const REFRESH_MS = 30 * 60 * 1000;

const cacheFile = () => path.join(app.getPath("userData"), "prices.json");

export class PriceService {
  private snap: PriceSnapshot | null = null;
  private timer: NodeJS.Timeout | null = null;
  constructor(private league: string, private onUpdate: (s: PriceSnapshot) => void) {
    try {
      const cached = JSON.parse(readFileSync(cacheFile(), "utf8")) as PriceSnapshot;
      if (cached.league === league) this.snap = cached;
    } catch {
      /* no cache yet */
    }
  }
  get current(): PriceSnapshot | null {
    return this.snap;
  }
  async refresh(): Promise<PriceSnapshot | null> {
    try {
      this.snap = await fetchPrices(this.league);
      writeFileSync(cacheFile(), JSON.stringify(this.snap));
      this.onUpdate(this.snap);
    } catch (e) {
      console.warn("price refresh failed", e);
    }
    return this.snap;
  }
  setLeague(league: string) {
    if (league === this.league) return;
    this.league = league;
    this.snap = null;
    void this.refresh();
  }
  start() {
    const stale = !this.snap || Date.now() - Date.parse(this.snap.fetchedAt) > REFRESH_MS;
    if (stale) void this.refresh();
    this.timer = setInterval(() => void this.refresh(), REFRESH_MS);
  }
  stop() {
    if (this.timer) clearInterval(this.timer);
  }
}
