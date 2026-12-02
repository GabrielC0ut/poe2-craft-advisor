/**
 * "My currency": what the player owns, typed in or read with Ctrl+D on a currency stack
 * (one read per key press; no account access). Stored locally.
 */
import { useEffect, useState } from "react";
import type { PriceSnapshot } from "../engine";

const KEY = "wallet";
const EVENT = "wallet-changed";
export type Wallet = Record<string, number>;

export function loadWallet(): Wallet {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}") as Wallet;
  } catch {
    return {};
  }
}

export function setWalletItem(name: string, qty: number | null) {
  const w = loadWallet();
  if (qty === null || qty <= 0) delete w[name];
  else w[name] = qty;
  try {
    localStorage.setItem(KEY, JSON.stringify(w));
  } catch {
    /* keep in memory only */
  }
  window.dispatchEvent(new Event(EVENT));
}

window.addEventListener("storage", (e) => {
  if (e.key === KEY) window.dispatchEvent(new Event(EVENT));
});

export function useWallet(): Wallet {
  const [w, setW] = useState(loadWallet);
  useEffect(() => {
    const on = () => setW(loadWallet());
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  return w;
}

/** Total value in Divine (items without a price are skipped). */
export function walletValue(w: Wallet, prices: PriceSnapshot | null): number {
  if (!prices) return 0;
  return Object.entries(w).reduce((s, [n, q]) => s + (prices.items[n]?.divine ?? 0) * q, 0);
}

export { parseCurrencyStack } from "../engine/currencyStack";

/** Empties My currency (e.g. when switching leagues). */
export function clearWallet() {
  try {
    localStorage.setItem(KEY, "{}");
  } catch {
    /* keep in memory only */
  }
  window.dispatchEvent(new Event(EVENT));
}
