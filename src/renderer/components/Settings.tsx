import { gameData } from "../gameData";
import { useI18n } from "../i18n/i18n";

export function Settings() {
  const { t, lang, setLang } = useI18n();
  return (
    <div className="panel-stack">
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
