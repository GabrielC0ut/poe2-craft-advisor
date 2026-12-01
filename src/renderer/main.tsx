import { createRoot } from "react-dom/client";
import { App } from "./App";
import { Overlay } from "./components/Overlay";
import { I18nProvider } from "./i18n/i18n";
import "./styles.css";

export type TradeAnswer =
  | { ok: true; total: number; prices: number[]; median: number | null; url: string; unmatched: string[] }
  | { ok: false; error: string };

declare global {
  interface Window {
    advisor?: {
      /** Subscribes to item text sent by the hotkey; returns an unsubscribe function. */
      onItemText: (cb: (text: string) => void) => () => void;
      onItemTextQuiet?: (cb: (text: string) => void) => () => void;
      onOpenTab?: (cb: (tab: string) => void) => () => void;
      hideOverlay?: () => Promise<void>;
      openApp?: (tab?: string) => Promise<void>;
      onPrices: (cb: (snap: import("../engine/prices").PriceSnapshot) => void) => () => void;
      getPrices: () => Promise<import("../engine/prices").PriceSnapshot | null>;
      refreshPrices: () => Promise<import("../engine/prices").PriceSnapshot | null>;
      setLeague: (league: string) => Promise<void>;
      getLeagues: () => Promise<string[]>;
      setWide?: (wide: boolean) => Promise<void>;
      checkUpdate?: () => Promise<void>;
      priceCheck?: (league: string, req: unknown) => Promise<unknown>;
      tradeCooldown?: () => Promise<number>;
      metaClasses?: (league: string) => Promise<Array<{ class: string; percentage: number; trend: number }>>;
      appVersion?: () => Promise<string>;
      searchTrade: (league: string, baseName: string, filters: import("../engine").StatFilterSpec[]) => Promise<TradeAnswer>;
    };
  }
}

createRoot(document.getElementById("root")!).render(
  <I18nProvider>
    {location.hash === "#overlay" ? <Overlay /> : <App />}
  </I18nProvider>,
);
