import { parseCurrencyStack, setWalletItem } from "../walletStore";
import { PriceCheck } from "./PriceCheck";
import { BaseIcon } from "./Icons";
import { useEffect, useMemo, useState } from "react";
import { buildPool, type ItemMod } from "../../engine";
import { useGuide } from "../useGuide";
import { gameData } from "../gameData";
import { useI18n } from "../i18n/i18n";
import type { StringKey } from "../i18n/strings";
import { ActionPicker, toAction, type ActionChoice } from "./ActionPicker";
import { PoolView } from "./PoolView";
import { GuideCard } from "./GuideCard";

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

/** Copied item: crafting guide (mode "craft") or price check (mode "price"). */
export function ItemPanel({ mode = "craft" }: { mode?: "craft" | "price" }) {
  const { t } = useI18n();
  const [text, setText] = useState("");
  // Quiet copies come from the overlay, which already logs them for learning.
  const [quiet, setQuiet] = useState(false);
  const [choice, setChoice] = useState<ActionChoice>({ presetId: "exalt", side: "" });

  useEffect(() => window.advisor?.onItemText((txt) => { setQuiet(false); setText(txt); }), []);
  useEffect(() => window.advisor?.onItemTextQuiet?.((txt) => { setQuiet(true); setText(txt); }), []);

  const stack = useMemo(() => parseCurrencyStack(text), [text]);
  useEffect(() => {
    if (stack && !quiet) setWalletItem(stack.name, stack.qty);
  }, [stack, quiet]);
  const { item, base, target, prices, advice, sell } = useGuide(stack ? "" : text, { learn: !quiet });
  const pool = useMemo(() => (item && base ? buildPool(gameData, base, item, toAction(choice)) : null), [item, base, choice]);

  const isMagic = item?.rarity === "Magic";
  const maxP = base ? (isMagic ? 1 : base.maxPrefixes) : 3;
  const maxS = base ? (isMagic ? 1 : base.maxSuffixes) : 3;

  return (
    <div className="panel-stack item-layout">
      <div className="col">
      {!item && (
        <div className="howto-hero">
          <p>
            {t("item.howtoTitle")} <span className="keys"><kbd>Ctrl</kbd>+<kbd>D</kbd></span>
          </p>
          <p className="muted small">{t("item.howtoSub")}</p>
        </div>
      )}
      <details className="paste" open={!item}>
        <summary className="small muted">{t("item.pasteToggle")}</summary>
        <textarea
          id="item-text"
          aria-label={t("item.paste")}
          placeholder={t("item.paste")}
          value={text}
          onChange={(e) => { setQuiet(false); setText(e.target.value); }}
          rows={4}
        />
      </details>
      {mode === "price" && item && item.rarity !== "Unique" && item.rarity !== "Normal" && <PriceCheck item={item} />}
      {mode === "price" && item && (item.rarity === "Unique" || item.rarity === "Normal") && <p className="muted small">{t("pc.onlyRare")}</p>}
      {mode === "craft" && !target && <p className="notice small">{t("guide.noTarget")}</p>}
      {mode === "craft" && advice && target && <GuideCard advice={advice} target={target} prices={prices} sell={sell} />}
      </div>
      <div className="col">
      {item && (
        <article className="item-card">
          <header>
            <BaseIcon id={item.baseId} size={56} />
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
          {item.runeLines.length > 0 && (
            <p className="small muted">
              {t("item.runes")}: {item.runeLines.join(" · ")}
            </p>
          )}
        </article>
      )}
      {mode === "craft" && pool && (
        <section className="card">
          <h3>{t("pool.title")}</h3>
          <ActionPicker value={choice} onChange={setChoice} />
          <PoolView pool={pool} base={base} />
        </section>
      )}
      </div>
    </div>
  );
}
