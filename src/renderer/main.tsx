import { createRoot } from "react-dom/client";
import { App } from "./App";
import { I18nProvider } from "./i18n/i18n";
import "./styles.css";

declare global {
  interface Window {
    advisor?: {
      /** Subscribes to item text sent by the hotkey; returns an unsubscribe function. */
      onItemText: (cb: (text: string) => void) => () => void;
    };
  }
}

createRoot(document.getElementById("root")!).render(
  <I18nProvider>
    <App />
  </I18nProvider>,
);
