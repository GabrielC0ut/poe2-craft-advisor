import { useEffect, useMemo, useState } from "react";
import { formatPrice, improveItem, worthOf, type ItemState, type PriceSnapshot, type ValueStat } from "../../engine";
import { savedLeague } from "../priceStore";
import { gameData } from "../gameData";
import { useI18n } from "../i18n/i18n";
import type { StringKey } from "../i18n/strings";
import { Steps } from "./GuideCard";
import { droppedFamilies, keptFamilies, setDropped, setKept } from "../keepStore";

const pct = (x: number) => `${Math.round(x * 100)}%`;

type Answer = { ok: true; total: number; median: number | null; url: string } | { ok: false; error: string };
/** Trade price check results: the item now and each option's likely result (Divine, null = no listings). */
interface Money {
  busy: boolean;
  now: number | null;
  after: Record<number, number | null>;
  error: string | null;
}
/** Options priced on the trade site (each one is a request; the site rate-limits). */
const PRICED = 3;

/** No goal needed: rates the item's mods and lists the best ways to fix its weak ones. */
export function ImproveCard({ item, prices }: { item: ItemState; prices: PriceSnapshot | null }) {
  const { t } = useI18n();
  const cls = item.itemClass ?? "";
  const [keep, setKeep] = useState<string[]>(() => keptFamilies(cls));
  useEffect(() => setKeep(keptFamilies(cls)), [cls]);
  const [drop, setDrop] = useState<string[]>(() => droppedFamilies(cls));
  useEffect(() => setDrop(droppedFamilies(cls)), [cls]);
  const toggleKeep = (family: string, on: boolean) => setKeep(setKept(cls, family, on));
  const toggleDrop = (family: string, on: boolean) => setDrop(setDropped(cls, family, on));
  const rep = useMemo(() => improveItem(gameData, item, prices, 200, { keep, drop }), [item, prices, keep, drop]);
  const bad = rep.ratings.filter((r) => r.bad);
  const kept = rep.ratings.filter((r) => r.kept);
  // Good mods the user may not need (e.g. resistances once capped): offered behind a small toggle.
  const droppable = rep.ratings.filter((r) => !r.bad && !r.kept && r.family && !r.mod.fractured);
  const [money, setMoney] = useState<Money | null>(null);
  useEffect(() => setMoney(null), [rep]);
  const canTrade = !!window.advisor?.priceCheck && !!item.baseName;
  const ask = async (stats: ValueStat[]): Promise<number | null | Error> => {
    const req = {
      baseName: item.baseName ?? "",
      stats: stats.map((s) => ({ line: s.line, min: s.min, max: null, enabled: true })),
      listing: "securable",
      itemLevelMin: null,
      corrupted: "false",
      missing: stats.length >= 4 ? 1 : 0,
      pseudoRes: true,
    };
    const res = (await window.advisor!.priceCheck!(savedLeague(), req)) as Answer;
    if (!res.ok) return new Error(res.error);
    return res.total > 0 ? res.median : null;
  };
  const checkMoney = async () => {
    const m: Money = { busy: true, now: null, after: {}, error: null };
    setMoney({ ...m });
    // Only a base (no mod worth paying for): its value is ignored.
    const now = rep.valueStats.length ? await ask(rep.valueStats) : 0;
    if (now instanceof Error) return setMoney({ ...m, busy: false, error: now.message });
    m.now = now;
    setMoney({ ...m });
    for (const [i, o] of rep.options.slice(0, PRICED).entries()) {
      if (!o.successStats?.length) continue;
      const after = await ask(o.successStats);
      if (after instanceof Error) return setMoney({ ...m, busy: false, error: after.message });
      m.after = { ...m.after, [i]: after };
      setMoney({ ...m });
    }
    setMoney({ ...m, busy: false });
  };
  const fmtDiv = (n: number) => (prices ? formatPrice(n, prices) : `${n.toFixed(2)} div`);
  const verdicts = rep.options.slice(0, PRICED).map((o, i) => (money && i in money.after ? worthOf(o, money.now, money.after[i] ?? null) : null));
  const anyWorth = verdicts.some((v) => v?.verdict === "worth");
  const qualityTip = rep.quality && (
    <p className="notice small">
      {t(rep.quality.boosts === "physical_damage" ? "imp.quality.weapon" : rep.quality.boosts === "defences" ? "imp.quality.armour" : "imp.quality.catalyst")
        .replace("{now}", String(rep.quality.now))
        .replace("{item}", rep.quality.item)
        .replace("{mods}", (rep.quality.mods ?? []).join(" · "))}
    </p>
  );
  if (rep.verdict === "not_craftable")
    return (
      <>
        <p className="notice small">{t(rep.notes.includes("white_base") ? "imp.note.white_base" : rep.notes.includes("unidentified") ? "imp.note.unidentified" : "imp.notCraftable")}</p>
        {qualityTip}
      </>
    );
  return (
    <div className="improve">
      {qualityTip}
      {rep.lowRolls.length > 0 && (
        <div className="notice small">
          {t("imp.lowRolls")}
          <ul className="imp-bad">
            {rep.lowRolls.map((x, i) => (
              <li key={i}>
                {x.label} <span className="muted">({t("imp.rollPos").replace("{pct}", pct(x.roll))})</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {rep.missingKey && <p className="notice bad small">{t("imp.missingKey").replace("{mod}", rep.missingKey)}</p>}
      {rep.notes.map((n) => (
        <p key={n} className={`notice small${n === "fractured_bad" ? " bad" : ""}`}>
          {t(`imp.note.${n}` as StringKey)}
        </p>
      ))}
      {rep.verdict === "good" && <p className="notice small">{t("imp.good")}</p>}
      {rep.verdict !== "good" && rep.checkPrice && <p className="notice small">{t("imp.checkPrice").replace("{n}", String(rep.strong))}</p>}
      {bad.length > 0 && (
        <div className="small">
          <b>{t("imp.badMods")}</b>
          <ul className="imp-bad">
            {bad.map((r, i) => (
              <li key={i}>
                {r.mod.lines.join(" · ")} {r.mod.tier !== null && <span className="tier-badge">T{r.mod.tier}</span>}{" "}
                <span className="muted">({t(`imp.reason.${r.reason ?? "low_tier"}` as StringKey)})</span>{" "}
                {r.dropped ? (
                  <button className="link-btn" onClick={() => toggleDrop(r.family!, false)}>
                    {t("imp.undrop")}
                  </button>
                ) : (
                  r.family &&
                  !r.mod.fractured && (
                    <button className="link-btn" title={t("imp.keepHint")} onClick={() => toggleKeep(r.family!, true)}>
                      {t("imp.keep")}
                    </button>
                  )
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
      {kept.length > 0 && (
        <div className="small">
          <b>{t("imp.kept")}</b>
          <ul className="imp-bad">
            {kept.map((r, i) => (
              <li key={i}>
                🔒 {r.mod.lines.join(" · ")}{" "}
                <button className="link-btn" onClick={() => toggleKeep(r.family!, false)}>
                  {t("imp.unkeep")}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      {droppable.length > 0 && (
        <details className="small">
          <summary className="muted">{t("imp.dropTitle")}</summary>
          <ul className="imp-bad">
            {droppable.map((r, i) => (
              <li key={i}>
                {r.mod.lines.join(" · ")}{" "}
                <button className="link-btn" title={t("imp.dropHint")} onClick={() => toggleDrop(r.family!, true)}>
                  {t("imp.drop")}
                </button>
              </li>
            ))}
          </ul>
        </details>
      )}
      {rep.verdict === "none" && <p className="notice small">{t("imp.none")}</p>}
      {rep.options.length > 0 && (
        <div className="imp-money small">
          <button onClick={() => void checkMoney()} disabled={!canTrade || money?.busy}>
            {money?.busy ? t("imp.money.busy") : t("imp.money.check")}
          </button>
          {!canTrade && <span className="muted"> {t("pop.desktopOnly")}</span>}
          {money?.error && <p className="notice bad">{money.error}</p>}
          {money && !money.error && (
            <p className="muted">
              {t("imp.money.now")}: <b>{money.now === null ? t("imp.money.noListings") : money.now === 0 ? t("imp.money.baseOnly") : fmtDiv(money.now)}</b>
            </p>
          )}
          {money && !money.busy && !money.error && verdicts.some((v) => v) && (
            <p className={`notice${anyWorth ? "" : " bad"}`}>
              {anyWorth ? t("imp.money.someWorth") : money.now ? t("imp.money.sellAsIs").replace("{price}", fmtDiv(money.now)) : t("imp.money.noneWorth")}
            </p>
          )}
        </div>
      )}
      {rep.options.map((o, i) => (
        <div key={i} className="imp-option">
          <div className="imp-head">
            <b>{t(`imp.kind.${o.kind}` as StringKey)}</b>
            {o.cost !== null && prices && (
              <span className="small" title={o.costEstimated ? t("imp.costEstimated") : undefined}>
                {o.costEstimated ? "~" : ""}
                {formatPrice(o.cost, prices)}
              </span>
            )}
          </div>
          <div className="small imp-stats">
            <span title={t("imp.betterHint")}>
              {t("imp.better")} <b className="go">{pct(o.pBetter)}</b>
            </span>
            {o.pWorse > 0.005 && (
              <span title={t("imp.worseHint")}>
                {t("imp.worse")} <b className="stop">{pct(o.pWorse)}</b>
              </span>
            )}
            {o.brickRisk !== undefined && (
              <span title={t("imp.brickHint")}>
                {t("imp.brick")} <b className={o.brickRisk >= 0.25 ? "stop" : o.brickRisk > 0.005 ? "warn-text" : "go"}>{pct(o.brickRisk)}</b>
              </span>
            )}
            {o.kind !== "fracture" && (
              <span title={t("imp.goodModHint")}>
                {t("imp.goodMod")} <b>{pct(o.pGood)}</b>
              </span>
            )}
            {o.expTier !== null && (
              <span className="muted" title={t("imp.expTierHint")}>
                ~T{o.expTier.toFixed(1)}
              </span>
            )}
          </div>
          <Steps steps={o.steps} prices={prices} />
          {o.replaces.length > 0 && (
            <div className="small muted">
              {t("imp.replaces")}: {o.replaces.join(" / ")}
            </div>
          )}
          {o.outcomes.length > 0 && (
            <div className="small muted">
              {t("imp.outcomes")}: {o.outcomes.map((x) => `${x.label} ${pct(x.share)}`).join(" · ")}
            </div>
          )}
          {o.permanent && <div className="small warn-text">{t("imp.permanent")}</div>}
          {o.whittleNext && <div className="small warn-text">{t("imp.whittleNext").replace("{mod}", o.whittleNext)}</div>}
          {o.kind.startsWith("bloodmark") && <div className="small muted">{t("imp.bloodBuild")}</div>}
          {money && i in money.after && (
            <div className="small" title={t("imp.money.hint")}>
              {t("imp.money.after")}: <b>{money.after[i] === null ? t("imp.money.noListings") : fmtDiv(money.after[i]!)}</b>
              {verdicts[i] && (
                <>
                  {" · "}
                  {t("imp.money.ev")}: <b className={verdicts[i]!.verdict === "worth" ? "go" : "stop"}>{verdicts[i]!.ev >= 0 ? "+" : "−"}{fmtDiv(Math.abs(verdicts[i]!.ev))}</b>{" "}
                  {verdicts[i]!.verdict === "worth" ? t("imp.money.worth") : t("imp.money.notWorth")}
                </>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
