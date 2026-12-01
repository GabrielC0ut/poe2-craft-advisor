import { BaseIcon } from "./Icons";
import { PopularCrafts } from "./PopularCrafts";
import { useEffect, useMemo, useState } from "react";
import { costOfSteps, filtersForTarget, formatPrice, recipeToTarget, type PriceSnapshot, type Recipe } from "../../engine";
import { useAllRecipes } from "../customRecipes";
import { gameData } from "../gameData";
import { useI18n } from "../i18n/i18n";
import { marketKey, useMarket } from "../marketStore";
import { usePrices } from "../priceStore";
import { LuckChips } from "./RecipesTab";
import { MarketCheck } from "./MarketCheck";

interface BuildCount { name: string; count: string }
interface BuildUsage {
  status: "ready" | "different-league" | "unavailable";
  sourceLeague?: string;
  provider?: "partner";
  sampleSize?: number;
  builds?: BuildCount[];
  rareBases?: BuildCount[];
  observedAt: string;
  skills?: BuildCount[];
  uniques?: BuildCount[];
  ascendancies?: BuildCount[];
}
interface Candidate {
  id: string; name: string; base: string; matched: BuildCount[]; baseUsage?: BuildCount;
  cost: number | null; profit: number | null; attempts: number;
}
interface Snapshot {
  buildUsage?: BuildUsage;
  candidates?: Candidate[];
  league: string;
  checked: string;
  unit: string;
  previousCheck?: string | null;
  rows: { name: string; cost: number; margin: number }[];
  materials: {
    name: string;
    inputs: string[];
    cost: number | null;
    change?: number | null;
    attempts?: number;
    profit?: number | null;
    lastSaleBatch?: string | null;
  }[];
}
declare global {
  interface Window {
    profitFeed?: { latest(): Promise<Snapshot>; share?(): Promise<{ ok: true } | { ok: false; reason: string }> };
  }
}

/** One recipe row: materials per attempt (live prices) vs market (button-driven trade check). */
function OpportunityRow({ r }: { r: Recipe }) {
  const { t } = useI18n();
  const prices = usePrices();
  const { target } = useMemo(() => recipeToTarget(gameData, r), [r]);
  const filters = useMemo(() => (target ? filtersForTarget(gameData, target) : []), [target]);
  const market = useMarket(marketKey(r.base, filters));
  const mat = costOfSteps([{ key: "reveal", omens: r.materials }], prices).divine;
  const median = market && market.ok ? market.median : null;
  const gross = median !== null && mat !== null ? median - mat : null;
  return (
    <tr>
      <td>
        <span className="pop-title"><BaseIcon name={r.base} size={28} /><b>{r.name}</b></span>
        <div className="small muted">{r.base}</div>
        <LuckChips r={r} />
      </td>
      <td className="num">{mat !== null && prices ? formatPrice(mat, prices) : "—"}</td>
      <td className="num">
        {median !== null && prices ? (
          <a href={market && market.ok ? market.url : undefined} target="_blank" rel="noreferrer">
            {formatPrice(median, prices)}
          </a>
        ) : (
          "—"
        )}
        {market && market.ok && (
          <div className="small muted">
            {market.total} {t("market.listed")}
          </div>
        )}
      </td>
      <td className={`num ${gross !== null && gross > 0 ? "ok" : ""}`}>
        {gross !== null && prices ? `${gross < 0 ? "−" : "+"}${formatPrice(Math.abs(gross), prices)}` : "—"}
      </td>
      <td>{target && <MarketCheck baseName={r.base} filters={filters} prices={prices} label={t("market.checkShort")} compact />}</td>
    </tr>
  );
}

