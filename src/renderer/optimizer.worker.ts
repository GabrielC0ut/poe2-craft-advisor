/// <reference lib="webworker" />
import raw from "../../data/generated/engine-data.json";
import { GameData, type EngineData } from "../engine";
import { simulateRoute, STRATEGIES, type RouteResult } from "../engine/simulate";
import type { PriceSnapshot } from "../engine/prices";
import type { Target } from "../engine/target";

const data = new GameData(raw as unknown as EngineData);

self.onmessage = (e: MessageEvent<{ target: Target; prices: PriceSnapshot | null; runs: number; only?: string[]; maxActions?: number }>) => {
  const { target, prices, runs, only, maxActions = 150 } = e.data;
  const results: RouteResult[] = [];
  const list = only ? STRATEGIES.filter((s) => only.includes(s.name)) : STRATEGIES;
  list.forEach((s, i) => {
    results.push(simulateRoute(data, target, prices, s, { runs, maxActions, seed: 1 + i }));
    (self as unknown as Worker).postMessage({ type: "progress", done: i + 1, total: list.length, partial: results });
  });
  results.sort((a, b) => {
    if ((a.successRate >= 0.5) !== (b.successRate >= 0.5)) return a.successRate >= 0.5 ? -1 : 1;
    return (a.meanCost ?? Infinity) / Math.max(a.successRate, 0.01) - (b.meanCost ?? Infinity) / Math.max(b.successRate, 0.01);
  });
  (self as unknown as Worker).postMessage({ type: "done", results });
};
