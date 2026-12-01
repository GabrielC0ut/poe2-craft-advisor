import { formatPrice } from "../../engine";
import { useI18n } from "../i18n/i18n";
import { setSold, useJournal } from "../journalStore";
import { usePrices } from "../priceStore";
import { BaseIcon } from "./Icons";

/** Real results from the craft journal: spent per craft, what it sold for, profit. */
export function MyCrafts() {
  const { t, lang } = useI18n();
  const prices = usePrices();
  const { journal } = useJournal();
  const div = (n: number) => (prices ? formatPrice(n, prices) : `${n.toFixed(2)} div`);
  const sessions = journal.sessions;
  const sold = sessions.filter((s) => s.soldFor !== null);
  const profit = sold.reduce((s, x) => s + (x.soldFor! - x.spent), 0);
  // Per craft type: average spend and profit.
  const groups = new Map<string, { n: number; spent: number; soldN: number; profit: number; base: string }>();
  for (const s of sessions) {
    const g = groups.get(s.label) ?? { n: 0, spent: 0, soldN: 0, profit: 0, base: s.baseName };
    g.n++;
    g.spent += s.spent;
    if (s.soldFor !== null) {
      g.soldN++;
      g.profit += s.soldFor - s.spent;
    }
    groups.set(s.label, g);
  }
  return (
    <section className="card">
      <h3>{t("mine.title")}</h3>
      {sessions.length === 0 ? (
        <p className="muted small">{t("mine.empty")}</p>
      ) : (
        <>
          <div className="stat-row">
            <div className="stat"><b>{sessions.length}</b><span>{t("home.crafts")}</span></div>
            <div className="stat"><b>{div(sessions.reduce((s, x) => s + x.spent, 0))}</b><span>{t("home.spent")}</span></div>
            <div className="stat"><b>{sold.length}</b><span>{t("mine.soldCount")}</span></div>
            {sold.length > 0 && (
              <div className={`stat ${profit >= 0 ? "ok" : "bad"}`}><b>{profit >= 0 ? "+" : ""}{div(profit)}</b><span>{t("home.profit")}</span></div>
            )}
          </div>
          <h4 className="sub">{t("mine.byType")}</h4>
          <ul className="sessions">
            {[...groups.entries()].map(([label, g]) => (
              <li key={label}>
                <span className="pop-title"><BaseIcon name={g.base} size={28} /><b>{label || g.base}</b></span>
                <span className="small muted">
                  {g.n}× · {t("mine.avgSpent")} {div(g.spent / g.n)}
                  {g.soldN > 0 && <> · <span className={g.profit >= 0 ? "ok" : "bad"}>{t("mine.avgProfit")} {div(g.profit / g.soldN)}</span></>}
                </span>
              </li>
            ))}
          </ul>
          <h4 className="sub">{t("home.recent")}</h4>
          <ul className="sessions">
            {sessions.slice(0, 30).map((s) => (
              <li key={s.id}>
                <span className="pop-title">
                  <BaseIcon name={s.baseName} size={28} />
                  <span>
                    <b>{s.label || s.baseName}</b>
                    <span className="muted small"> · {new Date(s.end).toLocaleDateString(lang)} · {s.actions} {t("home.actions")} · {div(s.spent)}</span>
                  </span>
                </span>
                <label className="sold">
                  <span className="muted small">{t("home.soldFor")}</span>
                  <input type="number" min={0} step={0.1} placeholder="div" defaultValue={s.soldFor ?? ""}
                    onBlur={(e) => setSold(s.id, e.target.value === "" ? null : Number(e.target.value))} />
                  {s.soldFor !== null && (
                    <span className={`small ${s.soldFor - s.spent >= 0 ? "ok" : "bad"}`}>{s.soldFor - s.spent >= 0 ? "+" : ""}{div(s.soldFor - s.spent)}</span>
                  )}
                </label>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
