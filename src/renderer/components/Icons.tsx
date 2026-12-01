import { baseIconUrl, iconUrl, type PriceSnapshot } from "../../engine";
import { gameData } from "../gameData";

/** Inventory art of a base item (by name or id). Hidden if the image can't load. */
export function BaseIcon({ name, id, size = 36 }: { name?: string | null; id?: string | null; size?: number }) {
  const base = id ? gameData.basesById.get(id) : name ? gameData.findBase(name) : undefined;
  const url = baseIconUrl(base);
  if (!url) return null;
  return (
    <img
      className="base-icon"
      src={url}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      onError={(e) => ((e.currentTarget as HTMLImageElement).style.display = "none")}
    />
  );
}

/** Currency/omen/essence icon from live price data, with the name as tooltip. */
export function CurrencyIcon({ name, prices, size = 22 }: { name: string; prices: PriceSnapshot | null; size?: number }) {
  const url = prices ? iconUrl(prices.items[name]) : null;
  return url ? <img className="cur-icon" src={url} alt={name} title={name} width={size} height={size} loading="lazy" /> : <span className="cur-name">{name}</span>;
}

/** Row of material icons (names on hover). */
export function MaterialIcons({ names, prices }: { names: string[]; prices: PriceSnapshot | null }) {
  return (
    <span className="mat-icons">
      {names.map((n) => (
        <CurrencyIcon key={n} name={n} prices={prices} />
      ))}
    </span>
  );
}
