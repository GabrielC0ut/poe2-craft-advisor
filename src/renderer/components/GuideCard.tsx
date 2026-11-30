import { useState } from "react";
import { oneIn, type Advice, type Target } from "../../engine";
import { useI18n } from "../i18n/i18n";
import type { StringKey } from "../i18n/strings";

const VERDICT_CLASS = { go: "go", done: "done", restart: "stop", check: "warn" } as const;

function Steps({ steps }: { steps: Advice["steps"] }) {
  const { t } = useI18n();
  return (
    <div className="chips">
      {steps.map((s, i) => (
        <span key={i} className="chip-group">
          {i > 0 && <span className="muted">{t("guide.then")}</span>}
          {s.omens.map((o) => (
            <span key={o} className="chip omen">
              <i aria-hidden="true" />
              {o}
            </span>
          ))}
          {s.omens.length > 0 && <span className="muted">+</span>}
          <span className="chip currency">
            <i aria-hidden="true" />
            {s.key.startsWith("item:") ? s.key.slice(5) : t(`act.${s.key}` as StringKey)}
          </span>
        </span>
      ))}
    </div>
  );
}

export function GuideCard({ advice, target }: { advice: Advice; target: Target }) {
  const { t } = useI18n();
  const [showAlt, setShowAlt] = useState(false);
  const cls = VERDICT_CLASS[advice.verdict];
  return (
    <section className={`guide ${cls}`} aria-live="polite">
      <header className="guide-head">
        <b>{target.name || t("guide.target")}</b>
        <span className="muted small">{t("guide.title")}</span>
      </header>
      <div className="verdict">
        <span className="dot" aria-hidden="true" />
        <span className="vword">{t(`guide.verdict.${advice.verdict}` as StringKey)}</span>
      </div>
      <p className="why">
        {t(`why.${advice.why}` as StringKey)} {advice.detail}
      </p>

      {advice.steps.length > 0 && (
        <div className="next">
          <span className="lbl">{t("guide.doThis")}</span>
          <Steps steps={advice.steps} />
          {advice.aim.length > 0 && (
            <div className="aim">
              {t("guide.aim")}: <b>{advice.aim.join(" / ")}</b>
            </div>
          )}
          {advice.chance !== null && (
            <div className="meter">
              <span>
                {t("guide.chance")}: <b>{t("guide.about")} {oneIn(advice.chance)}</b> ({(advice.chance * 100).toFixed(1)}%)
                {advice.estimated && <span className="muted small"> · {t("guide.estimated")}</span>}
              </span>
              <span className="gbar" role="img" aria-label={`${(advice.chance * 100).toFixed(0)}%`}>
                <span style={{ width: `${Math.max(2, advice.chance * 100)}%` }} />
              </span>
            </div>
          )}
        </div>
      )}

      <div className="progress">
        <span className="lbl">{t("guide.progress")}</span>
        <ul>
          {advice.comparison.progress.map((p) => (
            <li key={p.mod.family} className={`st-${p.status}`}>
              <span className="st-icon" aria-hidden="true">{p.status === "hit" ? "✓" : p.status === "low_tier" ? "↓" : "○"}</span>
              <span className="family-text">{p.mod.label}</span>
              <span className="small muted">
                {p.mod.maxTier === 1 ? "T1" : `T1–T${p.mod.maxTier}`} · {t(`guide.status.${p.status}` as StringKey)}
                {!p.mod.required && ` · ${t("build.optional")}`}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <footer className="guide-foot">
        {advice.alternatives.length > 0 ? (
          <button className="linkish" onClick={() => setShowAlt(!showAlt)} aria-expanded={showAlt}>
            {t("guide.other")} ({advice.alternatives.length})
          </button>
        ) : (
          <span />
        )}
        <span className="small muted">{t("guide.pricesSoon")}</span>
      </footer>
      {showAlt && (
        <ul className="alts">
          {advice.alternatives.map((a, i) => (
            <li key={i}>
              <Steps steps={a.steps} />
              {a.chance !== null && <span className="small muted">{oneIn(a.chance)}</span>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
