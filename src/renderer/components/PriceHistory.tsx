import { useEffect, useState } from "react";
import { useI18n } from "../i18n/i18n";

interface Snap {
  checked: string;
  unit?: string;
  materials?: Array<{ name: string; cost: number | null }>;
  rows?: Array<{ name: string; margin: number }>;
}

/** Tiny line chart of one series (no axes: the numbers sit beside it). */
function Sparkline({ values }: { values: number[] }) {
  if (values.length < 2) return null;
  const w = 120;
  const h = 28;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => `${((i / (values.length - 1)) * w).toFixed(1)},${(h - 2 - ((v - min) / span) * (h - 4)).toFixed(1)}`).join(" ");
  const up = values.at(-1)! >= values[0]!;
  return (
    <svg className="spark" width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden>
      <polyline points={pts} fill="none" stroke={up ? "var(--bad)" : "var(--go)"} strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

/** Material-basket cost over the stored hourly snapshots (up to 7 days), from the shared scanner. */
export function PriceHistory() {
  const { t, lang } = useI18n();
  const [hist, setHist] = useState<Snap[] | null>(null);
  const [err, setErr] = useState(false);
  useEffect(() => {
    const api = (window as unknown as { profitFeed?: { history?: () => Promise<Snap[]> } }).profitFeed;
    if (!api?.history) return setErr(true);
    api.history().then(
      (h) => setHist(Array.isArray(h) ? h : []),
      () => setErr(true),
    );
  }, []);
  const fmt = (v: number) => v.toLocaleString(lang, { maximumSignificantDigits: 3 });
  const names = hist ? [...new Set(hist.flatMap((s) => s.materials?.map((m) => m.name) ?? []))] : [];
  return (
    <section className="card">
      <h3>{t("hist.title")}</h3>
      <p className="muted small">{t("hist.intro")}</p>
      {err && <p className="muted small">{t("hist.unavailable")}</p>}
      {hist && hist.length < 2 && <p className="muted small">{t("hist.few")}</p>}
      {hist && hist.length >= 2 && (
        <ul className="hist-list">
          {names.map((n) => {
            const series = hist.map((s) => s.materials?.find((m) => m.name === n)?.cost).filter((v): v is number => typeof v === "number");
            if (series.length < 2) return null;
            const first = series[0]!;
            const last = series.at(-1)!;
            const pct = first ? ((last - first) / first) * 100 : 0;
            return (
              <li key={n}>
                <span className="hist-name small">{n}</span>
                <Sparkline values={series} />
                <span className="small">
                  {fmt(last)} {hist.at(-1)?.unit ?? ""}{" "}
                  <span className={pct > 0 ? "bad" : "ok"}>
                    {pct > 0 ? "▲" : "▼"} {Math.abs(pct).toFixed(0)}%
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      )}
      {hist && hist.length >= 2 && (
        <p className="muted small">
          {t("hist.span")
            .replace("{n}", String(hist.length))
            .replace("{from}", new Date(hist[0]!.checked).toLocaleString(lang))}
        </p>
      )}
    </section>
  );
}
