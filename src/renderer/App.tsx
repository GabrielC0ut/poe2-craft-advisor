import { useEffect, useState } from "react";
import { AffixBrowser } from "./components/AffixBrowser";
import { ItemPanel } from "./components/ItemPanel";
import { Settings } from "./components/Settings";
import { TargetBuilder } from "./components/TargetBuilder";
import { useI18n } from "./i18n/i18n";

import { ProfitFeed } from "./components/ProfitFeed";

type Tab = "profit" | "build" | "item" | "browser" | "settings";

export function App() {
  const { t } = useI18n();
  const [tab, setTab] = useState<Tab>("build");
  useEffect(() => window.advisor?.onItemText(() => setTab("item")), []);
  return (
    <div className="app">
      <header className="topbar">
        <h1>{t("app.title")}</h1>
        <nav role="tablist">
          {(["build", "item", "browser", "profit", "settings"] as const).map((k) => (
            <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>
              {t(`tab.${k}`)}
            </button>
          ))}
        </nav>
      </header>
      <main>
        <div hidden={tab !== "item"}>
          <ItemPanel />
        </div>
        {tab === "build" && <TargetBuilder />}
        {tab === "browser" && <AffixBrowser />}
        {tab === "profit" && <ProfitFeed />}
        {tab === "settings" && <Settings />}
      </main>
    </div>
  );
}
