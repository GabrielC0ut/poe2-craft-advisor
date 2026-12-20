import { useState } from "react";
import { FARMS, FARMS_UPDATED, FARM_BASICS, FARM_CHAIN, FARM_VIDEOS, farmDropValues, formatPrice, type Bi, type Farm, type FarmMechanic, type FarmTier, type FarmVideo } from "../../engine";
import type { PriceSnapshot } from "../../engine/prices";
import { useI18n } from "../i18n/i18n";
import type { StringKey } from "../i18n/strings";
import { usePrices } from "../priceStore";
import { CurrencyIcon } from "./Icons";
import abyss from "../assets/mech/abyss.png";
import boss from "../assets/mech/boss.png";
import breach from "../assets/mech/breach.png";
import conquerors from "../assets/mech/conquerors.png";
import delirium from "../assets/mech/delirium.png";
import expedition from "../assets/mech/expedition.png";
import generic from "../assets/mech/generic.png";
import incursion from "../assets/mech/incursion.png";
import ritual from "../assets/mech/ritual.png";
import sekhemas from "../assets/mech/sekhemas.png";

/** In-game Precursor Tablet (or league item) art for each mechanic. */
const MECH_ICON: Record<FarmMechanic, string> = { abyss, boss, breach, conquerors, delirium, expedition, generic, incursion, ritual, sekhemas };
const TIERS: FarmTier[] = ["S", "A", "B", "C", "D"];

/** A creator showed a counted sample (the notes say "measured"). */
const isMeasured = (f: Farm) => (f.notes ?? []).some((n) => /\bmeasured\b/i.test(n.en));

function VideoList({ videos }: { videos: FarmVideo[] }) {
  return (
    <ul className="farm-videos small">
      {videos.map((v) => (
        <li key={v.url}>
          <a href={v.url} target="_blank" rel="noreferrer">
            {v.title}
          </a>
          <span className="muted"> · {v.channel} · {v.date.slice(8, 10)}/{v.date.slice(5, 7)}</span>
        </li>
      ))}
    </ul>
  );
}

function DropStrip({ farm, prices, max }: { farm: Farm; prices: PriceSnapshot | null; max: number }) {
  const { t } = useI18n();
  const drops = prices ? farmDropValues(farm, prices.items).filter((d) => d.divine !== null) : [];
  if (!prices || !drops.length) return <p className="farm-nodrops small muted">{farm.drops.length && !prices ? farm.drops.slice(0, max).join(" · ") : t("farm.noPricedDrops")}</p>;
  return (
    <ul className="farm-strip">
      {drops.slice(0, max).map((d) => (
        <li key={d.name} title={d.name}>
          <CurrencyIcon name={d.name} prices={prices} size={34} />
          <b>{formatPrice(d.divine!, prices)}</b>
          <span>{d.name}</span>
        </li>
      ))}
    </ul>
  );
}

