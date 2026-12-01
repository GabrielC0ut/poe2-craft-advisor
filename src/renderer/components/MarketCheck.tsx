import { useState } from "react";
import { formatPrice, type PriceSnapshot, type StatFilterSpec } from "../../engine";
import { useI18n } from "../i18n/i18n";
import { checkMarket, marketKey, useMarket } from "../marketStore";

/** "Check price" button + result (median of cheapest asking prices on the trade site). */
export function MarketCheck({ baseName, filters, prices, label, compact }: { baseName: string; filters: StatFilterSpec[]; prices: PriceSnapshot | null; label?: string; compact?: boolean }) {
  const { t } = useI18n();
  const key = marketKey(baseName, filters);
  const ans = useMarket(key);
  const [busy, setBusy] = useState(false);
  const run = async () => {
    setBusy(true);
    await checkMarket(baseName, filters);
    setBusy(false);
  };
  return (
    <div className="market">
      <button className="ghost" onClick={() => void run()} disabled={busy || !window.advisor}>
        {busy ? t("market.checking") : label ?? t("market.check")}
      </button>
      {!window.advisor && !compact && <span className="small muted">{t("market.desktopOnly")}</span>}
      {ans && ans.ok && !compact && (
        <span className="small">
          {ans.median !== null && prices ? (
            <>
              <b>{formatPrice(ans.median, prices)}</b> {t("market.median")} · {ans.total} {t("market.listed")}
            </>
          ) : (
            <>{t("market.noListings")}</>
          )}{" "}
          · <a href={ans.url} target="_blank" rel="noreferrer">{t("market.open")}</a>
        </span>
      )}
      {ans && !ans.ok && <span className="small bad">{t("market.failed")}</span>}
    </div>
  );
}
