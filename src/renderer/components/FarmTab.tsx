import { useState } from "react";
import { FARMS, FARM_BASICS, FARM_CHAIN, FARM_VIDEOS, farmDropValues, formatPrice, type Bi, type FarmVideo } from "../../engine";
import { useI18n } from "../i18n/i18n";
import type { StringKey } from "../i18n/strings";
import { usePrices } from "../priceStore";
import { CurrencyIcon } from "./Icons";

function VideoList({ videos }: { videos: FarmVideo[] }) {
  return (
    <ul className="farm-videos small">
      {videos.map((v) => (
        <li key={v.url}>
          <a href={v.url} target="_blank" rel="noreferrer">
            {v.title}
          </a>
          <span className="muted"> · {v.channel} · {v.date}</span>
        </li>
      ))}
    </ul>
  );
}

/** Endgame farm strategies (Maxroll tier list + creator videos), with live prices of each farm's drops. */
export function FarmTab() {
  const { t, lang } = useI18n();
  const prices = usePrices();
  const [open, setOpen] = useState<string | null>(FARMS[0]?.id ?? null);
  const L = (b: Bi) => (lang === "pt-BR" ? b.pt : b.en);
  return (
    <div className="panel-stack">
      <p className="muted small">{t("farm.intro")}</p>
      <section className="card">
        <h3>{t("farm.chain")}</h3>
        <ol className="recipe-steps">
          {FARM_CHAIN.map((b, i) => (
            <li key={i}>{L(b).replace(/^\d+\.\s*/, "")}</li>
          ))}
        </ol>
        <h3>{t("farm.basics")}</h3>
        <ul className="recipe-steps">
          {FARM_BASICS.map((b, i) => (
            <li key={i}>{L(b)}</li>
          ))}
        </ul>
      </section>
      {FARMS.map((f) => {
        const isOpen = open === f.id;
        const drops = prices ? farmDropValues(f, prices.items) : [];
        return (
          <article key={f.id} className="card recipe">
            <button className="recipe-head" onClick={() => setOpen(isOpen ? null : f.id)} aria-expanded={isOpen}>
              <span className={`farm-tier tier-${f.tier}`} title={f.tierBy ?? "Maxroll"}>{f.tier}</span>
              <span className="grow-text">
                <b>{f.name}</b>
                {f.master && <span className="small muted"> · {f.master}</span>}
                {f.tierBy && <span className="small muted"> · tier: {f.tierBy}</span>}
              </span>
              <span className="chips">
                <span className={`pill budget-${f.budget}`}>{t(`farm.budget.${f.budget}` as StringKey)}</span>
              </span>
            </button>
            <p className={`recipe-idea small${isOpen ? "" : " clamp"}`}>{L(f.idea)}</p>
            {isOpen && (
              <>
                <h4 className="farm-h">{t("farm.setup")}</h4>
                <ul className="recipe-steps">
                  {f.setup.map((b, i) => (
                    <li key={i}>{L(b)}</li>
                  ))}
                </ul>
                <h4 className="farm-h">{t("farm.loop")}</h4>
                <ul className="recipe-steps">
                  {f.loop.map((b, i) => (
                    <li key={i}>{L(b)}</li>
                  ))}
                </ul>
                {f.drops.length > 0 && (
                  <>
                    <h4 className="farm-h">{t("farm.drops")}</h4>
                    {prices ? (
                      <ul className="farm-drops small">
                        {drops.map((d) => (
                          <li key={d.name}>
                            <CurrencyIcon name={d.name} prices={prices} size={20} />
                            <span>{d.name}</span>
                            <b>{d.divine !== null ? formatPrice(d.divine, prices) : "—"}</b>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="muted small">{f.drops.join(", ")}</p>
                    )}
                  </>
                )}
                {f.notes?.map((b, i) => (
                  <p key={i} className="muted small">
                    {L(b)}
                  </p>
                ))}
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
                {f.videos.length > 0 && (
                  <>
                    <h4 className="farm-h">{t("farm.videos")}</h4>
                    <VideoList videos={f.videos} />
                  </>
                )}
              </>
            )}
          </article>
        );
      })}
      <section className="card">
        <h3>{t("farm.moreVideos")}</h3>
        <VideoList videos={FARM_VIDEOS} />
      </section>
      <p className="muted small">{t("farm.note")}</p>
    </div>
  );
}
