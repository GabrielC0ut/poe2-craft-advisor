import { parseCurrencyStack, setWalletItem, useWallet, walletValue } from "../walletStore";
import { usePrices } from "../priceStore";
import { CurrencyIcon } from "./Icons";
import { formatPrice } from "../../engine";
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
  // Crafting guide and price check on separate tabs; each new item opens the useful one.
  const canPrice = !!item && item.rarity !== "Unique" && item.rarity !== "Normal";
  const [tab, setTab] = useState<"craft" | "price">("craft");
  useEffect(() => setTab(target || !canPrice ? "craft" : "price"), [text]); // eslint-disable-line react-hooks/exhaustive-deps
  const showPrice = canPrice && tab === "price";
  const mods = (side: "prefix" | "suffix") => item?.explicits.filter((m: ItemMod) => m.side === side) ?? [];

  if (stack) return <CurrencyToast name={stack.name} qty={stack.qty} />;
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
      {canPrice && (
        <div className="ov-tabs" role="tablist">
          <button role="tab" aria-selected={!showPrice} className={!showPrice ? "on" : ""} onClick={() => setTab("craft")}>
            {t("overlay.tabCraft")}
          </button>
          <button role="tab" aria-selected={showPrice} className={showPrice ? "on" : ""} onClick={() => setTab("price")}>
            {t("pc.title")}
          </button>
        </div>
      )}
      <div className="ov-body">
        {!item && <p className="muted small">{t("overlay.empty")}</p>}
        {showPrice && item && <PriceCheck item={item} compact />}
        {!showPrice && item && !target && (
          <p className="notice small">
            {t("guide.noTarget")}{" "}
            <button className="linkish" onClick={() => void window.advisor?.openApp?.("build")}>
              {t("tab.build")}
            </button>
          </p>
        )}
        {!showPrice && advice && target && <GuideCard advice={advice} target={target} prices={prices} sell={sell} />}
        {!showPrice && item && (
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
        <p className="small muted center">{t("overlay.hint")}</p>
      </div>
    </div>
  );
}

/** Small notice for Ctrl+D on a currency stack (window shown without focus, fades out). */
function CurrencyToast({ name, qty }: { name: string; qty: number }) {
  const { t } = useI18n();
  const prices = usePrices();
  const wallet = useWallet();
  const total = walletValue(wallet, prices);
  const each = prices?.items[name]?.divine;
  return (
    <div className="overlay-root toast-root">
      <CurrencyIcon name={name} prices={prices} size={40} />
      <div>
        <b>{name} × {qty.toLocaleString()}</b>
        <div className="small muted">
          {each !== undefined && prices ? `${formatPrice(each * qty, prices)} · ` : ""}
          {t("wallet.title")}: {prices ? formatPrice(total, prices) : "—"}
        </div>
        <div className="small muted">{t("wallet.toastHint")}</div>
      </div>
    </div>
  );
}
