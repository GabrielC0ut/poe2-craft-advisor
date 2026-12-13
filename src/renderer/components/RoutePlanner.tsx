import { useWallet, walletValue } from "../walletStore";
import { CurrencyIcon } from "./Icons";
import { useRef, useState } from "react";
import { formatPrice, stepItemName, type Recipe, type Target } from "../../engine";
import { strategiesFor, type RouteResult } from "../../engine/simulate";
import { gameData } from "../gameData";
import { useI18n } from "../i18n/i18n";
import type { StringKey } from "../i18n/strings";
import { usePrices } from "../priceStore";
import { saveCustomRecipe } from "../customRecipes";

function stepLabel(t: (k: StringKey) => string, s: { key: string; omens: string[] }): string {
  const main = s.key.startsWith("item:") || s.key.startsWith("mark:") ? s.key.slice(5) : s.key.startsWith("blood:") ? s.key.slice(6) : t(`act.${s.key}` as StringKey);
  return s.omens.length ? `${s.omens.join(" + ")} + ${main}` : main;
}

/** Simulates the saved target under different strategies and ranks the routes. */
export function RoutePlanner({ target }: { target: Target }) {
  const { t } = useI18n();
  const prices = usePrices();
  const wallet = useWallet();
  const [results, setResults] = useState<RouteResult[] | null>(null);
  const [progress, setProgress] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);
  const worker = useRef<Worker | null>(null);

  const run = () => {
    worker.current?.terminate();
    const w = new Worker(new URL("../optimizer.worker.ts", import.meta.url), { type: "module" });
    worker.current = w;
    setResults(null);
    setSaved(null);
    setProgress(`0/${strategiesFor(target).length}`);
    w.onmessage = (e) => {
      if (e.data.type === "progress") setProgress(`${e.data.done}/${e.data.total}`);
      if (e.data.type === "done") {
        setResults(e.data.results);
        setProgress(null);
        w.terminate();
      }
    };
    w.postMessage({ target, prices, runs: 60 });
  };

  const save = (r: RouteResult) => {
    const base = gameData.basesById.get(target.baseId)!;
    const recipe: Recipe = {
      id: `custom-${Date.now()}`,
      name: `${target.name || base.name} (${t((r.name === "best" ? "route.best_name" : `route.${r.name}`) as StringKey)})`,
      base: base.name,
      itemLevel: target.itemLevel,
      luck: r.luck,
      technique: r.typical.some((s) => s.omens.length) ? "moderate" : "easy",
      materials: [...new Set(r.typical.flatMap((s) => [...s.omens, stepItemName(s.key)].filter((n): n is string => !!n)))],
      steps: r.typical.map((s) => stepLabel(t, s)),
      sell: "",
      source: t("route.source"),
      sourceUrl: "",
      confidence: "low",
      targets: [],
      customTarget: target,
    };
    saveCustomRecipe(recipe);
    setSaved(r.name);
  };

  return (
    <section className="card">
      <h3>{t("route.title")}</h3>
      <p className="small muted">{t("route.intro")}</p>
      <div className="row-actions">
        <button className="primary" onClick={run} disabled={!!progress}>
          {progress ? `${t("route.running")} ${progress}` : t("route.run")}
        </button>
      </div>
      {results?.length && results.every((r) => r.notModelled) ? (
        <p className="small muted">{t("route.notModelled")}</p>
      ) : results && (
        <div className="routes">
          {results.map((r, i) => (
            <article key={r.name} className={`route-card${i === 0 && r.successRate > 0 ? " best" : ""}`}>
              <div className="route-head">
                <b>{t((r.name === "best" ? "route.best_name" : `route.${r.name}`) as StringKey)}</b>
                {i === 0 && r.successRate > 0 && <span className="pill luck-low">{t("route.best")}</span>}
                <span className={`pill luck-${r.luck}`}>{t(`luck.${r.luck}` as StringKey)}</span>
                <button className="ghost small-btn" onClick={() => save(r)} disabled={r.successRate === 0}>
                  {saved === r.name ? "✓" : t("route.save")}
                </button>
              </div>
              {r.notModelled && <p className="small bad">{t("route.notModelled")}</p>}
              {r.missingPrices?.length > 0 && <p className="small muted">{t("route.missingPrices").replace("{n}", r.missingPrices.join(", "))}</p>}
              <div className="route-stats small">
                <span>{t("route.success")} <b>{r.notModelled ? "—" : Math.round(r.successRate * 100) + "%"}</b></span>
                <span>{t("route.avg")} <b>{r.meanCost !== null && prices ? formatPrice(r.meanCost, prices) : "—"}</b></span>
                <span>{t("route.bad")} <b>{r.p90 !== null && prices ? formatPrice(r.p90, prices) : "—"}</b></span>
              </div>
              {(() => {
                const have = walletValue(wallet, prices);
                const need = [...new Set(r.typical.flatMap((s) => [...s.omens, stepItemName(s.key)]).filter((n): n is string => !!n))];
                const lacking = need.filter((n) => !wallet[n]);
                if (!Object.keys(wallet).length) return null;
                return (
                  <div className="route-afford small">
                    {r.costPerItem
                      ? have >= r.costPerItem
                        ? t("wallet.afford").replace("{n}", String(Math.floor(have / r.costPerItem)))
                        : t("wallet.affordNone")
                      : null}
                    {lacking.length > 0 && (
                      <span className="mat-icons">
                        {" · "}{t("wallet.missing")} {lacking.map((n) => <CurrencyIcon key={n} name={n} prices={prices} size={18} />)}
                      </span>
                    )}
                  </div>
                );
              })()}
              <ol className="route-chips">
                {r.typical.map((s, j) => (
                  <li key={j} title={stepLabel(t, s)}>
                    <span className="step-n">{j + 1}</span>
                    {[...s.omens, stepItemName(s.key) ?? (s.key.startsWith("item:") ? s.key.slice(5) : "")].filter(Boolean).map((n) => (
                      <CurrencyIcon key={n} name={n} prices={prices} size={20} />
                    ))}
                    <span className="step-label">{stepLabel(t, s)}</span>
                  </li>
                ))}
              </ol>
            </article>
          ))}
          <p className="small muted">{t("route.note")}</p>
        </div>
      )}
    </section>
  );
}
