import { useState } from "react";
import { formatPrice } from "../../engine";
import { useI18n } from "../i18n/i18n";
import { usePrices } from "../priceStore";
import { deleteSaved, runSaved, updateSaved, useSaved } from "../savedSearches";
import { BaseIcon } from "./Icons";

/** Saved price checks: last result, check again, price alert. */
export function SavedSearches() {
  const { t, lang } = useI18n();
  const prices = usePrices();
  const list = useSaved();
  const [busy, setBusy] = useState<string | null>(null);
  const fmt = (n: number | null | undefined) => (n == null ? "—" : prices ? formatPrice(n, prices) : `${n.toFixed(2)} div`);
  return (
    <section className="card">
      <h3>{t("saved.title")}</h3>
      <p className="muted small">{t("saved.intro")}</p>
      {list.length === 0 && <p className="muted small">{t("saved.empty")}</p>}
      <ul className="saved-list">
        {list.map((s) => {
          const hit = s.alertBelow !== null && s.last?.cheapest != null && s.last.cheapest <= s.alertBelow;
          return (
            <li key={s.id} className={hit ? "hit" : ""}>
              <span className="pop-title">
                <BaseIcon name={s.baseName} size={28} />
                <span>
                  <b>{s.name}</b>
                  <span className="muted small">
                    {" · "}
                    {s.last
                      ? `${t("pc.cheapest")} ${fmt(s.last.cheapest)} · ${t("pc.typical")} ${fmt(s.last.typical)} · ${t("pc.forSale").replace("{n}", String(s.last.total))} · ${new Date(s.last.at).toLocaleTimeString(lang, { hour: "2-digit", minute: "2-digit" })}`
                      : t("saved.never")}
                  </span>
                </span>
              </span>
              <span className="saved-actions small">
                <label>
                  {t("saved.alert")}
                  <input
                    type="number"
                    min={0}
                    step={0.1}
                    placeholder="div"
                    defaultValue={s.alertBelow ?? ""}
                    onBlur={(e) => updateSaved(s.id, { alertBelow: e.target.value === "" ? null : Number(e.target.value) })}
                  />
                </label>
                <button
                  disabled={busy !== null || !window.advisor?.priceCheck}
                  onClick={async () => {
                    setBusy(s.id);
                    await runSaved(s).catch(() => undefined);
                    setBusy(null);
                  }}
                >
                  {busy === s.id ? t("pc.searching") : t("saved.check")}
                </button>
                <button className="icon-btn" aria-label={t("saved.delete")} onClick={() => deleteSaved(s.id)}>
                  ×
                </button>
              </span>
              {hit && <span className="tag good">{t("saved.hit")}</span>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