function BuildWatch({ data }: { data: Snapshot }) {
  const { t, lang } = useI18n();
  const usage = data.buildUsage;
  if (!usage) return null;
  const price = (value: number) => value.toLocaleString(lang, { maximumSignificantDigits: 4 }) + " " + data.unit;
  return (
    <>
      <h4 className="sub">{t("season.title")}</h4>
      <p className="small muted">
        {usage.provider === "partner" ? t("season.provider") : <a href="https://pobarchives.com/meta?game=poe2" target="_blank" rel="noreferrer">PoB Archives</a>}
        {usage.sampleSize != null && " · " + usage.sampleSize.toLocaleString(lang) + " " + t("season.characters")}
        {" · "}{new Date(usage.observedAt).toLocaleString(lang)}
      </p>
      {usage.status === "different-league" && <p>{t("season.wait")} {usage.sourceLeague}.</p>}
      {usage.status === "unavailable" && <p>{t("season.down")}</p>}
      {usage.status === "ready" && <>
        <p className="small muted">{t(usage.provider === "partner" ? "season.observed" : "season.sample")}</p>
        {([["season.builds", usage.builds], ["season.bases", usage.rareBases], ["season.skills", usage.skills], ["season.uniques", usage.uniques], ["season.classes", usage.ascendancies]] as const).map(([label, rows]) => (
          rows?.length ? <details key={label}>
            <summary>{t(label)} · {rows[0]?.name} ({rows[0]?.count})</summary>
            <ol>{rows.map(row => <li key={row.name}>{row.name} ({row.count})</li>)}</ol>
          </details> : null
        ))}
        <h4 className="sub">{t("season.candidates")}</h4>
        {!data.candidates?.length && <p className="small muted">{t("season.none")}</p>}
        <ul className="plain">{data.candidates?.map(row => <li key={row.id}>
          <span><b>{row.name}</b> · {row.base}<br />
            {row.baseUsage && <span className="small">{t("season.bases")}: {row.baseUsage.name} ({row.baseUsage.count})<br /></span>}
            <span className="small">{row.matched.map(s => s.name + " (" + s.count + ")").join(", ")}</span><br />
            <span className="small">{t("season.basket")}: {row.cost == null ? t("profit.missing") : price(row.cost)}</span><br />
            <span className="small">{row.profit == null ? t(row.attempts ? "profit.unavailable" : "profit.needs")
              : t("profit.margin") + ": " + price(row.profit) + " · " + t("profit.attempts") + " " + row.attempts}</span>
          </span>
        </li>)}</ul>
      </>}
    </>
  );
}

