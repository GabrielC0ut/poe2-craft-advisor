/// <reference lib="webworker" />
import raw from "../../data/generated/engine-data.json";
import { GameData, type EngineData } from "../engine";
import { compareRoutes, maxActionsFor, simulateRoute, strategiesFor, type RouteResult } from "../engine/simulate";
import type { PriceSnapshot } from "../engine/prices";
import type { Target } from "../engine/target";

const data = new GameData(raw as unknown as EngineData);

self.onmessage = (e: MessageEvent<{ target: Target; prices: PriceSnapshot | null; runs: number; only?: string[]; maxActions?: number }>) => {
  const { target, prices, runs, only } = e.data;
  const maxActions = e.data.maxActions ?? maxActionsFor(target);
  const results: RouteResult[] = [];
  const all = strategiesFor(target);
  const list = only ? all.filter((s) => only.includes(s.name)) : all;
  list.forEach((s, i) => {
    results.push(simulateRoute(data, target, prices, s, { runs, maxActions, seed: 1 + i }));
    (self as unknown as Worker).postMessage({ type: "progress", done: i + 1, total: list.length, partial: results });
  });
  results.sort(compareRoutes);
  (self as unknown as Worker).postMessage({ type: "done", results });
};
