import { BaseIcon } from "./Icons";
import { useEffect, useMemo, useRef, useState } from "react";
import { audienceShare, filtersForTarget, formatPrice, recipeToTarget, type Recipe } from "../../engine";
import type { RouteResult } from "../../engine/simulate";
import { gameData } from "../gameData";
import { useI18n } from "../i18n/i18n";
import type { StringKey } from "../i18n/strings";
import { checkMarket } from "../marketStore";
import { savedLeague, usePrices } from "../priceStore";
import { saveTarget } from "../targetStore";
import { useAllRecipes } from "../customRecipes";

interface Row {
  r: Recipe;
  share: number | null;
  cost?: number | null; // Divine per finished item (failures included)
  success?: number;
  price?: number | null;
  listed?: number;
  url?: string;
  status: "idle" | "sim" | "market" | "done" | "error";
}

const TOP = 6;
const GAP_MS = 12_000; // trade site: a few searches per minute
const EASY = (r: Recipe) => (r.luck === "deterministic" || r.luck === "low" || r.luck === "medium") && (r.technique === "easy" || r.technique === "moderate");

function simulate(r: Recipe, prices: unknown): Promise<RouteResult | null> {
  const { target } = recipeToTarget(gameData, r);
  if (!target) return Promise.resolve(null);
  return new Promise((resolve) => {
    const w = new Worker(new URL("../optimizer.worker.ts", import.meta.url), { type: "module" });
    w.onmessage = (e) => {
      if (e.data.type === "done") {
        w.terminate();
        // Cheapest route per finished item (failed bases included).
        const routes = e.data.results as RouteResult[];
        const list = routes.filter((x) => x.costPerItem !== null && x.missingPrices.length === 0);
        list.sort((a, b) => a.costPerItem! - b.costPerItem!);
        resolve(list[0] ?? routes.find((route) => route.successRate > 0) ?? null);
      }
    };
    w.onerror = () => {
      w.terminate();
      resolve(null);
    };
    w.postMessage({ target, prices, runs: 40, only: ["best", "budget"], maxActions: 300 });
  });
}

/**
 * Popular crafts: items the most played classes wear, priced for profit.
 * Demand = share of players whose class uses the item (poe.ninja). Supply and price = trade site.
 * Cost = route optimizer (materials per finished item, failures included).
 */
