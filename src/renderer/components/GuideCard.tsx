import { useWallet } from "../walletStore";
import { skipItem, unskipAll, useSkipped } from "../skipStore";
import { useState } from "react";
import { costOfSteps, formatPrice, iconUrl, oneIn, skipName, stepItemName, type Advice, type AdviceNote, type PriceSnapshot, type Target } from "../../engine";
import { useI18n } from "../i18n/i18n";
import type { StringKey } from "../i18n/strings";

const VERDICT_CLASS = { go: "go", done: "done", restart: "stop", check: "warn" } as const;

function Icon({ name, prices }: { name: string | null; prices: PriceSnapshot | null }) {
  const url = name && prices ? iconUrl(prices.items[name]) : null;
  return url ? <img src={url} alt="" width={18} height={18} /> : <i aria-hidden="true" />;
}

export function Steps({ steps, prices }: { steps: Advice["steps"]; prices: PriceSnapshot | null }) {
  const { t } = useI18n();
  const wallet = useWallet();
  const owned = (n: string | null) =>
    n && wallet[n] !== undefined ? <span className="owned small">{t("wallet.have").replace("{n}", String(wallet[n]))}</span> : null;
  const skip = (n: string | null) =>
    n ? (
      <button className="linkish small skip-btn" title={t("guide.skipHint")} onClick={() => skipItem(skipName(n))}>
        {t("guide.skip")}
      </button>
    ) : null;
  return (
    <div className="chips">
      {steps.map((s, i) => (
        <span key={i} className="chip-group">
          {i > 0 && <span className="muted">{t("guide.then")}</span>}
          {s.omens.map((o) => (
            <span key={o} className="chip omen">
              <Icon name={o} prices={prices} />
              {o}
              {owned(o)}
              {skip(o)}
            </span>
          ))}
          {s.omens.length > 0 && <span className="muted">+</span>}
          <span className="chip currency">
            <Icon name={stepItemName(s.key)} prices={prices} />
            {s.key.startsWith("item:") || s.key.startsWith("mark:") ? s.key.slice(5) : s.key.startsWith("blood:") ? s.key.slice(6) : t(`act.${s.key}` as StringKey)}
            {s.on && <span className="small muted"> {t("guide.markOn").replace("{mod}", s.on.label)}</span>}
            {owned(stepItemName(s.key))}
            {skip(stepItemName(s.key))}
          </span>
        </span>
      ))}
    </div>
  );
}

/** "Skipping: X, Y · undo" — shown whenever the player marked items they don't have. */
function SkippedLine() {
  const { t } = useI18n();
  const skipped = useSkipped();
  if (!skipped.length) return null;
  return (
    <div className="small muted skipped-line">
      {t("guide.skipped")}: {skipped.join(", ")} ·{" "}
      <button className="linkish small" onClick={unskipAll}>
        {t("guide.unskip")}
      </button>
    </div>
  );
}

export interface SellInfo {
  now: number | null;
  done: number | null;
  keep: number | null;
  sellBetter: boolean;
}

export function GuideCard({ advice, target, prices, sell }: { advice: Advice; target: Target; prices: PriceSnapshot | null; sell?: SellInfo }) {
  const { t } = useI18n();
  const sellBetter = !!sell?.sellBetter && advice.verdict === "go";
  const cost = costOfSteps(advice.steps, prices);
  const ageMin = prices ? Math.max(0, Math.round((Date.now() - Date.parse(prices.fetchedAt)) / 60000)) : 0;
  const [showAlt, setShowAlt] = useState(false);
  const cls = sellBetter ? "done" : VERDICT_CLASS[advice.verdict];
  const noteText = (n: AdviceNote) => {
    const side = n.vars.side ? t(`note.side.${n.vars.side}` as StringKey) : "";
    const cost = n.vars.cost && prices ? ` (~${formatPrice(Number(n.vars.cost), prices)})` : "";
    const odds = n.vars.odds ? oneIn(Number(n.vars.odds)) : "";
    return Object.entries({ ...n.vars, side, cost, odds }).reduce((txt, [k, v]) => txt.split(`{${k}}`).join(v), t(`note.${n.key}` as StringKey));
  };
  return (
    <section className={`guide ${cls}`} aria-live="polite">
      <header className="guide-head">
        <b>{target.name || t("guide.target")}</b>
        <span className="muted small">{t("guide.title")}</span>
      </header>
      <div className="verdict">
        <span className="dot" aria-hidden="true" />
        <span className="vword">{sellBetter ? t("guide.verdict.sell") : t(`guide.verdict.${advice.verdict}` as StringKey)}</span>
      </div>
      <p className="why">
        {sellBetter ? t("why.sell_better") : <>{t(`why.${advice.why}` as StringKey)} {advice.detail}</>}
      </p>

      {advice.steps.length > 0 && (
        <div className="next">
          <span className="lbl">{t("guide.doThis")}</span>
          <Steps steps={advice.steps} prices={prices} />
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

      {prices && cost.divine !== null && advice.steps.length > 0 && (
        <div className="money">
          <div>
            <small>{t("guide.costTry")}</small>
            <strong>{formatPrice(cost.divine, prices)}</strong>
          </div>
          {advice.oneShot && advice.missCost !== undefined ? (
            <div>
              <small>{t("guide.costMiss")}</small>
              <strong>{formatPrice(advice.missCost, prices)}</strong>
            </div>
          ) : (
            <div>
              <small>{t("guide.costExpected")}</small>
              <strong>{advice.chance ? formatPrice(cost.divine / advice.chance, prices) : "—"}</strong>
            </div>
          )}
        </div>
      )}
      {advice.oneShot && <p className="small muted pad">{t("guide.oneShot")}</p>}
      {advice.notes && advice.notes.length > 0 && (
        <ul className="guide-notes small">
          {advice.notes.map((n, i) => (
            <li key={i}>{noteText(n)}</li>
          ))}
        </ul>
      )}
      {prices && sell && sell.now !== null && sell.keep !== null && (
        <div className="money">
          <div>
            <small>{t("guide.sellNow")}</small>
            <strong className={sellBetter ? "ok" : ""}>{formatPrice(sell.now, prices)}</strong>
          </div>
          <div>
            <small>{t("guide.keepGoing")}</small>
            <strong className={sellBetter ? "" : "ok"}>{formatPrice(Math.max(0, sell.keep), prices)}</strong>
          </div>
        </div>
      )}
      {prices && cost.missing.length > 0 && (
        <p className="small muted pad">
          {t("guide.priceMissing")} {cost.missing.join(", ")}
        </p>
      )}

      {advice.protect && (
        <p className="protect small">
          <b>{t("guide.protect")}</b> {t("guide.protectText").replace("{odds}", oneIn(advice.protect.chance))}
        </p>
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
        <span className="small muted">
          {prices ? t("guide.pricesFrom").replace("{league}", prices.league).replace("{age}", String(ageMin)) : t("guide.pricesSoon")}
        </span>
      </footer>
      {showAlt && (
        <ul className="alts">
          {advice.alternatives.map((a, i) => (
            <li key={i}>
              <Steps steps={a.steps} prices={prices} />
              {a.chance !== null && <span className="small muted">{oneIn(a.chance)}</span>}
            </li>
          ))}
        </ul>
      )}
      <SkippedLine />
    </section>
  );
}
