import { useEffect, useMemo, useState } from "react";
import { advise, buildPool, costOfSteps, filtersForItem, filtersForTarget, parseItemText, type ItemMod, type ItemState } from "../../engine";
import { autoCheck, marketKey, useMarket } from "../marketStore";
import { MarketCheck } from "./MarketCheck";
import { gameData } from "../gameData";
import { useI18n } from "../i18n/i18n";
import type { StringKey } from "../i18n/strings";
import { ActionPicker, toAction, type ActionChoice } from "./ActionPicker";
import { PoolView } from "./PoolView";
import { GuideCard } from "./GuideCard";
import { useTarget } from "../targetStore";
import { usePrices } from "../priceStore";

function ModLine({ m }: { m: ItemMod }) {
  const { t } = useI18n();
  if (m.unrevealed) return <li className="mod unrevealed">{t("item.unrevealed")}</li>;
  const cls = ["mod", m.fractured && "fractured", m.desecrated && "desecrated", m.crafted && "crafted"].filter(Boolean).join(" ");
  return (
    <li className={cls}>
      <span className="mod-lines">{m.lines.length ? m.lines.join(" · ") : t("item.unknownMod")}</span>
      <span className="mod-meta">
        {m.tier !== null && <span className="tier-badge">T{m.tier}</span>}
        {m.fractured && <span className="tag fractured">{t("flag.fractured")}</span>}
        {m.desecrated && <span className="tag desecrated">{t("flag.desecrated")}</span>}
        {m.crafted && <span className="tag crafted">{t("flag.crafted")}</span>}
      </span>
    </li>
  );
}

function Side({ title, mods, max }: { title: string; mods: ItemMod[]; max: number }) {
  const { t } = useI18n();
  const open = Math.max(0, max - mods.length);
  return (
    <div className="side">
      <h4>
        {title} <span className="muted">{mods.length}/{max}</span>
      </h4>
      <ul>
        {mods.map((m, i) => (
          <ModLine key={i} m={m} />
        ))}
        {Array.from({ length: open }, (_, i) => (
          <li key={`o${i}`} className="mod open-slot">
            {t("item.open")}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ItemPanel() {
  const { t } = useI18n();
  const [text, setText] = useState("");
  const [choice, setChoice] = useState<ActionChoice>({ presetId: "exalt", side: "" });

  useEffect(() => window.advisor?.onItemText((txt) => setText(txt)), []);

  const item: ItemState | null = useMemo(() => (text.trim() ? parseItemText(text, gameData) : null), [text]);
  const base = item?.baseId ? gameData.basesById.get(item.baseId) : undefined;
  const pool = useMemo(() => (item && base ? buildPool(gameData, base, item, toAction(choice)) : null), [item, base, choice]);
  const target = useTarget();
  const prices = usePrices();
  const advice = useMemo(() => (item && target ? advise(gameData, item, target, prices) : null), [item, target, prices]);

  // Sell now vs keep going: market value of this item and of the finished target (auto, throttled).
  const itemFilters = useMemo(() => (item && item.rarity === "Rare" ? filtersForItem(item) : []), [item]);
  const targetBaseName = target ? gameData.basesById.get(target.baseId)?.name ?? "" : "";
  const targetFilters = useMemo(() => (target ? filtersForTarget(gameData, target) : []), [target]);
  useEffect(() => {
    if (item?.baseName && itemFilters.length && advice?.verdict === "go") autoCheck(item.baseName, itemFilters);
    if (targetBaseName && targetFilters.length && advice?.verdict === "go") autoCheck(targetBaseName, targetFilters);
  }, [item, itemFilters, targetBaseName, targetFilters, advice?.verdict]);
  const nowAns = useMarket(item?.baseName ? marketKey(item.baseName, itemFilters) : "");
  const targetAns = useMarket(marketKey(targetBaseName, targetFilters));
  const sell = useMemo(() => {
    const now = nowAns && nowAns.ok ? nowAns.median : null;
    const done = targetAns && targetAns.ok ? targetAns.median : null;
    if (!advice || advice.verdict !== "go" || advice.chance === null || now === null || done === null || !prices) return { now, done, keep: null, sellBetter: false };
    const cost = costOfSteps(advice.steps, prices).divine ?? 0;
    const keep = advice.chance * done + (1 - advice.chance) * now - cost;
    return { now, done, keep, sellBetter: keep < now };
  }, [nowAns, targetAns, advice, prices]);

  const isMagic = item?.rarity === "Magic";
  const maxP = base ? (isMagic ? 1 : base.maxPrefixes) : 3;
  const maxS = base ? (isMagic ? 1 : base.maxSuffixes) : 3;

  return (
    <div className="panel-stack item-layout">
      <div className="col">
      <p className="muted small">{t("item.howto")}</p>
      <textarea
        id="item-text"
        aria-label={t("item.paste")}
        placeholder={t("item.paste")}
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
      />
      {!target && <p className="notice small">{t("guide.noTarget")}</p>}
      {advice && target && <GuideCard advice={advice} target={target} prices={prices} sell={sell} />}
      {!item && <p className="muted">{t("item.empty")}</p>}
      </div>
      <div className="col">
      {item && (
        <article className="item-card">
          <header>
            <div className={`item-name rarity-${(item.rarity ?? "normal").toLowerCase()}`}>{item.name ?? item.baseName}</div>
            {item.name && <div className="item-base">{item.baseName}</div>}
            <div className="item-facts">
              {item.itemLevel !== null && (
                <span>
                  {t("item.ilvl")} {item.itemLevel}
                </span>
              )}
              {item.quality !== null && (
                <span>
                  {t("item.quality")} {item.quality}%
                </span>
              )}
              {item.sockets > 0 && (
                <span>
                  {t("item.sockets")} {item.sockets}
                </span>
              )}
              {item.corrupted && <span className="tag corrupted">{t("flag.corrupted")}</span>}
              {item.sanctified && <span className="tag">{t("flag.sanctified")}</span>}
              {item.mirrored && <span className="tag">{t("flag.mirrored")}</span>}
            </div>
          </header>
          {item.warnings.length > 0 && (
            <ul className="warnings">
              {item.warnings.map((w) => {
                const [k, extra] = w.split(":");
                return (
                  <li key={w}>
                    {t(`warn.${k}` as StringKey)} {extra}
                  </li>
                );
              })}
            </ul>
          )}
          {item.implicits.length > 0 && <p className="implicit">{item.implicits.join(" · ")}</p>}
          <div className="sides">
            <Side title={t("item.prefixes")} mods={item.explicits.filter((m) => m.side === "prefix")} max={maxP} />
            <Side title={t("item.suffixes")} mods={item.explicits.filter((m) => m.side === "suffix")} max={maxS} />
          </div>
          {item.baseName && item.rarity === "Rare" && (
            <div className="pad-box">
              <MarketCheck baseName={item.baseName} filters={filtersForItem(item)} prices={prices} label={t("market.sellCheck")} />
            </div>
          )}
          {item.runeLines.length > 0 && (
            <p className="small muted">
              {t("item.runes")}: {item.runeLines.join(" · ")}
            </p>
          )}
        </article>
      )}
      {pool && (
        <section className="card">
          <h3>{t("pool.title")}</h3>
          <ActionPicker value={choice} onChange={setChoice} />
          <PoolView pool={pool} />
        </section>
      )}
      </div>
    </div>
  );
}
