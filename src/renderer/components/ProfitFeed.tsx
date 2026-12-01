import { useEffect, useState } from "react";

import { useI18n } from "../i18n/i18n";

interface Snapshot {
  league: string;
  checked: string;
  unit: string;
  previousCheck?: string | null;
  rows: {name: string; cost: number; margin: number}[];
  materials: {name: string; inputs: string[]; cost: number | null; change?: number | null; attempts?: number; profit?: number | null; lastSaleBatch?: string | null}[];
}
declare global { interface Window { profitFeed?: {latest(): Promise<Snapshot>} } }

export function ProfitFeed() {
  const {lang, t} = useI18n();
  const format = (v: number) => v.toLocaleString(lang, {maximumSignificantDigits: 4});
  const date = (v: string) => new Date(v).toLocaleString(lang);
  const [data, setData] = useState<Snapshot>();
  const [error, setError] = useState(false);
  const [refresh, setRefresh] = useState(0);
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        if (!window.profitFeed) throw Error();
        const next = await window.profitFeed.latest();
        if (active) { setData(next); setError(false); }
      } catch {
        if (active) setError(true);
      }
    }
    void load();
    const timer = setInterval(load, 60 * 60 * 1000);
    return () => { active = false; clearInterval(timer); };
  }, [refresh]);
  return <section>
    <h2>{t("profit.title")}</h2>
    <button onClick={() => setRefresh(v => v + 1)}>{t("profit.refresh")}</button>
    {error && <p role="status">{t("profit.error")}</p>}
    {!data && !error && <p>{t("profit.loading")}</p>}
    {data && <>
      <p>{data.league} · {date(data.checked)} · poe.ninja</p>
      {Date.now() - Date.parse(data.checked) > 2 * 3600_000 && <p>{t("profit.stale")}</p>}
      <h3>{t("profit.materials")}</h3>
      <p>{t("profit.desc")}</p>
      {data.materials.map(row => <article key={row.name}>
        <h4>{row.name}</h4>
        <p>{t("profit.basket")} · {row.cost == null ? t("profit.missing") : format(row.cost) + " " + data.unit}<br />
          <small>{row.inputs.join(", ")}</small></p>
        {row.change != null && data.previousCheck && <p>{t("profit.change")} {date(data.previousCheck)} · {row.change > 0 ? "+" : ""}{format(row.change)} {data.unit}</p>}
        {row.profit == null ? <p>{t(row.attempts ? "profit.unavailable" : "profit.needs")}</p> :
          <p>{t("profit.margin")} · {format(row.profit)} {data.unit}<br />
            <small>{t("profit.attempts")} · {row.attempts}{row.lastSaleBatch && " · " + t("profit.batch") + " · " + date(row.lastSaleBatch)}</small></p>}
      </article>)}
      <h3>{t("profit.fx")}</h3><p>{t("profit.fxdesc")}</p>
      <ul>{data.rows.map(row => <li key={row.name}>{row.name} · {format(row.margin)} {data.unit}</li>)}</ul>
    </>}
  </section>;
}
