import { formatPrice } from "../../engine";
import { useI18n } from "../i18n/i18n";
import { usePrices } from "../priceStore";
import { CurrencyIcon } from "./Icons";

/** Higher-tier orb -> 3 lower-tier orbs at a vendor (see scanner/README.md). */
const LADDERS: Array<[string, string, string]> = [
  ["Perfect Exalted Orb", "Greater Exalted Orb", "Exalted Orb"],
  ["Perfect Chaos Orb", "Greater Chaos Orb", "Chaos Orb"],
  ["Perfect Regal Orb", "Greater Regal Orb", "Regal Orb"],
  ["Perfect Orb of Augmentation", "Greater Orb of Augmentation", "Orb of Augmentation"],
  ["Perfect Orb of Transmutation", "Greater Orb of Transmutation", "Orb of Transmutation"],
];

/** Guaranteed currency wins from live prices: no crafting luck involved. */
export function SureProfit() {
  const { t } = useI18n();
  const prices = usePrices();
  if (!prices) return null;
  const p = (n: string) => prices.items[n]?.divine;
  const rows: Array<{ from: string; to: string; cost: number; gain: number }> = [];
  for (const [perfect, greater, normal] of LADDERS) {
    for (const [from, to] of [[perfect, greater], [greater, normal]] as const) {
      const c = p(from);
      const s = p(to);
      if (c && s) rows.push({ from, to, cost: c, gain: 3 * s - c });
    }
  }
  const wins = rows.filter((r) => r.gain > 0).sort((a, b) => b.gain / b.cost - a.gain / a.cost);
  return (
    <section className="card">
      <h3>{t("sure.title")}</h3>
      <p className="muted small">{t("sure.intro")}</p>
      {wins.length === 0 ? (
        <p className="muted small">{t("sure.none")}</p>
      ) : (
        <ul className="sure-list">
          {wins.map((r) => (
            <li key={r.from}>
              <span className="sure-trade">
                <CurrencyIcon name={r.from} prices={prices} size={28} />
                <span className="muted">→ 3 ×</span>
                <CurrencyIcon name={r.to} prices={prices} size={28} />
                <span className="small">{r.from} → 3 × {r.to}</span>
              </span>
              <span className="sure-nums small">
                <span className="ok"><b>+{formatPrice(r.gain, prices)}</b> {t("sure.each")}</span>
                <span className="muted">{t("sure.ten").replace("{v}", formatPrice(r.gain * 10, prices))}</span>
                <span className="muted">+{Math.round((r.gain / r.cost) * 100)}%</span>
              </span>
            </li>
          ))}
        </ul>
      )}
      <p className="muted small">{t("sure.note")}</p>
    </section>
  );
}
