import { parseCurrencyStack, setWalletItem } from "../walletStore";
import { PriceCheck } from "./PriceCheck";
import { BaseIcon } from "./Icons";
import { useEffect, useMemo, useState } from "react";
import type { ItemMod } from "../../engine";
import { useI18n } from "../i18n/i18n";
import { useLayout } from "../layoutStore";
import { useGuide } from "../useGuide";
import { GuideCard } from "./GuideCard";

/** In-game overlay: shown next to the cursor on Ctrl+D. Esc or clicking the game hides it. */
export function Overlay() {
  const { t } = useI18n();
  const [text, setText] = useState("");
  const layout = useLayout();
  useEffect(() => window.advisor?.onItemText(setText), []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") void window.advisor?.hideOverlay?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  // Ctrl+D on a currency stack: add it to My currency instead of guiding.
  const stack = useMemo(() => parseCurrencyStack(text), [text]);
  useEffect(() => {
    if (stack) setWalletItem(stack.name, stack.qty);
  }, [stack]);
  const { item, target, prices, advice, sell } = useGuide(stack ? "" : text, { learn: true });
  const close = () => void window.advisor?.hideOverlay?.();
  const mods = (side: "prefix" | "suffix") => item?.explicits.filter((m: ItemMod) => m.side === side) ?? [];

  return (
    <div className={`overlay-root${layout.compact ? " compact" : ""}`}>
      <div className="ov-bar">
        <b className="ov-title">{item && <BaseIcon id={item.baseId} size={24} />}{item ? (item.name ?? item.baseName) : t("app.title")}</b>
        <span className="ov-actions">
          <button className="linkish" onClick={() => void window.advisor?.openApp?.("build")}>
            {t("overlay.open")}
          </button>
          <button className="icon-btn" aria-label={t("overlay.close")} onClick={close}>
            ×
          </button>
        </span>
      </div>
      <div className="ov-body">
        {stack && <p className="notice small">{t("wallet.added").replace("{n}", String(stack.qty)).replace("{item}", stack.name)}</p>}
        {!item && !stack && <p className="muted small">{t("overlay.empty")}</p>}
        {item && !target && (
          <p className="notice small">
            {t("guide.noTarget")}{" "}
            <button className="linkish" onClick={() => void window.advisor?.openApp?.("build")}>
              {t("tab.build")}
            </button>
          </p>
        )}
        {advice && target && <GuideCard advice={advice} target={target} prices={prices} sell={sell} />}
        {item && (
          <div className="ov-mods">
            {(["prefix", "suffix"] as const).map((side) => (
              <ul key={side}>
                {mods(side).map((m, i) => (
                  <li key={i} className={[m.fractured && "fractured", m.desecrated && "desecrated", m.crafted && "crafted"].filter(Boolean).join(" ")}>
                    <span>{m.unrevealed ? t("item.unrevealed") : m.lines.join(" · ")}</span>
                    {m.tier !== null && <span className="tier-badge">T{m.tier}</span>}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        )}
        {item && item.rarity !== "Unique" && item.rarity !== "Normal" && (
          <details className="ov-pc" open={!target}>
            <summary className="small">{t("pc.title")}</summary>
            <PriceCheck item={item} compact />
          </details>
        )}
        <p className="small muted center">{t("overlay.hint")}</p>
      </div>
    </div>
  );
}