/** Slug like the scanner's ids: "Omen of the Liege" -> "omen-of-the-liege". */
const slug = (n: string) => n.toLowerCase().replace(/'/g, "").replace(/\s+/g, "-");
const BASKETS: Record<string, string[]> = {
  "Putrefaction helmet": ["omen-of-putrefaction", "preserved-rib"],
  "Physical bow": ["greater-essence-of-abrasion", "preserved-jawbone", "omen-of-the-liege"],
  "Tablet (Regal + Exalt finish)": ["regal-orb", "exalted-orb"],
};

/** Same snapshot as the hourly scanner, computed right now from fresh poe.ninja prices on this PC. */
function localSnapshot(p: PriceSnapshot, previous?: Snapshot): Snapshot {
  const bySlug = new Map(Object.entries(p.items).map(([n, e]) => [slug(n), e.divine]));
  const rows: Snapshot["rows"] = [];
  for (const orb of ["exalted-orb", "chaos-orb", "regal-orb", "orb-of-augmentation", "orb-of-transmutation"]) {
    for (const [input, result] of [["perfect-" + orb, "greater-" + orb], ["greater-" + orb, orb]] as const) {
      const cost = bySlug.get(input);
      const sale = bySlug.get(result);
      if (cost && sale) rows.push({ name: `${input} → 3 × ${result}`, cost, margin: 3 * sale - cost });
    }
  }
  rows.sort((a, b) => b.margin - a.margin);
  const materials = Object.entries(BASKETS).map(([name, inputs]) => {
    const cost = inputs.every((i) => bySlug.has(i)) ? inputs.reduce((s, i) => s + bySlug.get(i)!, 0) : null;
    const prev = previous?.materials.find((m) => m.name === name);
    return { name, inputs, cost, change: cost !== null && prev?.cost != null ? cost - prev.cost : null, attempts: prev?.attempts, profit: prev?.profit, lastSaleBatch: prev?.lastSaleBatch };
  });
  return { ...previous, league: p.league, checked: new Date().toISOString(), unit: "divine", previousCheck: previous?.checked ?? null, rows, materials };
}

/** Hourly scanner snapshot (GitHub Actions → profit-snapshots branch), or a local one on demand. */
function Watch() {
  const { lang, t } = useI18n();
  const format = (v: number) => v.toLocaleString(lang, { maximumSignificantDigits: 4 });
  const date = (v: string) => new Date(v).toLocaleString(lang);
  const [data, setData] = useState<Snapshot>();
  const [error, setError] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const [local, setLocal] = useState(false);
  const [busy, setBusy] = useState(false);
  const [shareMsg, setShareMsg] = useState<string | null>(null);
  const snapshotNow = async () => {
    if (!window.advisor) return;
    setBusy(true);
    setShareMsg(null);
    const fresh = await window.advisor.refreshPrices();
    if (fresh) {
      setData((prev) => localSnapshot(fresh, prev));
      setLocal(true);
      setError(false);
    }
    // Save it on GitHub for everyone: runs the shared scanner now (about 2-3 minutes).
    const res = await window.profitFeed?.share?.();
    if (res?.ok) {
      setShareMsg(t("profit.shared"));
      setTimeout(() => { setLocal(false); setRefresh((v) => v + 1); }, 4 * 60_000);
    } else if (res) setShareMsg(t(res.reason === "no-gh" ? "profit.shareNoGh" : res.reason === "no-access" ? "profit.shareNoAccess" : "profit.shareFailed"));
    setBusy(false);
  };
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        if (!window.profitFeed) throw Error();
        const next = await window.profitFeed.latest();
        if (active) {
          setData(next);
          setError(false);
        }
      } catch {
        if (active) setError(true);
      }
    }
    void load();
    const timer = setInterval(load, 60 * 60 * 1000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [refresh]);
  return (
    <section className="card">
      <h3>{t("profit.title")}</h3>
      <div className="row-actions">
        <button className="primary" onClick={() => void snapshotNow()} disabled={busy || !window.advisor}>
          {busy ? t("market.checking") : t("profit.snapshotNow")}
        </button>
        <button onClick={() => { setLocal(false); setRefresh((v) => v + 1); }}>{t("profit.refresh")}</button>
        {shareMsg && <span className="small">{shareMsg}</span>}
        {data && (
          <span className="small muted">
            {data.league} · {date(data.checked)} · poe.ninja · {local ? t("profit.localSnap") : t("profit.hourlySnap")}
          </span>
        )}
      </div>
      {error && <p className="small muted" role="status">{t("profit.error")}</p>}
      {!data && !error && <p className="small muted">{t("profit.loading")}</p>}
      {data && (
        <>
          {Date.now() - Date.parse(data.checked) > 2 * 3600_000 && <p className="small bad">{t("profit.stale")}</p>}
          <BuildWatch data={data} />
          <h4 className="sub">{t("profit.materials")}</h4>
          <p className="small muted">{t("profit.desc")}</p>
          <ul className="plain">
            {data.materials.map((row) => (
              <li key={row.name}>
                <span>
                  <b>{row.name}</b>
                  <br />
                  <span className="small muted">{row.inputs.join(", ")}</span>
                  {row.change != null && data.previousCheck && (
                    <>
                      <br />
                      <span className="small muted">
                        {t("profit.change")} {date(data.previousCheck)}: {row.change > 0 ? "+" : ""}
                        {format(row.change)} {data.unit}
                      </span>
                    </>
                  )}
                  <br />
                  <span className="small">
                    {row.profit == null ? (
                      t(row.attempts ? "profit.unavailable" : "profit.needs")
                    ) : (
                      <>
                        {t("profit.margin")}: <b className={row.profit > 0 ? "ok" : "bad"}>{format(row.profit)} {data.unit}</b> · {t("profit.attempts")} {row.attempts}
                        {row.lastSaleBatch && ` · ${t("profit.batch")} ${date(row.lastSaleBatch)}`}
                      </>
                    )}
                  </span>
                </span>
                <b>{row.cost == null ? t("profit.missing") : `${format(row.cost)} ${data.unit}`}</b>
              </li>
            ))}
          </ul>
          <h4 className="sub">{t("profit.fx")}</h4>
          <p className="small muted">{t(data.rows.length ? "profit.fxdesc" : "season.noMarket")}</p>
          <ul className="plain">
            {data.rows.map((row) => (
              <li key={row.name}>
                <span>{row.name}</span>
                <b className={row.margin > 0 ? "ok" : "bad"}>
                  {format(row.margin)} {data.unit}
                </b>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

export function ProfitFeed({ onUse }: { onUse?: () => void } = {}) {
  const all = useAllRecipes();
  const { t } = useI18n();
  return (
    <div className="panel-stack">
      <p className="muted small">{t("profit.intro")}</p>
      <PopularCrafts onUse={() => onUse?.()} />
      <section className="card">
        <h3>{t("profit.opportunities")}</h3>
        <p className="muted small legend">{t("profit.legend")}</p>
        <div className="tw">
          <table className="opps">
            <thead>
              <tr>
                <th>{t("profit.craft")}</th>
                <th className="num">{t("profit.matTry")}</th>
                <th className="num">{t("profit.market")}</th>
                <th className="num">{t("profit.gross")}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {all.map((r) => (
                <OpportunityRow key={r.id} r={r} />
              ))}
            </tbody>
          </table>
        </div>
        <p className="small muted">{t("profit.note")}</p>
      </section>
      <Watch />
    </div>
  );
}
