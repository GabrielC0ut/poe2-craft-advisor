import { useEffect, useState } from "react";
import { gameData } from "../gameData";
import { chooseLeague, savedLeague, usePrices } from "../priceStore";
import { setLayout, useLayout } from "../layoutStore";
import { useI18n } from "../i18n/i18n";

export function Settings() {
  const { t, lang, setLang } = useI18n();
  const prices = usePrices();
  const layout = useLayout();
  const [leagues, setLeagues] = useState<string[]>([]);
  const [league, setLeague] = useState(savedLeague());
  const [version, setVersion] = useState("");
  useEffect(() => {
    void window.advisor?.appVersion?.().then(setVersion);
  }, []);
  useEffect(() => {
    void window.advisor?.getLeagues().then(setLeagues);
  }, []);
  return (
    <div className="panel-stack">
      <section className="card">
        <h3>{t("settings.updates")}</h3>
        <p className="muted small">{t("settings.updatesAuto")}</p>
        <div className="row-actions">
          {version && <span>{t("settings.version").replace("{v}", version)}</span>}
          <button onClick={() => void window.advisor?.checkUpdate?.()}>{t("settings.checkUpdate")}</button>
        </div>
      </section>
      <section className="card">
        <h3>{t("settings.language")}</h3>
        <div className="segmented" role="radiogroup" aria-label={t("settings.language")}>
          <button role="radio" aria-checked={lang === "en"} className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>
            English
          </button>
          <button role="radio" aria-checked={lang === "pt-BR"} className={lang === "pt-BR" ? "on" : ""} onClick={() => setLang("pt-BR")}>
            Português (BR)
          </button>
        </div>
      </section>
      <section className="card">
        <h3>{t("settings.layout")}</h3>
        <label className="check">
          <input id="layout-wide" type="checkbox" checked={layout.wide} onChange={(e) => setLayout({ ...layout, wide: e.target.checked })} />
          {t("settings.wide")}
        </label>
        <label className="check">
          <input id="layout-compact" type="checkbox" checked={layout.compact} onChange={(e) => setLayout({ ...layout, compact: e.target.checked })} />
          {t("settings.compact")}
        </label>
      </section>
      <section className="card">
        <h3>{t("settings.prices")}</h3>
        <label className="field">
          <span>{t("settings.league")}</span>
          <select id="league" value={league} onChange={(e) => { setLeague(e.target.value); chooseLeague(e.target.value); }}>
            {[...new Set([league, ...leagues])].map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </label>
        {prices ? (
          <dl className="facts">
            <dt>{t("settings.rate")}</dt>
            <dd>{prices.exaltedPerDivine.toFixed(0)}</dd>
            <dt>{t("settings.prices")}</dt>
            <dd>{new Date(prices.fetchedAt).toLocaleString()} · poe.ninja</dd>
          </dl>
        ) : (
          <p className="small muted">{t("settings.noPrices")}</p>
        )}
        {window.advisor && (
          <div className="row-actions">
            <button onClick={() => void window.advisor?.refreshPrices()}>{t("settings.refresh")}</button>
          </div>
        )}
      </section>
      <section className="card">
        <h3>{t("settings.data")}</h3>
        <dl className="facts">
          <dt>{t("settings.gameVersion")}</dt>
          <dd>{gameData.raw.gameVersion}</dd>
          <dt>{t("settings.weights")}</dt>
          <dd>{gameData.raw.weightsFetchedAt?.slice(0, 10) ?? "—"}</dd>
        </dl>
      </section>
      <section className="card">
        <h3>{t("settings.credits")}</h3>
        <p className="small muted">{t("settings.creditsText")}</p>
      </section>
    </div>
  );
}
