import { useState } from "react";
import { formatPrice } from "../../engine";
import { useI18n } from "../i18n/i18n";
import { usePrices } from "../priceStore";
import { clearWallet, setWalletItem, useWallet, walletValue } from "../walletStore";
import { CurrencyIcon } from "./Icons";

/** Common crafting currencies offered as quick rows; anything else can be added by Ctrl+D. */
const COMMON = [
  "Divine Orb", "Exalted Orb", "Greater Exalted Orb", "Perfect Exalted Orb", "Chaos Orb", "Greater Chaos Orb", "Perfect Chaos Orb",
  "Regal Orb", "Orb of Annulment", "Orb of Transmutation", "Orb of Augmentation", "Fracturing Orb",
  "Omen of Sinistral Exaltation", "Omen of Dextral Exaltation", "Omen of Greater Exaltation", "Omen of Whittling",
  "Omen of Light", "Omen of Abyssal Echoes", "Preserved Rib", "Preserved Jawbone", "Preserved Collarbone",
];

/** "My currency": quantities you own (typed or read with Ctrl+D on a stack) and their value. */
export function Wallet() {
  const { t } = useI18n();
  const prices = usePrices();
  const wallet = useWallet();
  const [showAll, setShowAll] = useState(false);
  const names = [...new Set([...Object.keys(wallet), ...(showAll ? COMMON : COMMON.slice(0, 8))])];
  const total = walletValue(wallet, prices);
  return (
    <section className="card">
      <h3>{t("wallet.title")}</h3>
      <p className="muted small">{t("wallet.how")}</p>
      {prices && total > 0 && (
        <p className="small">
          {t("wallet.total")} <b>{formatPrice(total, prices)}</b>
        </p>
      )}
      <ul className="wallet-grid">
        {names.map((n) => (
          <li key={n} className={wallet[n] ? "has" : ""}>
            <CurrencyIcon name={n} prices={prices} size={26} />
            <span className="wallet-name small">{n}</span>
            <input
              type="number"
              min={0}
              value={wallet[n] ?? ""}
              placeholder="0"
              aria-label={n}
              onChange={(e) => setWalletItem(n, e.target.value === "" ? null : Number(e.target.value))}
            />
          </li>
        ))}
      </ul>
      <div className="row-actions">
        <button className="linkish small" onClick={() => setShowAll((v) => !v)}>
          {showAll ? t("wallet.less") : t("wallet.more")}
        </button>
        {Object.keys(wallet).length > 0 && (
          <button className="small" onClick={() => confirm(t("wallet.clearAsk")) && clearWallet()}>
            {t("wallet.clear")}
          </button>
        )}
      </div>
    </section>
  );
}