export function PopularCrafts({ onUse }: { onUse: () => void }) {
  const { t } = useI18n();
  const prices = usePrices();
  const all = useAllRecipes();
  const [classes, setClasses] = useState<Array<{ class: string; percentage: number }>>([]);
  const [rows, setRows] = useState<Record<string, Row>>({});
  const [showAll, setShowAll] = useState(false);
  const [hard, setHard] = useState(false);
  const [running, setRunning] = useState(false);
  const stop = useRef(false);

  useEffect(() => {
    void window.advisor?.metaClasses?.(savedLeague()).then((c) => setClasses(c ?? []));
  }, []);

  const ranked = useMemo(() => {
    const list = all
      .filter((r) => r.audience && r.mode !== "putrefaction")
      .filter((r) => hard || EASY(r))
      .map((r) => ({ r, share: audienceShare(r.audience, classes) }))
      .sort((a, b) => (b.share ?? 0) - (a.share ?? 0));
    return showAll ? list : list.slice(0, TOP);
  }, [all, classes, showAll, hard]);

  const set = (id: string, patch: Partial<Row>) => setRows((o) => ({ ...o, [id]: { ...(o[id] ?? { r: patch.r!, share: null, status: "idle" }), ...patch } }));

  const scan = async () => {
    setRunning(true);
    stop.current = false;
    let last = 0;
    for (const { r, share } of ranked) {
      if (stop.current) break;
      set(r.id, { r, share, status: "sim" });
      const route = await simulate(r, prices);
      const cost = route && route.missingPrices.length === 0 ? route.costPerItem : null;
      set(r.id, { cost, success: route?.successRate ?? 0, status: "market" });
      const { target } = recipeToTarget(gameData, r);
      if (!target || !window.advisor) {
        set(r.id, { status: "done" });
        continue;
      }
      const wait = last + GAP_MS - Date.now();
      if (wait > 0) await new Promise((res) => setTimeout(res, wait));
      last = Date.now();
      const ans = await checkMarket(r.base, filtersForTarget(gameData, target));
      if (ans.ok) set(r.id, { price: ans.median, listed: ans.total, url: ans.url, status: "done" });
      else set(r.id, { status: "error" });
    }
    setRunning(false);
  };

  const profitOf = (x: Row | undefined) => (x && x.price != null && x.cost != null ? x.price * 0.9 - x.cost : null);
  const sorted = [...ranked].sort((a, b) => (profitOf(rows[b.r.id]) ?? -1e9) - (profitOf(rows[a.r.id]) ?? -1e9) || (b.share ?? 0) - (a.share ?? 0));
  const fmt = (n: number | null | undefined) => (n == null ? "—" : prices ? formatPrice(n, prices) : `${n.toFixed(1)} div`);

  return (
    <section className="card">
      <h3>{t("pop.title")}</h3>
      <p className="muted small">{t("pop.intro")}</p>
      {classes.length > 0 && (
        <p className="small">
          <span className="muted">{t("pop.topClasses")} </span>
          {classes.slice(0, 5).map((c) => `${c.class} ${c.percentage.toFixed(0)}%`).join(" · ")}
        </p>
      )}
      <div className="row-actions">
        {!running ? (
          <button className="primary" onClick={() => void scan()} disabled={!window.advisor}>
            {t("pop.scan")}
          </button>
        ) : (
          <button onClick={() => (stop.current = true)}>{t("pop.stop")}</button>
        )}
        <label className="small">
          <input type="checkbox" checked={hard} onChange={(e) => setHard(e.target.checked)} /> {t("pop.hard")}
        </label>
        <button className="linkish" onClick={() => setShowAll((v) => !v)}>
          {showAll ? t("pop.lessItems") : t("pop.moreItems")}
        </button>
      </div>
      {!window.advisor && <p className="muted small">{t("pop.desktopOnly")}</p>}
      <ul className="pop-list">
        {sorted.map(({ r, share }) => {
          const x = rows[r.id];
          const profit = profitOf(x);
          const few = x?.listed !== undefined && x.listed < 25 && (share ?? 0) >= 15;
          return (
            <li key={r.id} className="pop-row">
              <div className="pop-main">
                <span className="pop-title"><BaseIcon name={r.base} size={32} /><b>{r.name}</b></span>
                <span className="muted small">
                  {r.base} · {share !== null ? t("pop.usedBy").replace("{p}", share.toFixed(0)) : t("pop.unknownDemand")} · {t(`luck.${r.luck}` as StringKey)}
                </span>
              </div>
              <div className="pop-nums small">
                {x?.status === "sim" && <span className="muted">{t("pop.simulating")}</span>}
                {x?.status === "market" && <span className="muted">{t("pop.pricing")}</span>}
                {x?.status === "error" && <span className="bad">{t("pop.noPrice")}</span>}
                {(x?.status === "done" || x?.status === "error") && (
                  <>
                    <span>{t("pop.cost")} <b>{fmt(x.cost)}</b></span>
                    <span>
                      {t("pop.sells")}{" "}
                      {x.url ? <a href={x.url} target="_blank" rel="noreferrer"><b>{fmt(x.price)}</b></a> : <b>{fmt(x.price)}</b>}
                    </span>
                    {x.listed !== undefined && <span className="muted">{t("pop.listed").replace("{n}", String(x.listed))}</span>}
                    {profit !== null && profit >= 0 && <span className="ok"><b>+{fmt(profit)}</b> {t("pop.profit")}</span>}
                    {profit !== null && profit < 0 && <span className="bad">{t("pop.notWorth")}</span>}
                    {x.cost === null && <span className="muted">{t(x.success ? "pop.noPrice" : "pop.tooHard")}</span>}
                    {few && profit !== null && profit > 0 && <span className="tag good">{t("pop.fewSellers")}</span>}
                  </>
                )}
              </div>
              <button
                onClick={() => {
                  const { target } = recipeToTarget(gameData, r);
                  if (target) {
                    saveTarget({ ...target, name: r.name });
                    onUse();
                  }
                }}
              >
                {t("pop.craft")}
              </button>
            </li>
          );
        })}
      </ul>
      <p className="muted small">{t("pop.note")}</p>
    </section>
  );
}
