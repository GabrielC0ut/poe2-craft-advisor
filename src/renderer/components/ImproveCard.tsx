import { useMemo } from "react";
import { formatPrice, improveItem, type ItemState, type PriceSnapshot } from "../../engine";
import { gameData } from "../gameData";
import { useI18n } from "../i18n/i18n";
import type { StringKey } from "../i18n/strings";
import { Steps } from "./GuideCard";

const pct = (x: number) => `${Math.round(x * 100)}%`;

/** No goal needed: rates the item's mods and lists the best ways to fix its weak ones. */
export function ImproveCard({ item, prices }: { item: ItemState; prices: PriceSnapshot | null }) {
  const { t } = useI18n();
  const rep = useMemo(() => improveItem(gameData, item, prices), [item, prices]);
  const bad = rep.ratings.filter((r) => r.bad);
  if (rep.verdict === "not_craftable") return <p className="notice small">{t("imp.notCraftable")}</p>;
  return (
    <div className="improve">
      {rep.verdict === "good" && <p className="notice small">{t("imp.good")}</p>}
      {bad.length > 0 && (
        <div className="small">
          <b>{t("imp.badMods")}</b>
          <ul className="imp-bad">
            {bad.map((r, i) => (
              <li key={i}>
                {r.mod.lines.join(" · ")} {r.mod.tier !== null && <span className="tier-badge">T{r.mod.tier}</span>}{" "}
                <span className="muted">({t(`imp.reason.${r.reason ?? "low_tier"}` as StringKey)})</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {rep.verdict === "none" && <p className="notice small">{t("imp.none")}</p>}
      {rep.options.map((o, i) => (
        <div key={i} className="imp-option">
          <div className="imp-head">
            <b>{t(`imp.kind.${o.kind}` as StringKey)}</b>
            <span className="small">
              {t("imp.better")} <b className="go">{pct(o.pBetter)}</b>
              {o.pWorse > 0.005 && (
                <>
                  {" · "}
                  {t("imp.worse")} <b className="stop">{pct(o.pWorse)}</b>
                </>
              )}
              {o.cost !== null && prices && <> · {formatPrice(o.cost, prices)}</>}
            </span>
          </div>
          <Steps steps={o.steps} prices={prices} />
          {o.replaces.length > 0 && (
            <div className="small muted">
              {t("imp.replaces")}: {o.replaces.join(" / ")}
            </div>
          )}
          {o.permanent && <div className="small warn-text">{t("imp.permanent")}</div>}
          {o.outcomes.length > 0 && (
            <div className="small muted">
              {t("imp.outcomes")}: {o.outcomes.map((x) => `${x.label} ${pct(x.share)}`).join(" · ")}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