function FarmCard({ farm: f, prices, open, onToggle }: { farm: Farm; prices: PriceSnapshot | null; open: boolean; onToggle: () => void }) {
  const { t, lang } = useI18n();
  const L = (b: Bi) => (lang === "pt-BR" ? b.pt : b.en);
  const drops = prices ? farmDropValues(f, prices.items) : [];
  return (
    <article className={`farm-card tier-${f.tier}${open ? " open" : ""}`}>
      <button className="farm-card-head" onClick={onToggle} aria-expanded={open}>
        <img className="farm-mech" src={MECH_ICON[f.mechanic]} alt="" width={36} height={36} />
        <span className="farm-title">
          <b>{f.name}</b>
          <span className="chips">
            {f.master && <span className="pill">{f.master}</span>}
            <span className={`pill budget-${f.budget}`}>{t(`farm.budget.${f.budget}` as StringKey)}</span>
            {isMeasured(f) && (
              <span className="pill measured" title={t("farm.measuredTip")}>
                ✓ {t("farm.measured")}
              </span>
            )}
            {f.tierBy && <span className="pill">tier: {f.tierBy}</span>}
          </span>
        </span>
      </button>
      <DropStrip farm={f} prices={prices} max={open ? 8 : 4} />
      <p className={`farm-idea small${open ? "" : " clamp"}`}>{L(f.idea)}</p>
      {open && (
        <div className="farm-detail">
          <section>
            <h4 className="farm-h">1 · {t("farm.setup")}</h4>
            <ul className="recipe-steps">
              {f.setup.map((b, i) => (
                <li key={i}>{L(b)}</li>
              ))}
            </ul>
          </section>
          <section>
            <h4 className="farm-h">2 · {t("farm.loop")}</h4>
            <ul className="recipe-steps">
              {f.loop.map((b, i) => (
                <li key={i}>{L(b)}</li>
              ))}
            </ul>
          </section>
          {f.drops.length > 0 && prices && drops.some((d) => d.divine === null) && (
            <p className="muted small">
              {t("farm.drops")}: {drops.filter((d) => d.divine === null).map((d) => d.name).join(", ")} (—)
            </p>
          )}
          {f.notes?.length ? (
            <ul className="farm-notes small">
              {f.notes.map((b, i) => (
                <li key={i} className={/\bmeasured\b/i.test(b.en) ? "measured" : ""}>
                  {L(b)}
                </li>
              ))}
            </ul>
          ) : null}
          <section>
            <h4 className="farm-h">{t("farm.sources")}</h4>
            <ul className="farm-videos small">
              {f.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
          {f.videos.length > 0 && (
            <section>
              <h4 className="farm-h">{t("farm.videos")}</h4>
              <VideoList videos={[...f.videos].sort((a, b) => b.date.localeCompare(a.date))} />
            </section>
          )}
        </div>
      )}
      <button className="farm-more small" onClick={onToggle}>
        {open ? `▲ ${t("farm.hide")}` : `▼ ${t("farm.details")}`}
      </button>
    </article>
  );
}

/** Endgame farm strategies as a tier list (Maxroll + creators), with live prices of each farm's drops. */
export function FarmTab() {
  const { t, lang } = useI18n();
  const prices = usePrices();
  const [open, setOpen] = useState<string | null>(null);
  const [guideOpen, setGuideOpen] = useState(false);
  const L = (b: Bi) => (lang === "pt-BR" ? b.pt : b.en);
  const date = lang === "pt-BR" ? `${FARMS_UPDATED.slice(8, 10)}/${FARMS_UPDATED.slice(5, 7)}` : FARMS_UPDATED;
  return (
    <div className="panel-stack farm-page">
      <header className="farm-hero">
        <h2>Tier List · PoE2 1.0</h2>
        <p className="small muted">
          {t("farm.updated")
            .replace("{date}", date)
            .replace("{ex}", prices ? String(Math.round(prices.exaltedPerDivine)) : "?")}
        </p>
        <p className="small muted">{t("farm.intro")}</p>
      </header>
      {TIERS.map((tier) => {
        const farms = FARMS.filter((f) => f.tier === tier);
        if (!farms.length) return null;
        return (
          <section key={tier} className={`farm-band tier-${tier}`}>
            <div className="farm-band-label" title={t(`farm.tier.${tier}` as StringKey)}>
              <span>{tier}</span>
            </div>
            <div className="farm-band-body">
              <p className="farm-band-desc small">{t(`farm.tier.${tier}` as StringKey)}</p>
              <div className="farm-grid">
                {farms.map((f) => (
                  <FarmCard key={f.id} farm={f} prices={prices} open={open === f.id} onToggle={() => setOpen(open === f.id ? null : f.id)} />
                ))}
              </div>
            </div>
          </section>
        );
      })}
      <section className="card">
        <button className="recipe-head" onClick={() => setGuideOpen(!guideOpen)} aria-expanded={guideOpen}>
          <h3 className="farm-guide-h">{t("farm.guide")}</h3>
          <span className="muted small">{guideOpen ? "▲" : "▼"}</span>
        </button>
        {guideOpen && (
          <>
            <h4 className="farm-h">{t("farm.chain")}</h4>
            <ol className="recipe-steps">
              {FARM_CHAIN.map((b, i) => (
                <li key={i}>{L(b).replace(/^\d+\.\s*/, "")}</li>
              ))}
            </ol>
            <h4 className="farm-h">{t("farm.basics")}</h4>
            <ul className="recipe-steps">
              {FARM_BASICS.map((b, i) => (
                <li key={i}>{L(b)}</li>
              ))}
            </ul>
            <h4 className="farm-h">{t("farm.moreVideos")}</h4>
            <VideoList videos={FARM_VIDEOS} />
          </>
        )}
      </section>
      <p className="muted small">{t("farm.note")}</p>
    </div>
  );
}
